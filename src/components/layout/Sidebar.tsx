import { WEEK_MODULES } from "@/content/weeks/modules";
import { PRIMARY_VIEWS, SUPPORT_VIEWS, type AppView } from "@/types/navigation";

type SidebarProps = {
  activeView: AppView;
  onSelectView: (view: AppView) => void;
  activeWeek: number;
  onSelectWeek: (week: number) => void;
};

export function Sidebar({ activeView, onSelectView, activeWeek, onSelectWeek }: SidebarProps) {
  return (
    <aside className="sidebar stack">
      <div className="nav-group-label">Bootcamp</div>
      <div className="stack">
        {PRIMARY_VIEWS.map((view) => (
          <button
            key={view.id}
            className={`week-link ${activeView === view.id ? "active" : ""}`}
            onClick={() => onSelectView(view.id)}
            type="button"
          >
            <strong>{view.label}</strong>
          </button>
        ))}
      </div>

      <div className="nav-group-label">Curriculum</div>
      <button
        className={`week-link ${activeView === "curriculum" ? "active" : ""}`}
        onClick={() => onSelectView("curriculum")}
        type="button"
      >
        <strong>Week-by-Week Program</strong>
      </button>

      <div className="stack">
        {WEEK_MODULES.map((module) => (
          <button
            key={module.week}
            className={`week-link ${activeView === "curriculum" && module.week === activeWeek ? "active" : ""}`}
            onClick={() => {
              onSelectView("curriculum");
              onSelectWeek(module.week);
            }}
            type="button"
          >
            <strong>Week {module.week}</strong>
            <div className="muted" style={{ fontSize: "0.9rem" }}>
              {module.title}
            </div>
          </button>
        ))}
      </div>

      <div className="nav-group-label">Support</div>
      <div className="stack">
        {SUPPORT_VIEWS.map((view) => (
          <button
            key={view.id}
            className={`week-link ${activeView === view.id ? "active" : ""}`}
            onClick={() => onSelectView(view.id)}
            type="button"
          >
            <strong>{view.label}</strong>
          </button>
        ))}
      </div>
    </aside>
  );
}
