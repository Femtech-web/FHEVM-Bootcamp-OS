import { useState } from "react";
import { SITE_META } from "@/config/site";
import type { DeliveryMode } from "@/types/curriculum";
import { ModeToggle } from "@/components/learning/ModeToggle";

type TopNavProps = {
  themeMode: "light" | "dark";
  onToggleTheme: () => void;
  mode: DeliveryMode;
  onModeChange: (mode: DeliveryMode) => void;
  onSearch: (query: string) => boolean;
  onToggleSidebar: () => void;
};

export function TopNav({
  themeMode,
  onToggleTheme,
  mode,
  onModeChange,
  onSearch,
  onToggleSidebar
}: TopNavProps) {
  const [query, setQuery] = useState("");
  const [searchMiss, setSearchMiss] = useState(false);

  return (
    <header className="top-nav">
      <div className="top-nav-left">
        <div className="brand-block">
          <div className="brand-dot" />
          <div>
            <p className="brand-title">{SITE_META.title}</p>
          </div>
          <button
            className="mobile-nav-toggle"
            type="button"
            onClick={onToggleSidebar}
            aria-label="Open navigation menu"
          >
            ☰
          </button>
        </div>
      </div>

      <div className="top-nav-search">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (!query.trim()) return;
            const matched = onSearch(query);
            setSearchMiss(!matched);
          }}
        >
          <input
            type="text"
            placeholder="Search lessons, homework, or resources"
            aria-label="Search documentation"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              if (searchMiss) setSearchMiss(false);
            }}
          />
        </form>
        {searchMiss ? <div className="top-nav-search-hint">No match found. Try week number or page name.</div> : null}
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
