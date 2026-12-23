import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

/**
 * Lógica compartilhada dos carrosséis circulares do site.
 * Rotação contínua: do último volta para o primeiro e vice-versa,
 * com vizinhos apagados acompanhando a virada.
 */
export function useCircularCarousel(count: number, swipeEnabled = true) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const previousOffsetsRef = useRef<number[]>([]);

  const goTo = (index: number) => {
    setActiveIndex(((index % count) + count) % count);
  };

  const offsets = Array.from({ length: count }, (_, index) => {
    const rawOffset = index - activeIndex;
    return rawOffset > count / 2
      ? rawOffset - count
      : rawOffset < -count / 2
        ? rawOffset + count
        : rawOffset;
  });
  const previousOffsets = previousOffsetsRef.current;
  useEffect(() => {
    previousOffsetsRef.current = offsets;
  });

  const jumped = offsets.map(
    (offset, index) =>
      previousOffsets[index] !== undefined && Math.abs(offset - previousOffsets[index]) > 1,
  );

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      goTo(activeIndex + 1);
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(activeIndex - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      goTo(0);
    } else if (event.key === "End") {
      event.preventDefault();
      goTo(count - 1);
    }
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!swipeEnabled || event.pointerType === "mouse") return;
    touchStart.current = { x: event.clientX, y: event.clientY };
  };

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (!swipeEnabled || !touchStart.current) return;
    const deltaX = event.clientX - touchStart.current.x;
    const deltaY = event.clientY - touchStart.current.y;
    touchStart.current = null;
    if (Math.abs(deltaX) < 48 || Math.abs(deltaX) <= Math.abs(deltaY)) return;
    goTo(activeIndex + (deltaX < 0 ? 1 : -1));
  };

  const onPointerCancel = () => {
    touchStart.current = null;
  };

  return {
    activeIndex,
    goTo,
    offsets,
    jumped,
    onKeyDown,
    swipeHandlers: { onPointerDown, onPointerUp, onPointerCancel },
  };
}
