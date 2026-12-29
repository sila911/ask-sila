import { InfoCircle, SearchNormal1 } from "iconsax-react";
import { GlassTabs } from "@/components/liquid-glass";
import { GlassInput } from "@/components/liquid-glass/glass-input";
import { GlassSelect } from "@/components/liquid-glass/glass-select";
import { sounds } from "../../../utils/soundEffects";

const SORT_OPTIONS = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
  { value: "views", label: "Most Viewed" },
  { value: "likes", label: "Most Liked" },
];

export default function QuestionFilters({
  searchQuery,
  setSearchQuery,
  statusFilter,
  setStatusFilter,
  sortBy,
  setSortBy,
  filteredCount,
  totalQuestions,
  pendingCount,
  answeredCount,
  pinnedCount,
  hiddenCount,
}) {
  const statusOptions = [
    { value: "all", label: `All (${totalQuestions})` },
    { value: "pending", label: `Pending (${pendingCount})` },
    { value: "answered", label: `Answered (${answeredCount})` },
    { value: "pinned", label: `Pinned (${pinnedCount})` },
    { value: "hidden", label: `Private (${hiddenCount})` },
  ];

  return (
    <>
      {/* Header with Title & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[color:var(--card-border)] mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-cyan-500/15 text-cyan-500 flex items-center justify-center border border-cyan-500/30 shrink-0 shadow-inner">
            <InfoCircle size={22} variant="Bold" />
          </div>
          <div>
            <h3 className="font-bold text-lg font-['Racing_Sans_One',sans-serif] tracking-wide flex items-center gap-2">
              Manage Questions
              <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 border border-cyan-500/25 font-sans font-semibold">
                {filteredCount} of {totalQuestions}
              </span>
            </h3>
            <p className="text-xs text-[color:var(--app-muted)]">
              Moderation, answer shortcuts, details &amp; action menu
            </p>
          </div>
        </div>

        <div className="w-full sm:w-72">
          <GlassInput
            size="lg"
            value={searchQuery}
            onValueChange={(next) => setSearchQuery(next ?? "")}
            placeholder="Search questions or @telegram..."
            aria-label="Search questions"
            start={<SearchNormal1 />}
            clearable
            clearLabel="Clear search"
            className="w-full"
          />
        </div>
      </div>

      {/* Filter Tabs & Sort Select (uniform 48px row) */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="max-w-full overflow-x-auto pb-1 sm:pb-0">
          <GlassTabs
            aria-label="Filter questions by status"
            size="lg"
            value={statusFilter}
            onValueChange={(next) => {
              sounds.playClick();
              setStatusFilter(next);
            }}
            options={statusOptions}
          />
        </div>

        <GlassSelect
          aria-label="Sort questions"
          placeholder="Sort order"
          value={sortBy}
          onValueChange={(next) => {
            if (next) {
              sounds.playClick();
              setSortBy(next);
            }
          }}
          options={SORT_OPTIONS}
          className="w-44"
        />
      </div>
    </>
  );
}
