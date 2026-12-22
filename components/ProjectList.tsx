"use client";

import { useState } from "react";
import Entry from "@/components/Entry";
import { projects } from "@/lib/data";

const filters = ["All", ...new Set(projects.map((p) => p.category))];

export default function ProjectList() {
  const [filter, setFilter] = useState("All");

  return (
    <>
      <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-6 pb-4">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            data-filter={f}
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className="cursor-pointer border-b-2 border-transparent pb-1 text-sm text-muted transition-colors duration-200 hover:text-ink aria-pressed:border-accent aria-pressed:text-ink"
          >
            {f}
          </button>
        ))}
      </div>
      {projects.map((p) => (
        <div key={p.title} data-category={p.category} hidden={filter !== "All" && filter !== p.category}>
          <Entry label={p.category} title={p.title} description={p.description} tags={p.tags} />
        </div>
      ))}
    </>
  );
}
