import { SELF_PACED_CHECKPOINTS } from "@/content/self-paced/checkpoints";
import { Card } from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";

export function SelfPacedPage() {
  return (
    <section className="panel stack">
      <Badge>Self-Paced Path</Badge>
      <h1 className="heading-xl">Independent Learning Track</h1>
      <p className="muted">
        Follow this if you are learning alone. Each week has concrete checkpoints and pass criteria so you can self-evaluate reliably.
      </p>

      {SELF_PACED_CHECKPOINTS.map((block) => (
        <Card key={block.week}>
          <h3 style={{ marginTop: 0 }}>Week {block.week}</h3>
          <p className="code-style">Target hours: {block.targetHours}</p>
          <div className="grid grid-2">
            <div>
              <h4>Checkpoint sequence</h4>
              <ol style={{ paddingLeft: 20 }}>
                {block.checkpoints.map((item) => (
                  <li key={item} style={{ marginBottom: 6 }}>
                    {item}
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h4>Pass criteria</h4>
              <ul style={{ paddingLeft: 20 }}>
                {block.passCriteria.map((item) => (
                  <li key={item} style={{ marginBottom: 6 }}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid grid-2">
            <div>
              <h4>Recommended solo rhythm</h4>
              <ul style={{ paddingLeft: 20 }}>
                {block.soloRhythm.map((item) => (
                  <li key={item} style={{ marginBottom: 6 }}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Recovery plan if blocked</h4>
              <ul style={{ paddingLeft: 20 }}>
                {block.recoveryPlan.map((item) => (
                  <li key={item} style={{ marginBottom: 6 }}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <h4>Minimum completion bar</h4>
          <ul style={{ paddingLeft: 20, marginBottom: 0 }}>
            {block.minimumCompletion.map((item) => (
              <li key={item} style={{ marginBottom: 6 }}>
                {item}
              </li>
            ))}
          </ul>
        </Card>
      ))}
    </section>
  );
}
