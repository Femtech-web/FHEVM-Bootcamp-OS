import { useEffect, useMemo, useState } from "react";
import { Analytics } from "@vercel/analytics/react";
import { Sidebar } from "@/components/layout/Sidebar";
import { TopNav } from "@/components/layout/TopNav";
import { HomePage } from "@/pages/HomePage";
import { WeekPage } from "@/pages/WeekPage";
import { GettingStartedPage } from "@/pages/GettingStartedPage";
import { SetupPage } from "@/pages/SetupPage";
import { AssignmentsPage } from "@/pages/AssignmentsPage";
import { ResourcesPage } from "@/pages/ResourcesPage";
import { InstructorPage } from "@/pages/InstructorPage";
import { SolutionsPage } from "@/pages/SolutionsPage";
import { GlossaryPage } from "@/pages/GlossaryPage";
import { WEEK_MODULES } from "@/content/weeks/modules";
import { HOMEWORK_ASSIGNMENTS } from "@/content/homework/assignments";
import type { DeliveryMode } from "@/types/curriculum";
import type { AppView } from "@/types/navigation";

export default function App() {
  const [activeWeek, setActiveWeek] = useState(1);
  const [mode, setMode] = useState<DeliveryMode>("self-paced");
  const [activeView, setActiveView] = useState<AppView>("overview");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [themeMode, setThemeMode] = useState<"light" | "dark">(() => {
    const saved = localStorage.getItem("bootcamp-theme");
    if (saved === "light" || saved === "dark") return saved;
    return (document.documentElement.getAttribute("data-mode") as "light" | "dark") || "dark";
  });

  const pageTitle = useMemo(() => `${activeView} view`, [activeView]);
  useEffect(() => {
    document.documentElement.setAttribute("data-mode", themeMode);
    localStorage.setItem("bootcamp-theme", themeMode);
  }, [themeMode]);

  const handleSearch = (rawQuery: string): boolean => {
    const query = rawQuery.trim().toLowerCase();
    if (!query) return false;

    const weekMatch = query.match(/week\s*([1-4])/i) || query.match(/^([1-4])$/);
    if (weekMatch) {
      const week = Number(weekMatch[1]);
      setActiveWeek(week);
      setActiveView("curriculum");
      return true;
    }

    const directViewMap: Array<{ keywords: string[]; view: AppView }> = [
      { keywords: ["overview", "home"], view: "overview" },
      { keywords: ["getting started", "start"], view: "getting-started" },
      { keywords: ["setup", "install"], view: "setup" },
      { keywords: ["curriculum", "lesson", "week"], view: "curriculum" },
      { keywords: ["assignment", "homework", "rubric", "grading"], view: "assignments" },
      { keywords: ["resource", "reference", "docs"], view: "resources" },
      { keywords: ["instructor", "cohort", "teaching"], view: "instructor-guide" },
      { keywords: ["solution"], view: "solutions" },
      { keywords: ["glossary", "terms"], view: "glossary" }
    ];

    for (const entry of directViewMap) {
      if (entry.keywords.some((keyword) => query.includes(keyword))) {
        setActiveView(entry.view);
        if (entry.view === "curriculum") setActiveWeek(1);
        return true;
      }
    }

    const weekByModule = WEEK_MODULES.find(
      (module) =>
        module.title.toLowerCase().includes(query) ||
        module.milestone.toLowerCase().includes(query) ||
        module.lessons.some(
          (lesson) =>
            lesson.title.toLowerCase().includes(query) ||
            lesson.technicalFocus.some((focus) => focus.toLowerCase().includes(query))
        )
    );
    if (weekByModule) {
      setActiveWeek(weekByModule.week);
      setActiveView("curriculum");
      return true;
    }

    const weekByHomework = HOMEWORK_ASSIGNMENTS.find(
      (item) =>
        item.title.toLowerCase().includes(query) ||
        item.summary.toLowerCase().includes(query) ||
        item.grading.some((row) => row.criterion.toLowerCase().includes(query))
    );
    if (weekByHomework) {
      setActiveWeek(weekByHomework.week);
      setActiveView("assignments");
      return true;
    }

    return false;
  };

  const renderMainContent = () => {
    if (activeView === "overview") return <HomePage mode={mode} />;
    if (activeView === "getting-started") return <GettingStartedPage mode={mode} />;
    if (activeView === "setup") return <SetupPage />;
    if (activeView === "assignments") return <AssignmentsPage />;
    if (activeView === "resources") return <ResourcesPage />;
    if (activeView === "instructor-guide") return <InstructorPage />;
    if (activeView === "solutions") return <SolutionsPage />;
    if (activeView === "glossary") return <GlossaryPage />;

    return <WeekPage week={activeWeek} mode={mode} />;
  };

  return (
    <main className="docs-layout">
      <TopNav
        themeMode={themeMode}
        onToggleTheme={() => setThemeMode((prev) => (prev === "dark" ? "light" : "dark"))}
        mode={mode}
        onModeChange={setMode}
        onSearch={handleSearch}
        onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)}
      />
      <section className="docs-body">
        <div className={`sidebar-shell ${isSidebarOpen ? "open" : ""}`}>
          <button
            type="button"
            className="sidebar-backdrop"
            aria-label="Close navigation menu"
            onClick={() => setIsSidebarOpen(false)}
          />
          <Sidebar
            activeView={activeView}
            onSelectView={(view) => {
              setActiveView(view);
              setIsSidebarOpen(false);
            }}
            activeWeek={activeWeek}
            onSelectWeek={(week) => {
              setActiveWeek(week);
              setIsSidebarOpen(false);
            }}
          />
        </div>

        <section className="stack docs-content" aria-label={pageTitle}>
          {renderMainContent()}
        </section>
      </section>
      <Analytics />
    </main>
  );
}
