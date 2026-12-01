"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon } from "@phosphor-icons/react";
import { appIcons } from "@/content/app-icons";
import { categories, projects, type ProjectCategory } from "@/content/projects";
import { AppIcon } from "../AppIcon";
import { MediaSlot } from "../MediaSlot";
import shared from "../screening.module.css";
import styles from "./Work.module.css";

type Filter = "all" | ProjectCategory;

const anchorIds: Record<ProjectCategory, string> = {
  "property-ai": "property-ai",
  apps: "apps",
  websites: "websites",
  spatial: "spatial",
};

// Number projects once, in list order, so the numbers stay put when a filter is on.
const numbered = projects.map((project, index) => ({
  ...project,
  number: String(index + 1).padStart(2, "0"),
}));

export function WorkList() {
  const [filter, setFilter] = useState<Filter>("all");

  const filters: { id: Filter; label: string }[] = [
    { id: "all", label: `All · ${projects.length}` },
    ...categories.map((category) => ({
      id: category.id as Filter,
      label: `${category.title} · ${projects.filter((p) => p.category === category.id).length}`,
    })),
  ];

  return (
    <>
      <div
        className={`${styles.filters} ${shared.enter} ${shared.d3}`}
        role="group"
        aria-label="Filter by category"
      >
        {filters.map((item) => (
          <button
            key={item.id}
            className={styles.filter}
            type="button"
            aria-pressed={filter === item.id}
            onClick={() => setFilter(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {categories
        .filter((category) => filter === "all" || filter === category.id)
        .map((category) => {
          const items = numbered.filter((project) => project.category === category.id);
          const position = categories.indexOf(category) + 1;
          // A category with app icons keeps an icon column on every row, so names line up.
          const iconColumn = items.some((project) => appIcons[project.name]);
          return (
            <section
              // Keyed by filter too, so a filter change remounts the list and it cascades in.
              key={`${filter}-${category.id}`}
              className={styles.category}
              id={anchorIds[category.id]}
              aria-labelledby={`${category.id}-title`}
            >
              <div className={`${styles.categoryHead} ${shared.swapIn}`}>
                <div className={styles.categoryTitle}>
                  <span className={shared.eyebrow}>
                    {String(position).padStart(2, "0")} · {items.length} projects · {category.note}
                  </span>
                  <h2 className={styles.categoryHeading} id={`${category.id}-title`}>
                    {category.title}
                  </h2>
                </div>
                <MediaSlot id={category.slot} fill className={styles.categorySlot} />
              </div>
              <div className={shared.cascade}>
                {items.map((project) => {
                  const live = project.status === "Live";
                  const external = project.link?.href.startsWith("http");
                  return (
                    <article key={project.name} className={styles.row}>
                      <span className={`${shared.slate} ${styles.rowNumber}`}>{project.number}</span>
                      <h3 className={`${styles.rowName} ${iconColumn ? styles.rowNameIcon : ""}`}>
                        {iconColumn ? (
                          appIcons[project.name] ? (
                            <AppIcon name={project.name} size={44} className={styles.rowIcon} />
                          ) : (
                            <span className={styles.rowIconBlank} aria-hidden="true" />
                          )
                        ) : null}
                        {project.name}
                      </h3>
                      <p className={styles.rowSummary}>{project.summary}</p>
                      <div className={styles.rowMeta}>
                        <span className={`${shared.chip} ${live ? shared.chipLive : ""}`}>
                          {live ? <span className={shared.dot} aria-hidden="true" /> : null}
                          {project.status}
                        </span>
                        {project.link ? (
                          external ? (
                            <a
                              className={`${shared.textLink} ${styles.external}`}
                              href={project.link.href}
                              target="_blank"
                              rel="noreferrer"
                            >
                              {project.link.label}
                              <ArrowUpRightIcon aria-hidden="true" size={14} />
                            </a>
                          ) : (
                            <Link className={shared.textLink} href={project.link.href}>
                              {project.link.label}
                              <ArrowRightIcon aria-hidden="true" size={14} />
                            </Link>
                          )
                        ) : null}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })}
    </>
  );
}
