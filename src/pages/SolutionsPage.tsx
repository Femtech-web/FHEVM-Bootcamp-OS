import { REPOSITORY_PACKS } from "@/content/starters/repositories";
import { Badge } from "@/components/common/Badge";
import { Card } from "@/components/common/Card";

export function SolutionsPage() {
  return (
    <section className="panel stack">
      <Badge>Solutions</Badge>
      <h1 className="heading-xl">Starter and Solution Repositories</h1>
      <p className="muted">
        Use starter repositories for assignments. Use solution repositories for grading calibration and self-review after attempting tasks.
      </p>

      {REPOSITORY_PACKS.map((pack) => (
        <Card key={pack.week}>
          <h3 style={{ marginTop: 0 }}>Week {pack.week}</h3>
          <p style={{ marginBottom: 6 }}>
            <strong>Starter:</strong> <span className="code-style">{pack.starterRepo}</span>
          </p>
          <p style={{ marginTop: 0, marginBottom: 10 }}>
            <strong>Solution:</strong> <span className="code-style">{pack.solutionRepo}</span>
          </p>
          <p className="muted" style={{ marginBottom: 6 }}>Included assets</p>
          <ul style={{ marginBottom: 0, paddingLeft: 20 }}>
            {pack.includes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Card>
      ))}
    </section>
  );
}
