import { IdeaBrowser } from "@/components/idea-browser";
import { getDictionary } from "@/i18n";
import { discoveryFilters, ideas } from "@/lib/sample-data";

export default function IdeasPage() {
  const dict = getDictionary("en");

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div>
        <div>
          <h1 className="text-3xl font-black text-ink">{dict.ideas.title}</h1>
          <p className="mt-2 max-w-2xl leading-7 text-ink/65">
            Filter for gases, mechanisms, maturity, impact, underdeveloped ideas,
            red-team needs, cost-model needs, building-material ideas, and low-risk
            candidates.
          </p>
        </div>
      </div>
      <IdeaBrowser
        ideas={ideas}
        filters={discoveryFilters}
        copy={{
          searchLabel: dict.ideas.searchLabel,
          searchPlaceholder: dict.ideas.searchPlaceholder,
          filtersLabel: dict.ideas.filters,
          clearFilters: dict.ideas.clearFilters,
          resultSingular: dict.ideas.resultSingular,
          resultPlural: dict.ideas.resultPlural,
          noResultsTitle: dict.ideas.noResultsTitle,
          noResultsBody: dict.ideas.noResultsBody
        }}
      />
    </section>
  );
}
