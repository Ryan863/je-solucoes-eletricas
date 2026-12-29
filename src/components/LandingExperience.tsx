"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HeroSection } from "@/components/HeroSection";
import { ServicesSection } from "@/components/ServicesSection";
import { StandardSection } from "@/components/StandardSection";
import { ProcessSection } from "@/components/ProcessSection";
import { SocialProofCoverageSection } from "@/components/SocialProofCoverageSection";
import { ClosingFooter } from "@/components/ClosingFooter";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export function LandingExperience() {
  const mainRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".hero-reveal", {
          y: 26,
          opacity: 0,
          duration: 0.85,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });

        const groups = gsap.utils.toArray<HTMLElement>("[data-reveal-group]");
        groups.forEach((group) => {
          const items = group.querySelectorAll("[data-reveal]");
          if (!items.length) return;

          gsap.from(items, {
            y: 28,
            opacity: 0,
            duration: 0.75,
            stagger: 0.09,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: group,
              start: "top 86%",
              once: true,
            },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: mainRef }
  );

  useEffect(() => {
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        ScrollTrigger.refresh();
      });
    }
  }, []);

  return (
    <div ref={mainRef}>
      <main>
        <HeroSection />
        <ServicesSection />
        <StandardSection />
        <ProcessSection />
        <SocialProofCoverageSection />
      </main>
      <ClosingFooter />
    </div>
  );
}
