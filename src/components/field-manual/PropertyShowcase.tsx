"use client";

import Image from "next/image";
import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react";
import { useEffect, useRef, useState, type FocusEvent } from "react";
import { flushSync } from "react-dom";
import styles from "./FieldManual.module.css";

function withViewTransition(update: () => void) {
  const canTransition =
    typeof document !== "undefined" &&
    "startViewTransition" in document &&
    !document.hidden &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!canTransition) {
    update();
    return;
  }
  const transition = (
    document as Document & {
      startViewTransition: (cb: () => void) => { finished: Promise<void> };
    }
  ).startViewTransition(() => flushSync(update));
  transition.finished.catch(() => {});
}

const ROTATION_INTERVAL = 9000;

const properties = [
  {
    slug: "pinnacle-park",
    title: ["Pinnacle Park", "at Northriver"],
    meta: "Tuscaloosa, AL · 50 Palmer-managed luxury townhomes · Northriver Estate site",
    systems: [
      ["Lyra + Volley", "24/7 voice/SMS intake plus macOS iMessage reply triage with [CHECK] gates."],
      ["Claude Duet + Apps Script", "6:30 AM work-order vendor PDFs, Collections HQ, and Realm-X approval cards."],
      ["AppFolio Site & SEO", "Custom Duda theme, /apply-now flow, GatedResidenceCommunity & FAQ schema."],
    ],
    description:
      "At Pinnacle Park, calls are answered around the clock, maintenance becomes daily per-trade vendor PDFs, and our whole-home North Tuscaloosa website targets luxury families without overlapping our student properties.",
    href: "https://www.pinnacleparknr.com/",
    linkLabel: "Visit Pinnacle Park",
    image: "/property-videos/pinnacle-park.jpg",
    imageAlt: "Entrance to Pinnacle Park at Northriver",
  },
  {
    slug: "first-and-main",
    title: ["First and Main", "Condominiums"],
    meta: "Northport, AL · 30 riverfront condos · Student living · Riverfront Editorial site",
    systems: [
      ["Rent Palmer", "6-step /apply intake and /referral portal generating prefilled friend-apply links."],
      ["Leasing HQ & Kae", "Apps Script Bedroom Board syncs, Playwright lease-sender, and Kae turn pages."],
      ["AppFolio Site & SEO", "Custom Duda theme targeting Northport Black Warrior riverfront all-inclusive condos."],
    ],
    description:
      "At First and Main, prospects move cleanly from our riverfront SEO site to rentpalmer.com, numbered Google Sheet trackers, e-signature lease prep, and Kae move-in checklists—with human sign-off on every lease.",
    href: "https://www.firstandmaincondos.com/",
    linkLabel: "Visit First and Main",
    image: "/property-videos/first-and-main.jpg",
    imageAlt: "First and Main condominium building in Northport",
  },
  {
    slug: "the-station",
    title: ["The Station", "Townhomes"],
    meta: "Northport, AL · 16 brick townhomes · Student living · Historic Main Ave site",
    systems: [
      ["Lyra + Rent Palmer", "24/7 calls/texts plus custom /apply and Fall 2027 referral brochure & portal."],
      ["Duet + Signing Watch", "Cloud renewals, occupancy, and daily unsigned-lease tracking across 4BR units."],
      ["AppFolio Site & SEO", "Custom Duda theme built around downtown Northport 4BR townhomes with 1GB fiber."],
    ],
    description:
      "At The Station, a leasing inquiry or resident referral ($100/bed, up to $250/unit) flows straight into our Google Sheet operating suite, AppFolio lease automation, and Kae turnover boards without losing a handoff.",
    href: "https://www.thestationonmainave.com/",
    linkLabel: "Visit The Station",
    image: "/property-videos/the-station.jpg",
    imageAlt: "The Station townhomes in Northport",
  },
  {
    slug: "forest-lake",
    title: ["Forest Lake", "+ Rosemary Circle"],
    meta: "Tuscaloosa, AL · 13 standalone homes across two communities · Tuscaloosa Lakeside site",
    systems: [
      ["Rent Palmer + Flyers", "Direct student applications, resident referrals, and custom Fall 2027 print flyers."],
      ["Separate-Books Ops", "Shared inbox routing with strict separate LLC books and Collections HQ tracking."],
      ["AppFolio Site & SEO", "Custom Duda theme targeting standalone 4BR rental houses near UA."],
    ],
    description:
      "At Forest Lake and Rosemary Circle, standalone-house marketing, Lyra 24/7 intake, Kae turn checklists, and separate-LLC collections stay organized across all thirteen homes—with human judgment on every decision.",
    href: "https://www.forestlakerentals.com/",
    linkLabel: "Visit Forest Lake",
    image: "/property-videos/forest-lake.jpg",
    imageAlt: "Forest Lake rental homes in Tuscaloosa",
  },
] as const;

