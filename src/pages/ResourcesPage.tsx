import { WEEK_MODULES } from "@/content/weeks/modules";
import { Badge } from "@/components/common/Badge";
import { Card } from "@/components/common/Card";

export function ResourcesPage() {
  return (
    <section className="panel stack">
      <Badge>Learning Resources</Badge>
      <h1 className="heading-xl">Official References</h1>
      <p className="muted">
        Curated primary resources from Zama documentation mapped directly to each week objective.
      </p>

      {WEEK_MODULES.map((week) => (
        <Card key={week.week}>
          <h3 style={{ marginTop: 0 }}>Week {week.week}: {week.title}</h3>
          <ul style={{ marginBottom: 0, paddingLeft: 20 }}>
            {week.resources.map((resource) => (
              <li key={resource.href} style={{ marginBottom: 6 }}>
                <a href={resource.href} target="_blank" rel="noreferrer">
                  {resource.label}
                </a>
              </li>
            ))}
          </ul>
        </Card>
      ))}
    </section>
  );
}
