import { SITE_META, LEARNING_MODES } from "@/config/site";
import type { DeliveryMode } from "@/types/curriculum";
import { Badge } from "@/components/common/Badge";
import { Card } from "@/components/common/Card";
import { WEEK_MODULES } from "@/content/weeks/modules";

type HomePageProps = {
  mode: DeliveryMode;
};

export function HomePage({ mode }: HomePageProps) {
  const modeData = LEARNING_MODES.find((item) => item.id === mode);

  return (
    <section className="panel stack">
      <Badge>Production-Ready Curriculum</Badge>
      <h1 className="heading-xl">{SITE_META.title}</h1>
      <p className="muted" style={{ marginTop: -6 }}>
        {SITE_META.description}
      </p>

      <Card>
        <h3 style={{ marginTop: 0 }}>5-minute demo walkthrough</h3>
        <p className="muted" style={{ marginTop: 0 }}>
          Watch the full curriculum walkthrough, sample lesson flow, and homework design overview.
        </p>
        <div
          style={{
            position: "relative",
            width: "100%",
            paddingTop: "56.25%",
            borderRadius: 18,
            overflow: "hidden",
            border: "1px solid var(--border)",
            background: "var(--surface-elevated)",
          }}
        >
          <iframe
            src="https://www.youtube.com/embed/rW3C-GYQA4g?si=-p5ehgYI95siiL9b"
            title="FHEVM Bootcamp OS Demo"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              border: 0,
            }}
          />
        </div>
      </Card>

      <Card>
        <h3 style={{ marginTop: 0 }}>Who this is for</h3>
        <ul style={{ marginBottom: 0, paddingLeft: 20 }}>
          {SITE_META.audience.map((audience) => (
            <li key={audience} style={{ marginBottom: 6 }}>
              {audience}
            </li>
          ))}
        </ul>
      </Card>

      <Card>
        <h3 style={{ marginTop: 0 }}>Bootcamp structure at a glance</h3>
        <div className="grid grid-2">
          {WEEK_MODULES.map((week) => (
            <div className="card" key={week.week}>
              <p className="code-style" style={{ marginTop: 0, marginBottom: 6 }}>
                Week {week.week}
              </p>
              <p style={{ fontWeight: 700, marginTop: 0, marginBottom: 6 }}>{week.title}</p>
              <p className="muted" style={{ margin: 0 }}>{week.milestone}</p>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid grid-2">
        <Card>
          <h3 style={{ marginTop: 0 }}>Current mode</h3>
          <p style={{ fontWeight: 600 }}>{modeData?.title}</p>
          <p className="muted" style={{ marginBottom: 0 }}>
            {modeData?.summary}
          </p>
        </Card>

        <Card>
          <h3 style={{ marginTop: 0 }}>Learning design principles</h3>
          <ul style={{ marginBottom: 0, paddingLeft: 20 }}>
            <li>Simple language first, then technical depth.</li>
            <li>Each week ends with graded implementation homework.</li>
            <li>Instructor and self-paced tracks share the same quality bar.</li>
          </ul>
        </Card>
      </div>

      <Card>
        <h3 style={{ marginTop: 0 }}>How to start in 3 steps</h3>
        <ol style={{ marginBottom: 0, paddingLeft: 20 }}>
          <li>Open <strong>Getting Started</strong> and complete setup prerequisites.</li>
          <li>Go to <strong>Curriculum</strong> and begin with Week 1 lessons.</li>
          <li>Submit weekly homework using the <strong>Assignments</strong> rubric.</li>
        </ol>
      </Card>
    </section>
  );
}
