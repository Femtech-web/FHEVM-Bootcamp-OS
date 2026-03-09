import { REPOSITORY_PACKS } from "@/content/starters/repositories";
import { Card } from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";

export function StartersPage() {
  return (
    <section className="panel stack">
      <Badge>Templates and Repos</Badge>
      <h1 className="heading-xl">Starter + Solution Packs</h1>
      <p className="muted">
        Every week includes a starter repository for learners and a separate solution repository for instructors and self-check.
      </p>

      {REPOSITORY_PACKS.map((pack) => (
        <Card key={pack.week}>
          <h3 style={{ marginTop: 0 }}>Week {pack.week} Repository Pack</h3>
          <p style={{ marginBottom: 6 }}>
            <strong>Starter:</strong> <span className="code-style">{pack.starterRepo}</span>
          </p>
          <p style={{ marginTop: 0 }}>
            <strong>Solution:</strong> <span className="code-style">{pack.solutionRepo}</span>
          </p>
          <h4>Includes</h4>
          <ul style={{ paddingLeft: 20, marginBottom: 0 }}>
            {pack.includes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Card>
      ))}
    </section>
  );
}
