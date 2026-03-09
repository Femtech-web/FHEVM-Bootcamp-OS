import { WEEK_MODULES } from "@/content/weeks/modules";
import { Badge } from "@/components/common/Badge";
import { APP_VIEWS, type AppView } from "@/types/navigation";

type SidebarProps = {
  activeView: AppView;
  onSelectView: (view: AppView) => void;
  activeWeek: number;
  onSelectWeek: (week: number) => void;
};

export function Sidebar({ activeView, onSelectView, activeWeek, onSelectWeek }: SidebarProps) {
  return (
    <aside className="sidebar stack">
      <Badge>Bootcamp Structure</Badge>
      <h2 className="heading-md">4-Week Journey</h2>
      <p className="muted">Simple-first curriculum that scales from fundamentals to production deployments.</p>

      <div className="stack">
        {APP_VIEWS.map((view) => (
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

      <div className="stack">
        {WEEK_MODULES.map((module) => (
          <button
            key={module.week}
            className={`week-link ${module.week === activeWeek ? "active" : ""}`}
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

      <div className="card">
        <p style={{ marginTop: 0, fontWeight: 600 }}>Submission Standard</p>
        <p className="muted" style={{ marginBottom: 0 }}>
          Every week includes assignment specs, grading rubric, instructor notes, and resources for both cohort and self-paced delivery.
        </p>
      </div>
    </aside>
  );
}
