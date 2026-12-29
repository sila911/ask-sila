import { AddSquare, FolderOpen, Setting2, Logout, Chart } from "iconsax-react";
import { GlassButton } from "@/components/liquid-glass";
import { GlassTabBar } from "@/components/liquid-glass/glass-tab-bar";
import { sounds } from "../../utils/soundEffects";

const ADMIN_TABS = [
  { value: "create", label: "Studio", icon: <AddSquare variant="Bulk" /> },
  { value: "library", label: "Library", icon: <FolderOpen variant="Bulk" /> },
  { value: "analytics", label: "Stats", icon: <Chart variant="Bulk" /> },
  { value: "admin", label: "Admin", icon: <Setting2 variant="Bulk" /> },
] as const;

type AdminTabId = (typeof ADMIN_TABS)[number]["value"];

export function DockTabs({
  activeTab,
  onChange,
  onLogout,
}: {
  activeTab: string;
  onChange: (tab: string) => void;
  onLogout: () => void;
}) {
  const currentTab: AdminTabId = ADMIN_TABS.some((t) => t.value === activeTab)
    ? (activeTab as AdminTabId)
    : "create";

  return (
    <div className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 max-w-[96vw]">
      <GlassTabBar
        aria-label="Admin workspace sections"
        items={ADMIN_TABS}
        value={currentTab}
        onValueChange={(next) => {
          sounds.playClick();
          onChange(next);
        }}
        lens="liquid"
      />

      <GlassButton
        size="lg"
        material="tinted"
        onClick={() => {
          sounds.playClick();
          onLogout();
        }}
        aria-label="Log out of admin workspace"
        className="w-12 !px-0 bg-rose-500 text-white shrink-0"
      >
        <Logout variant="Bulk" />
      </GlassButton>
    </div>
  );
}
