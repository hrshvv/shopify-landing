"use client";

import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useEffect, useId, type CSSProperties } from "react";

gsap.registerPlugin(ScrollTrigger, SplitText);

export interface FeatureRevealTriggerRange {
  start?: string;
  end?: string;
}

export interface FeatureRevealTriggers {
  no?: FeatureRevealTriggerRange;
  title?: FeatureRevealTriggerRange;
  content?: FeatureRevealTriggerRange;
  img?: FeatureRevealTriggerRange;
}

export interface FeatureRevealProperty {
  image?: string;
  imgClass?: string;
  no?: string | number;
  number?: string | number;
  titleClass?: string;
  title?: string;
  contentClass?: string;
  paragraphs?: string[];
  triggers?: FeatureRevealTriggers;
}

const IMAGES = [
  "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='900' viewBox='0 0 600 900'%3E%3Crect width='600' height='900' fill='%23ECFDF5'/%3E%3Crect x='60' y='120' width='480' height='660' rx='32' fill='%23FFFFFF' stroke='%23E2E8F0' stroke-width='3'/%3E%3Crect x='100' y='180' width='160' height='28' rx='14' fill='%23D1FAE5'/%3E%3Crect x='100' y='240' width='400' height='44' rx='12' fill='%230F172A'/%3E%3Crect x='100' y='310' width='320' height='20' rx='10' fill='%23CBD5E1'/%3E%3Crect x='100' y='390' width='400' height='320' rx='24' fill='%23F8FAFC' stroke='%23E2E8F0' stroke-width='2'/%3E%3C/svg%3E",
  "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='900' viewBox='0 0 600 900'%3E%3Crect width='600' height='900' fill='%23EFF6FF'/%3E%3Crect x='60' y='120' width='480' height='660' rx='32' fill='%23FFFFFF' stroke='%23E2E8F0' stroke-width='3'/%3E%3Crect x='100' y='180' width='180' height='28' rx='14' fill='%23DBEAFE'/%3E%3Crect x='100' y='240' width='380' height='44' rx='12' fill='%230F172A'/%3E%3Crect x='100' y='330' width='190' height='190' rx='20' fill='%23ECFDF5'/%3E%3Crect x='310' y='330' width='190' height='190' rx='20' fill='%23F8FAFC' stroke='%23E2E8F0' stroke-width='2'/%3E%3Crect x='100' y='540' width='400' height='170' rx='20' fill='%23F8FAFC' stroke='%23E2E8F0' stroke-width='2'/%3E%3C/svg%3E",
  "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='900' viewBox='0 0 600 900'%3E%3Crect width='600' height='900' fill='%23F8FAFC'/%3E%3Crect x='60' y='120' width='480' height='660' rx='32' fill='%23FFFFFF' stroke='%23E2E8F0' stroke-width='3'/%3E%3Crect x='100' y='180' width='150' height='28' rx='14' fill='%23ECFDF5'/%3E%3Crect x='100' y='240' width='360' height='44' rx='12' fill='%23059669'/%3E%3Crect x='100' y='330' width='400' height='240' rx='24' fill='%23ECFDF5'/%3E%3Crect x='100' y='600' width='220' height='56' rx='28' fill='%230F172A'/%3E%3C/svg%3E",
];

