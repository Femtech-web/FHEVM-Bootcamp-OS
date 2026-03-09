import { SITE_META, LEARNING_MODES } from "@/config/site";
import type { DeliveryMode } from "@/types/curriculum";
import { Badge } from "@/components/common/Badge";
import { Card } from "@/components/common/Card";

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
        <h3 style={{ marginTop: 0 }}>Who this is for</h3>
        <ul style={{ marginBottom: 0, paddingLeft: 20 }}>
          {SITE_META.audience.map((audience) => (
            <li key={audience} style={{ marginBottom: 6 }}>
              {audience}
            </li>
          ))}
        </ul>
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
    </section>
  );
}
