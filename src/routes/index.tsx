import { createFileRoute } from "@tanstack/react-router";
import {
  BeforeAfterSection,
  ContactSection,
  FeaturedProjectsSection,
  HeroSection,
  IntroductionSection,
  ProcessSection,
  ReelsSection,
  SiteFooter,
} from "@/components/marketing/sections";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "4star Interior & Construction | Spaces That Inspire" },
      {
        name: "description",
        content:
          "Thoughtful interior design and construction for homes, workplaces, and the spaces in between. Based in Faridpur, Bangladesh.",
      },
      { property: "og:title", content: "4star Interior & Construction | Spaces That Inspire" },
      {
        property: "og:description",
        content:
          "Thoughtful interior design and construction for homes, workplaces, and the spaces in between. Based in Faridpur, Bangladesh.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function Index() {
  return (
    <>
      <HeroSection />
      <main>
        <IntroductionSection />
        <FeaturedProjectsSection />
        <ProcessSection />
        <BeforeAfterSection />
        <ReelsSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
