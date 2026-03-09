import { SITE_META } from "@/config/site";
import type { DeliveryMode } from "@/types/curriculum";
import { ModeToggle } from "@/components/learning/ModeToggle";

type TopNavProps = {
  themeMode: "light" | "dark";
  onToggleTheme: () => void;
  mode: DeliveryMode;
  onModeChange: (mode: DeliveryMode) => void;
};

export function TopNav({ themeMode, onToggleTheme, mode, onModeChange }: TopNavProps) {
  return (
    <header className="top-nav">
      <div className="top-nav-left">
        <div className="brand-block">
          <div className="brand-dot" />
          <div>
            <p className="brand-title">{SITE_META.title}</p>
          </div>
        </div>
      </div>

      <div className="top-nav-search">
        <input type="text" placeholder="Search lessons, homework, or resources" aria-label="Search documentation" />
      </div>

      <div className="top-nav-actions">
        <ModeToggle value={mode} onChange={onModeChange} />
        <button className="theme-toggle" type="button" onClick={onToggleTheme}>
          {themeMode === "dark" ? "Light" : "Dark"}
        </button>
      </div>
    </header>
  );
}
