import { createFileRoute } from "@tanstack/react-router";

import { Contact } from "@/features/contact/components/Contact";
import { Experience } from "@/features/experience/components/Experience";
import { About } from "@/features/home/components/About";
import { Capabilities } from "@/features/home/components/Capabilities";
import { Hero } from "@/features/home/components/Hero";
import { AdditionalWork, SelectedWork } from "@/features/home/components/Work";
import { OG_IMAGE_ALT, OG_IMAGE_URL, SITE_URL } from "@/lib/constants";

const title = "Enzo — Full-stack Developer & UX/UI Designer";
const description =
  "Portfólio de Enzo: desenvolvedor full-stack e designer UX/UI que transforma problemas complexos em produtos digitais simples.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
      { property: "og:image", content: OG_IMAGE_URL },
      { property: "og:image:alt", content: OG_IMAGE_ALT },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:image", content: OG_IMAGE_URL },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: SITE_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Enzo",
          jobTitle: "Full-stack Developer & UX/UI Designer",
          email: "mailto:enzoaugusto1108@gmail.com",
          sameAs: ["https://github.com/ozne-august", "https://www.linkedin.com/in/ozne-augusto/"],
        }),
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <About />
      <Experience />
      <Capabilities />
      <AdditionalWork />
      <Contact />
    </>
  );
}