const defaultPropertiesData: FeatureRevealProperty[] = [
  {
    number: "01",
    no: "1",
    imgClass: "img-1",
    titleClass: "property-title-1",
    contentClass: "property-content-1",
    title: "Connect Your Store",
    image: IMAGES[0],
    paragraphs: [
      "Link your Shopify catalog in seconds with zero theme edits or manual imports.",
      "Products, collections, pricing, and live inventory stay synced automatically.",
    ],
    triggers: {
      img: { start: "-10% top", end: "15% top" },
      no: { start: "-1% top", end: "8% top" },
      title: { start: "-1% top", end: "8% top" },
      content: { start: "-1% top", end: "8% top" },
    },
  },
  {
    number: "02",
    no: "2",
    imgClass: "img-2",
    titleClass: "property-title-2",
    contentClass: "property-content-2",
    title: "Design Visually",
    image: IMAGES[1],
    paragraphs: [
      "Build product and landing pages with modular blocks in a clean visual studio.",
      "Customize typography, colors, and layouts without writing a single line of Liquid.",
    ],
    triggers: {
      img: { start: "10% top", end: "50% top" },
      no: { start: "22% top", end: "32% top" },
      title: { start: "22% top", end: "32% top" },
      content: { start: "22% top", end: "32% top" },
    },
  },
  {
    number: "03",
    no: "3",
    imgClass: "img-3",
    titleClass: "property-title-3",
    contentClass: "property-content-3",
    title: "Launch at Edge Speed",
    image: IMAGES[2],
    paragraphs: [
      "Publish instantly to your custom subdomain with sub-second load times.",
      "Global edge caching keeps mobile shoppers converting from the very first tap.",
    ],
    triggers: {
      img: { start: "40% top", end: "85% top" },
      no: { start: "55% top", end: "65% top" },
      title: { start: "55% top", end: "65% top" },
      content: { start: "55% top", end: "65% top" },
    },
  },
];

function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
}

interface HorizontalScrollCompProps {
  propertiesData?: FeatureRevealProperty[];
  bgColor?: string;
  imageParallaxRange?: number;
  cardGap?: number;
}

