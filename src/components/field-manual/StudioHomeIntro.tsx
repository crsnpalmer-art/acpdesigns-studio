import Image from "next/image";
import { ArrowDownRightIcon, ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import { LyraDemo, StudioScene } from "./StudioHomeInteractive";
import styles from "./StudioHome.module.css";

export default function StudioHomeIntro() {
  return (
    <>
      <section id="main-content" className={styles.hero} aria-labelledby="hero-title" tabIndex={-1}>
        <div className={styles.heroInner}>
          <div className={styles.lead}>
            <p className={styles.kicker}>Independent design &amp; software studio</p>
            <h1 id="hero-title">Built for<br />{" "}<em>real work.</em></h1>
            <p className={styles.leadDetail}>
              AI property operations, leasing &amp; marketing systems, macOS/iOS apps, and architectural 3D by Armon Carson Palmer.
            </p>
            <a className={styles.heroLink} href="#selected-work">
              Explore the work <ArrowDownRightIcon aria-hidden="true" />
            </a>
          </div>
          <StudioScene />
        </div>
      </section>
      <section id="selected-work" className={styles.work} aria-labelledby="selected-work-title">
        <h2 id="selected-work-title">Selected work<span>.</span></h2>
        <div className={styles.workGrid}>
          <article className={styles.property}>
            <Image
              src="/property-videos/first-and-main.jpg"
              alt="First and Main Condominiums in Northport, Alabama"
              fill
              sizes="(max-width: 680px) 94vw, 62vw"
            />
            <div className={styles.featureCopy}>
              <p className={styles.kicker}>Leasing, Websites &amp; AI Ops</p>
              <h3>Rent Palmer &amp; Portfolio</h3>
              <p>Five branded property sites, a custom application &amp; referral hub, and 17+ cloud AI workflows across 109 units.</p>
              <a className={styles.projectLink} href="https://rentpalmer.com" target="_blank" rel="noreferrer">
                Visit rentpalmer.com <ArrowUpRightIcon aria-hidden="true" />
              </a>
            </div>
          </article>
          <article className={styles.portal}>
            <div className={styles.phone}>
              <Image
                src="/studio/the-portal.webp"
                alt="The Portal’s iPhone launch screen"
                width={299}
                height={650}
                sizes="(max-width: 680px) 50vw, 15vw"
              />
            </div>
            <div className={styles.featureCopy}>
              <p className={styles.kicker}>iOS app</p>
              <h3>The Portal</h3>
              <p>College football transfers across the FBS.</p>
              <a className={styles.projectLink} href="https://apps.apple.com/us/app/the-portal-cfb-transfers/id6757326986">
                View on the App Store <ArrowUpRightIcon aria-hidden="true" />
              </a>
            </div>
          </article>
          <article className={styles.lyra}>
            <div className={styles.lyraCopy}>
              <p className={styles.kicker}>Voice &amp; text assistant</p>
              <h3>Lyra<span>.</span></h3>
              <p>Follow what happens when a leasing inquiry or maintenance call comes in.</p>
              <a className={styles.projectLink} href="#hermes">
                Explore the property systems <ArrowUpRightIcon aria-hidden="true" />
              </a>
            </div>
            <LyraDemo />
          </article>
        </div>
      </section>
    </>
  );
}
