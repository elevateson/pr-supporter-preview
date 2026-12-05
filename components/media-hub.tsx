"use client";

import { useState } from "react";
import type { MediaType } from "@/lib/content";

export type MediaCard = {
  id: string;
  type: MediaType;
  sample: boolean;
  url: string;
  title: string;
  summary: string;
  dateLabel: string;
};

export type LinkCard = {
  id: string;
  sample: boolean;
  sourceName: string;
  url: string;
  title: string;
  summary: string;
  dateLabel: string;
};

type Filter = "all" | MediaType;

type Labels = {
  all: string;
  photo: string;
  video: string;
  press: string;
  event: string;
  sample: string;
  curated: string;
  empty: string;
  filtersLabel: string;
};

const filters: Filter[] = ["all", "photo", "video", "press", "event"];

export function MediaHub({
  items,
  links,
  labels,
}: {
  items: MediaCard[];
  links: LinkCard[];
  labels: Labels;
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = filter === "all" ? items : items.filter((item) => item.type === filter);

  return (
    <div>
      <div role="group" aria-label={labels.filtersLabel} className="flex flex-wrap gap-2">
        {filters.map((key) => {
          const selected = filter === key;
          return (
            <button
              key={key}
              type="button"
              aria-pressed={selected}
              onClick={() => setFilter(key)}
              className={`px-3 py-1.5 text-sm ${
                selected ? "bg-gold font-semibold text-ink" : "border border-line bg-white text-ink"
              }`}
            >
              {labels[key]}
            </button>
          );
        })}
      </div>

      {visible.length === 0 ? <p className="mt-6 text-sm text-muted">{labels.empty}</p> : null}

      <ul className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {visible.map((item) => (
          <li key={item.id}>
            <a href={item.url} target="_blank" rel="noopener noreferrer" className="block">
              <div className="relative aspect-[16/10] bg-placeholder">
                <span className="absolute bottom-2 left-2 bg-navy px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide text-white">
                  {labels[item.type]}
                </span>
              </div>
              <p className="mt-2 text-[11px] font-semibold uppercase tracking-wide text-navy">
                {item.sample ? labels.sample : null}
                {item.sample ? " · " : null}
                {item.dateLabel}
              </p>
              <p className="mt-1 text-sm leading-snug text-ink">{item.title}</p>
            </a>
          </li>
        ))}
      </ul>

      <h3 className="mt-10 font-display text-2xl text-navy">{labels.curated}</h3>
      <ul className="mt-4 divide-y divide-line border-y border-line">
        {links.map((link) => (
          <li key={link.id} className="grid gap-2 py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
            <p className="text-sm text-muted">
              {link.sample ? (
                <span className="font-semibold uppercase tracking-wide text-navy">{labels.sample}</span>
              ) : (
                link.sourceName
              )}
              <span className="block">{link.dateLabel}</span>
            </p>
            <div>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-navy underline decoration-gold underline-offset-4"
              >
                {link.title}
              </a>
              <p className="mt-1 text-sm leading-relaxed text-ink">{link.summary}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
