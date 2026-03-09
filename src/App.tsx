import { useMemo, useState } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { ModeToggle } from "@/components/learning/ModeToggle";
import { HomePage } from "@/pages/HomePage";
import { WeekPage } from "@/pages/WeekPage";
import type { DeliveryMode } from "@/types/curriculum";

export default function App() {
  const [activeWeek, setActiveWeek] = useState(1);
  const [mode, setMode] = useState<DeliveryMode>("cohort");

  const pageTitle = useMemo(() => `Week ${activeWeek} Curriculum`, [activeWeek]);

  return (
    <main className="app-shell">
      <Sidebar activeWeek={activeWeek} onSelectWeek={setActiveWeek} />

      <section className="stack" aria-label={pageTitle}>
        <div className="panel" style={{ padding: 16 }}>
          <ModeToggle value={mode} onChange={setMode} />
        </div>
        <HomePage mode={mode} />
        <WeekPage week={activeWeek} mode={mode} />
      </section>
    </main>
  );
}
