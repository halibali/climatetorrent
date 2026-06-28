"use client";

import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { IdeaCard } from "@/components/idea-card";
import type { IdeaRecord } from "@/lib/sample-data";
import { cn } from "@/lib/utils";

type IdeaBrowserCopy = {
  searchLabel: string;
  searchPlaceholder: string;
  filtersLabel: string;
  clearFilters: string;
  resultSingular: string;
  resultPlural: string;
  noResultsTitle: string;
  noResultsBody: string;
};

type IdeaBrowserProps = {
  ideas: IdeaRecord[];
  filters: string[];
  copy: IdeaBrowserCopy;
};

function searchableText(idea: IdeaRecord) {
  return [
    idea.title,
    idea.shortSummary,
    idea.plainLanguagePitch,
    idea.whyPeopleShouldCare,
    idea.youtubeVideoUrl ?? "",
    idea.targetGas,
    idea.mechanismType,
    idea.whyItMightScale,
    idea.whatCouldGoWrong,
    idea.currentEvidenceLevel,
    idea.ownerUsername,
    idea.desiredNextTasks.join(" "),
    idea.needs.join(" "),
    idea.tags.join(" "),
    idea.references.map((reference) => reference.title).join(" "),
    idea.tasks.map((task) => `${task.title} ${task.type}`).join(" ")
  ]
    .join(" ")
    .toLowerCase();
}

function matchesDiscoveryFilter(idea: IdeaRecord, filter: string) {
  const normalizedFilter = filter.toLowerCase();

  if (["co2", "ch4", "n2o", "mixed"].includes(normalizedFilter)) {
    return idea.targetGas.toLowerCase() === normalizedFilter;
  }

  if (normalizedFilter === "highest impact score") {
    return idea.impactScore >= 75;
  }

  if (normalizedFilter === "most underdeveloped") {
    return idea.maturityLevel <= 2;
  }

  return searchableText(idea).includes(normalizedFilter);
}

export function IdeaBrowser({ ideas, filters, copy }: IdeaBrowserProps) {
  const [query, setQuery] = useState("");
  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredIdeas = useMemo(() => {
    return ideas.filter((idea) => {
      const haystack = searchableText(idea);
      const matchesQuery = !normalizedQuery || haystack.includes(normalizedQuery);
      const matchesFilters = activeFilters.every((filter) =>
        matchesDiscoveryFilter(idea, filter)
      );

      return matchesQuery && matchesFilters;
    });
  }, [activeFilters, ideas, normalizedQuery]);

  function toggleFilter(filter: string) {
    setActiveFilters((current) =>
      current.includes(filter)
        ? current.filter((activeFilter) => activeFilter !== filter)
        : [...current, filter]
    );
  }

  function clearFilters() {
    setQuery("");
    setActiveFilters([]);
  }

  const hasActiveSearch = normalizedQuery.length > 0 || activeFilters.length > 0;

  return (
    <>
      <div className="mt-6 grid gap-5 lg:grid-cols-[minmax(260px,360px)_1fr] lg:items-start">
        <div className="flex items-center gap-2 rounded-lg border border-ink/10 bg-white px-3 py-2 shadow-sm">
          <Search size={17} className="shrink-0 text-ink/50" />
          <input
            aria-label={copy.searchLabel}
            className="w-full bg-transparent text-sm outline-none"
            placeholder={copy.searchPlaceholder}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          {query ? (
            <button
              type="button"
              title={copy.clearFilters}
              onClick={() => setQuery("")}
              className="grid h-7 w-7 shrink-0 place-items-center rounded-lg text-ink/55 transition hover:bg-mist hover:text-ink"
            >
              <X size={15} />
            </button>
          ) : null}
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-wide text-ink/60">
            {copy.filtersLabel}
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {filters.map((filter) => {
              const active = activeFilters.includes(filter);

              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleFilter(filter)}
                  className={cn(
                    "inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold transition",
                    active
                      ? "border-reef bg-reef text-white"
                      : "border-ink/10 bg-white text-ink/75 hover:border-reef/30 hover:bg-mist"
                  )}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-sm text-ink/60">
        <span>
          {filteredIdeas.length}{" "}
          {filteredIdeas.length === 1 ? copy.resultSingular : copy.resultPlural}
        </span>
        {hasActiveSearch ? (
          <button
            type="button"
            onClick={clearFilters}
            className="inline-flex items-center gap-2 rounded-lg border border-ink/10 bg-white px-3 py-2 font-semibold text-ink transition hover:bg-mist"
          >
            <X size={15} />
            {copy.clearFilters}
          </button>
        ) : null}
      </div>

      <div className="mt-6 grid gap-4">
        {filteredIdeas.map((idea) => (
          <IdeaCard key={idea.id} idea={idea} />
        ))}
      </div>

      {filteredIdeas.length === 0 ? (
        <div className="mt-6 rounded-lg border border-ink/10 bg-white p-6 text-center shadow-sm">
          <h2 className="text-xl font-bold text-ink">{copy.noResultsTitle}</h2>
          <p className="mt-2 text-sm leading-6 text-ink/65">{copy.noResultsBody}</p>
        </div>
      ) : null}
    </>
  );
}
