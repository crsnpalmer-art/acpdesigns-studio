import { projects } from "@/content/projects";
import { SiteChrome } from "../SiteChrome";
import shared from "../screening.module.css";
import { WorkList } from "./WorkList";
import styles from "./Work.module.css";

export default function WorkPage() {
  return (
    <SiteChrome current="work">
      <div className={styles.hero}>
        <p className={`${shared.eyebrow} ${shared.enter}`}>Featured projects · Lab builds</p>
        <div className={styles.heroRow}>
          <h1 className={`${shared.h1} ${shared.enter} ${shared.d1}`}>Work.</h1>
          <p className={`${shared.lead} ${styles.heroLead} ${shared.enter} ${shared.d2}`}>
            {projects.length} projects across property AI, apps, websites and 3D. One list, each
            project in it once.
          </p>
        </div>
      </div>
      <WorkList />
    </SiteChrome>
  );
}
