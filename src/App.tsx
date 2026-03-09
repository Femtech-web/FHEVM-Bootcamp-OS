import { useEffect, useMemo, useState } from "react";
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
import type { DeliveryMode } from "@/types/curriculum";
import type { AppView } from "@/types/navigation";

export default function App() {
  const [activeWeek, setActiveWeek] = useState(1);
  const [mode, setMode] = useState<DeliveryMode>("cohort");
  const [activeView, setActiveView] = useState<AppView>("overview");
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
      />
      <section className="docs-body">
        <Sidebar
          activeView={activeView}
          onSelectView={setActiveView}
          activeWeek={activeWeek}
          onSelectWeek={setActiveWeek}
        />

        <section className="stack docs-content" aria-label={pageTitle}>
          {renderMainContent()}
        </section>
      </section>
    </main>
  );
}
