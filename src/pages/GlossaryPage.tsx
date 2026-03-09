import { GLOSSARY_TERMS } from "@/content/glossary/terms";
import { Card } from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";

export function GlossaryPage() {
  return (
    <section className="panel stack">
      <Badge>Beginner-Friendly Terms</Badge>
      <h1 className="heading-xl">Glossary</h1>
      <p className="muted">
        This glossary keeps the language simple. If a term appears in a lesson, learners can find it here with a plain definition.
      </p>

      <div className="grid">
        {GLOSSARY_TERMS.map((entry) => (
          <Card key={entry.term}>
            <h3 style={{ marginTop: 0 }}>{entry.term}</h3>
            <p style={{ marginBottom: 8 }}>{entry.simpleDefinition}</p>
            <p className="muted" style={{ marginBottom: 0 }}>
              Why it matters: {entry.whyItMatters}
            </p>
          </Card>
        ))}
      </div>
    </section>
  );
}