function HorizontalScrollComp({
  propertiesData = defaultPropertiesData,
  bgColor,
  imageParallaxRange = 30,
  cardGap = 15,
}: HorizontalScrollCompProps) {
  const uid = useId().replace(/:/g, "");
  const sectionId = `industries-${uid}`;

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.innerWidth <= 1025) return;
      const reducedMotion = prefersReducedMotion();
      const targetXPercent =
        propertiesData.length <= 3 ? -68 : -79;

      gsap.set(
        ".industry-img, .industry-no, .industry-title, .industry-content",
        { opacity: 1 },
      );

      gsap.to(".industry-container", {
        xPercent: targetXPercent,
        ease: "none",
        scrollTrigger: {
          trigger: `#${sectionId}`,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });

      if (reducedMotion) {
        ScrollTrigger.refresh();
        return;
      }

      const cards = document.querySelectorAll(`#${sectionId} .industry-card`);

      cards.forEach((card, i) => {
        const cfg = propertiesData[i]?.triggers || ({} as FeatureRevealTriggers);
        const startNo = cfg.no?.start || "top 70%";
        const endNo = cfg.no?.end || "top 40%";
        const startTitle = cfg.title?.start || "top 70%";
        const endTitle = cfg.title?.end || "top 40%";
        const startContent = cfg.content?.start || "top 70%";
        const endContent = cfg.content?.end || "top 40%";

        const noEl = card.querySelector(`[class*="industry-no-"]`);
        if (noEl) {
          const splitNo = new SplitText(noEl, {
            type: "chars,lines",
            mask: "lines",
          });

          gsap.from(splitNo.chars, {
            y: 120,
            rotate: 8,
            stagger: 0.04,
            duration: 0.35,
            ease: "power3.out",
            scrollTrigger: {
              trigger: `#${sectionId}`,
              start: startNo,
              end: endNo,
              toggleActions: "play none none reverse",
            },
          });
        }

        const titleEl = card.querySelector(`[class*="property-title-"]`);
        if (titleEl) {
          const titleLines = new SplitText(titleEl, {
            type: "lines",
            mask: "lines",
          });

          gsap.set(titleEl, { lineHeight: 1.2 });
          gsap.set(titleLines.lines, { lineHeight: 1.2 });

          gsap.from(titleLines.lines, {
            yPercent: 100,
            stagger: 0.04,
            duration: 0.35,
            ease: "power3.out",
            scrollTrigger: {
              trigger: `#${sectionId}`,
              start: startTitle,
              end: endTitle,
              toggleActions: "play none none reverse",
            },
          });
        }

        const contentEls = card.querySelectorAll(`[class*="property-content-"]`);
        contentEls.forEach((contentEl) => {
          const contentLines = new SplitText(contentEl, {
            type: "lines",
            mask: "lines",
          });

          gsap.from(contentLines.lines, {
            yPercent: 100,
            stagger: 0.04,
            delay: 0.08,
            duration: 0.38,
            ease: "power3.out",
            scrollTrigger: {
              trigger: `#${sectionId}`,
              start: startContent,
              end: endContent,
              toggleActions: "play none none reverse",
            },
          });
        });

        // Keep card images fixed inside their placeholder containers
      });

      ScrollTrigger.refresh();
    });

    return () => ctx.revert();
  }, [propertiesData, sectionId, imageParallaxRange]);

  const scrollHeightClass =
    propertiesData.length <= 3 ? "h-[420vh]" : "h-[600vh]";

  return (
    <section
      className={`relative z-10 w-full ${scrollHeightClass} text-foreground max-[1025px]:mt-0 max-[1025px]:h-fit max-[1025px]:px-[7vw] max-[1025px]:py-[12%] ${bgColor ? "" : "bg-background"}`}
      style={bgColor ? { backgroundColor: bgColor } : undefined}
      id={sectionId}
    >
      <div className="sticky top-0 flex h-screen w-full items-center overflow-hidden max-[1025px]:static max-[1025px]:h-fit max-[1025px]:flex-col max-[1025px]:items-start">
        <div
          className="industry-container flex w-fit flex-nowrap gap-(--card-gap) pl-[6vw] max-[1025px]:flex-col max-[1025px]:gap-[10vw] max-[1025px]:pl-0 max-md:gap-[15vw]"
          style={
            {
              "--card-gap": `${cardGap}vw`,
            } as CSSProperties & Record<`--${string}`, string>
          }
        >
          {propertiesData.map((property, index) => (
            <div
              key={index}
              className="industry-card flex h-screen w-[80vw] items-center gap-[5vw] max-[1025px]:h-fit max-[1025px]:w-full max-[1025px]:flex-col-reverse"
            >
              <div className="h-[76vh] w-[38vw] overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm max-[1025px]:h-[80vw] max-[1025px]:w-full max-[1025px]:rounded-[2vw] max-md:h-[110vw] max-md:rounded-[4vw]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={property.image}
                  alt={property.title || `step-img-${index + 1}`}
                  className={`industry-img industry-${property.imgClass} h-full w-full object-cover opacity-0 max-[1025px]:opacity-100`}
                  width={500}
                  height={900}
                />
              </div>

              <div className="flex w-[55%] flex-col gap-[4vh] max-[1025px]:w-full max-[1025px]:gap-[4vw] max-md:gap-[7vw]">
                <p
                  className={`industry-no industry-no-${property.no} font-heading text-[5.5em] leading-none font-bold text-emerald-600 opacity-0 max-[1025px]:text-[10vw] max-[1025px]:opacity-100`}
                >
                  {property.number}
                </p>

                <div className="flex h-fit w-full flex-col gap-[3vh] max-md:gap-[7vw]">
                  <h3
                    className={`industry-title font-heading text-[3.5em] leading-[1.2] font-semibold tracking-tight text-[#010110] opacity-0 max-[1025px]:text-[7.5vw] max-[1025px]:opacity-100 max-md:text-[9vw] ${property.titleClass}`}
                  >
                    {property.title}
                  </h3>

                  <div className="max-w-lg space-y-4 text-lg leading-relaxed text-slate-600 max-[1025px]:text-[2.5vw] max-md:text-[4.2vw]">
                    {(property.paragraphs as string[]).map((para, pIndex) => (
                      <p
                        key={pIndex}
                        className={`industry-content opacity-0 max-[1025px]:opacity-100 ${property.contentClass}`}
                      >
                        {para}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export interface HorizontalFeatureRevealProps {
  properties?: FeatureRevealProperty[];
  /** Optional background override. Falls back to the `bg-background` token. */
  bgColor?: string;
  /** Horizontal parallax travel of each image, in %. */
  imageParallaxRange?: number;
  /** Gap between cards, in vw. */
  cardGap?: number;
}

export default function HorizontalFeatureReveal({
  properties = defaultPropertiesData,
  bgColor,
  imageParallaxRange = 30,
  cardGap = 15,
}: HorizontalFeatureRevealProps) {
  return (
    <HorizontalScrollComp
      propertiesData={properties}
      bgColor={bgColor}
      imageParallaxRange={imageParallaxRange}
      cardGap={cardGap}
    />
  );
}