export default function PropertyShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const sectionRef = useRef<HTMLElement>(null);
  const pausedRef = useRef(false);
  const manuallySelectedRef = useRef(false);
  const property = properties[activeIndex];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !("IntersectionObserver" in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.25 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = (event: MediaQueryListEvent) => setReduceMotion(event.matches);
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    if (!isVisible || reduceMotion) return;

    const interval = window.setInterval(() => {
      if (pausedRef.current || manuallySelectedRef.current || document.hidden) return;
      withViewTransition(() => {
        setActiveIndex((current) => (current + 1) % properties.length);
      });
    }, ROTATION_INTERVAL);

    return () => window.clearInterval(interval);
  }, [isVisible, reduceMotion]);

  const selectProperty = (index: number) => {
    manuallySelectedRef.current = true;
    withViewTransition(() => setActiveIndex(index));
  };

  const showPrevious = () => {
    selectProperty((activeIndex - 1 + properties.length) % properties.length);
  };

  const showNext = () => {
    selectProperty((activeIndex + 1) % properties.length);
  };

  const handleBlur = (event: FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      pausedRef.current = false;
    }
  };

  return (
    <section
      ref={sectionRef}
      id="case-studies"
      className={styles.caseStudy}
      aria-labelledby="case-study-title"
      onPointerEnter={() => { pausedRef.current = true; }}
      onPointerLeave={() => { pausedRef.current = false; }}
      onFocusCapture={() => { pausedRef.current = true; }}
      onBlurCapture={handleBlur}
    >
      <div className={styles.caseCopy} key={property.slug}>
        <div className={styles.caseHeader}>
          <p className={styles.sectionLabel}>Case study · Property operations</p>
          <span aria-hidden="true">
            {String(activeIndex + 1).padStart(2, "0")} / {String(properties.length).padStart(2, "0")}
          </span>
        </div>
        <h2 id="case-study-title">
          {property.title[0]}<br />{property.title[1]}
        </h2>
        <p className={styles.caseMeta}>{property.meta}</p>
        <p>{property.description}</p>
        <p className={styles.caseSystemsLabel}>The systems on this job</p>
        <dl aria-label="Systems working this property">
          {property.systems.map(([name, job]) => (
            <div key={name}><dt>{name}</dt><dd>{job}</dd></div>
          ))}
        </dl>
        <a href={property.href} target="_blank" rel="noreferrer">
          {property.linkLabel} <ArrowRightIcon aria-hidden="true" />
        </a>
      </div>

      <div className={styles.caseImage}>
        {properties.map((item, index) => (
          <div
            className={`${styles.casePhoto} ${index === activeIndex ? styles.casePhotoActive : ""}`}
            aria-hidden={index !== activeIndex}
            key={item.slug}
          >
            <Image
              src={item.image}
              alt={index === activeIndex ? item.imageAlt : ""}
              fill
              priority={index === 0}
              sizes="(max-width: 900px) 100vw, 62vw"
            />
          </div>
        ))}

        <button className={styles.casePrevious} type="button" onClick={showPrevious} aria-label="Show previous property">
          <ArrowLeftIcon aria-hidden="true" />
        </button>
        <button className={styles.caseNext} type="button" onClick={showNext} aria-label="Show next property">
          <ArrowRightIcon aria-hidden="true" />
        </button>

        <div className={styles.casePagination} aria-label="Choose a featured property">
          {properties.map((item, index) => (
            <button
              type="button"
              key={item.slug}
              aria-label={`${String(index + 1).padStart(2, "0")}: Show ${item.title.join(" ")}`}
              aria-current={index === activeIndex ? "true" : undefined}
              onClick={() => selectProperty(index)}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
