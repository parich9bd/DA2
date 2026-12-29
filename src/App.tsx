import { useRef } from "react";
import { CinematicHero } from "@/components/ui/cinematic-landing-hero";

const GITHUB = "https://github.com/parich9bd";
const REPOSITORY = `${GITHUB}/DA2`;
const AVATAR = "/pari.jpg";
const codeIcon = <span aria-hidden="true">&lt;/&gt;</span>;
const starIcon = <span aria-hidden="true">✦</span>;

export default function App() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={scrollRef} className="w-full h-screen overflow-y-auto overflow-x-hidden">
      <CinematicHero
        scrollContainerRef={scrollRef}
        brandName="PARI"
        tagline1="Hello, I'm Pari."
        tagline2="Welcome to my space."
        cardCoverImage={AVATAR}
        cardCoverAlt="Portrait of Pari"
        cardCoverHref={GITHUB}
        cardAspectRatio={1}
        dockCardAtEnd
        cardHeading="A space to create."
        cardDescription="A personal corner for ideas, experiments and projects. Explore the work on GitHub."
        phoneEyebrow="Hello, world"
        phoneTitle="Pari"
        phoneAvatar="P"
        phonePreviewImage={AVATAR}
        phonePreviewAlt="Portrait of Pari"
        phonePreviewTag="GITHUB"
        metricValue={1}
        metricLabel="Featured project"
        metricSublabel="DA2 on GitHub"
        phoneFeatures={[
          { icon: codeIcon, title: "DA2", subtitle: "Explore the project", tag: "CODE", accent: "blue" },
          { icon: starIcon, title: "Personal space", subtitle: "Ideas and experiments", accent: "indigo" },
        ]}
        badges={[
          { icon: codeIcon, title: "DA2", subtitle: "Featured project" },
          { icon: starIcon, title: "Pari", subtitle: "Personal space" },
        ]}
        ctaHeading="Let's keep creating."
        ctaDescription="Find this project and more on GitHub."
        showDitherWave
        ctaButtonsVariant="dither"
        primaryCta={{ sublabel: "Visit", label: "GitHub profile", href: GITHUB, target: "_blank", ariaLabel: "Visit Pari's GitHub profile" }}
        secondaryCta={{ sublabel: "Explore", label: "View DA2", href: REPOSITORY, target: "_blank", ariaLabel: "View the DA2 repository" }}
      />
    </div>
  );
}
