"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon } from "@phosphor-icons/react";
import { useState } from "react";
import styles from "./StudioVisualShowcase.module.css";

const BARNDO_VIEWS = [
  {
    id: "twilight",
    label: "Twilight Exterior",
    caption: "01 · Proposed exterior · Cycles render",
    src: "/studio/barndominium-twilight.webp",
    alt: "Twilight 3D architectural rendering of the 45 by 26 foot post-frame barndominium conversion",
  },
  {
    id: "kitchen",
    label: "Interior Kitchen",
    caption: "02 · Living & kitchen · Material study",
    src: "/studio/barndominium-kitchen.webp",
    alt: "Interior kitchen and living area 3D rendering inside the barndominium conversion",
  },
  {
    id: "cutaway",
    label: "3D Cutaway",
    caption: "03 · Section cutaway · Framing & layout",
    src: "/studio/barndominium-cutaway.webp",
    alt: "Architectural 3D section cutaway showing the full barndominium floor plan",
  },
  {
    id: "mep",
    label: "MEP & Slab",
    caption: "04 · Plumbing, HVAC & electrical coordination",
    src: "/studio/barndominium-mep.webp",
    alt: "3D MEP coordination render showing plumbing risers, HVAC ducting, and sub-slab trenching",
  },
] as const;

const PROPERTY_RENDERS = [
  {
    title: "Pinnacle Park at Northriver",
    tag: "50 townhomes · 360° & 3D",
    detail: "Photo-matched Cycles renders, 6-view 360° walkthrough with Day ↔ Dusk and Pool Pavilion, plus architectural 2D & 3D plans.",
    image: "/studio/pinnacle-aerial.webp",
    alt: "3D aerial rendering of Pinnacle Park at Northriver townhomes",
    href: "https://palmer-pinnacle.vercel.app/panoramas/",
    cta: "Launch 360° Tour",
    tourHref: "https://palmer-pinnacle.vercel.app/",
    siteHref: "https://www.pinnacleparknr.com/",
  },
  {
    title: "First and Main Condominiums",
    tag: "30 condos · 360° & A111 plans",
    detail: "Live Day ↔ Dusk 360° room walkthroughs, 3D tour, and dimension-verified A111 architectural 2D floor plans.",
    image: "/studio/first-and-main-3d.webp",
    alt: "3D tour preview of First and Main Condominiums in Northport",
    href: "https://palmer-firstmain.vercel.app/panoramas/",
    cta: "Launch 360° Tour",
    tourHref: "https://palmer-firstmain.vercel.app/",
    siteHref: "https://www.firstandmaincondos.com/",
  },
  {
    title: "The Station Townhomes",
    tag: "16 townhomes · 360° & floor plans",
    detail: "Twilight & daylight 360° walkthroughs, Cycles gallery, and detailed 2D/3D unit layouts for Main Avenue townhomes.",
    image: "/studio/the-station-dusk.webp",
    alt: "Twilight 3D rendering of The Station Townhomes in Northport, Alabama",
    href: "https://palmer-station.vercel.app/panoramas/",
    cta: "Launch 360° Tour",
    tourHref: "https://palmer-station.vercel.app/",
    siteHref: "https://www.thestationonmainave.com/",
  },
] as const;

const STACK_PILLS = [
  "Hermes",
  "Claude",
  "Gemini",
  "Cortex",
  "Twilio",
  "ElevenLabs",
  "Figma",
  "AppFolio",
  "Blender · Three.js",
] as const;

