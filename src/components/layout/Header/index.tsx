import { useRouterState } from "@tanstack/react-router";

import { Brand } from "./Brand";
import { Controls } from "./Controls";
import { MobileMenuButton } from "./MobileMenuButton";

/**
 * Global chrome.
 *
 * The traditional header was removed: the site's persistent identity
 * (top-left) and the language/theme controls (top-right) now live as two
 * independent fixed elements. Nothing here occupies space in the document
 * flow, so the page starts directly at the hero.
 *
 * On the home page, the identity cluster (mobile menu trigger + brand) is
 * anchored to the far left corner of the viewport; on every other page it is
 * just the brand.
 */
export function Header() {
  const isHome = useRouterState({ select: (state) => state.location.pathname === "/" });

  return (
    <>
      <div className="fixed left-0 top-[calc(env(safe-area-inset-top)+0.75rem)] z-60 flex items-center gap-2.5 md:top-5 md:gap-3 lg:top-6">
        {isHome && <MobileMenuButton />}
        <Brand />
      </div>
      <Controls />
    </>
  );
}