export default function StudioVisualShowcase() {
  const [activeView, setActiveView] = useState(0);
  const view = BARNDO_VIEWS[activeView];

  return (
    <section id="3d-showcase" className={styles.showcase} aria-labelledby="showcase-3d-title">
      <div className={styles.header}>
        <div>
          <p className={styles.eyebrow}>3D renderings, CAD &amp; spatial builds</p>
          <h2 id="showcase-3d-title">From raw dimensions to interactive 3D.</h2>
        </div>
        <div className={styles.headerRight}>
          <p>
            Architectural visualizations, MEP coordination models, and browser-based property walkthroughs built alongside the software and operations stack.
          </p>
          <a
            className={styles.hubLink}
            href="https://palmer-3d-tours.vercel.app"
            target="_blank"
            rel="noreferrer"
          >
            Open Interactive 3D Hub <ArrowUpRightIcon aria-hidden="true" />
          </a>
        </div>
      </div>

      <article className={styles.barndo} aria-label="Barndominium 3D CAD and MEP showcase">
        <div className={styles.barndoStage}>
          <Image
            src={view.src}
            alt={view.alt}
            fill
            sizes="(max-width: 960px) 100vw, 58vw"
          />
          <span className={styles.barndoCaption}>{view.caption}</span>
        </div>

        <div className={styles.barndoCopy}>
          <div>
            <p className={styles.barndoKicker}>Featured 3D CAD &amp; MEP build</p>
            <h3>Barndominium Conversion</h3>
            <p>
              A full 45′ × 26′ post-frame conversion modeled from one shared spec—linking Cycles renders, an interactive Three.js walkthrough with ⅛-inch measurement tools, eight 2D DXF trade drawings, and contractor bid &amp; permit sets.
            </p>
          </div>

          <div className={styles.viewTabs} role="group" aria-label="Choose a Barndominium render view">
            {BARNDO_VIEWS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={styles.viewTab}
                aria-pressed={idx === activeView}
                onClick={() => setActiveView(idx)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <dl className={styles.specs}>
            <div>
              <dt>Footprint</dt>
              <dd>45′ × 26′ post-frame</dd>
            </div>
            <div>
              <dt>3D pipeline</dt>
              <dd>Blender Cycles + Three.js GLB</dd>
            </div>
            <div>
              <dt>CAD sheets</dt>
              <dd>8 DXF trade drawings</dd>
            </div>
            <div>
              <dt>Deliverables</dt>
              <dd>4-sheet bid &amp; 12-sheet permit PDF</dd>
            </div>
          </dl>
        </div>
      </article>

      <div className={styles.renderGrid}>
        {PROPERTY_RENDERS.map((item) => (
          <article key={item.title} className={styles.renderCard}>
            <div className={styles.renderThumb}>
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 960px) 100vw, 31vw"
              />
            </div>
            <div className={styles.renderBody}>
              <small>{item.tag}</small>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
              <div className={styles.renderLinks}>
                <a
                  className={styles.renderLink}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {item.cta} <ArrowUpRightIcon aria-hidden="true" />
                </a>
                <a
                  className={styles.renderLinkMuted}
                  href={item.tourHref}
                  target="_blank"
                  rel="noreferrer"
                >
                  3D Floor Plan <ArrowUpRightIcon aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      <article className={styles.palmerccBanner} aria-label="Palmer Construction Company Renderings Studio">
        <div>
          <p className={styles.barndoKicker}>Dedicated renderings hub · palmercc.co</p>
          <h3>Palmer Construction Renderings &amp; 3D Studio</h3>
          <p>
            A separate password-protected visual archive built specifically to organize and share our 3D renderings, labeled solar/plumbing/HVAC X-ray boards, downloadable full-resolution stills, and direct browser launchers for every Palmer community model.
          </p>
          <div className={styles.palmerccActions}>
            <a
              className={styles.palmerccPrimary}
              href="https://palmercc.co"
              target="_blank"
              rel="noreferrer"
            >
              Open palmercc.co <ArrowUpRightIcon aria-hidden="true" />
            </a>
            <a
              className={styles.hubLink}
              href="https://palmer-3d-tours.vercel.app"
              target="_blank"
              rel="noreferrer"
              style={{ color: "var(--on-dark)" }}
            >
              All 3D Tours Hub <ArrowUpRightIcon aria-hidden="true" />
            </a>
          </div>
        </div>
        <dl className={styles.palmerccMeta}>
          <div>
            <dt>High-res archive</dt>
            <dd>24 downloadable stills</dd>
          </div>
          <div>
            <dt>Technical boards</dt>
            <dd>6 labeled MEP &amp; solar X-rays</dd>
          </div>
          <div>
            <dt>WebGL 3D viewers</dt>
            <dd>5 interactive models</dd>
          </div>
          <div>
            <dt>Communities covered</dt>
            <dd>Barndo · Pinnacle · F&amp;M · Station · Forest Lake</dd>
          </div>
        </dl>
      </article>

      <div className={styles.stackStrip} aria-label="Platforms and tools we build with">
        <div className={styles.stackTitle}>
          <small>The studio stack</small>
          <strong>Built across AI, voice, design, and 3D pipelines</strong>
        </div>
        <ul className={styles.stackPills}>
          {STACK_PILLS.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
        <Link className={styles.stackLink} href="/systems">
          See the full stack <ArrowRightIcon aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
