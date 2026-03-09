import { INSTRUCTOR_NOTES } from "@/content/instructor/notes";
import { Card } from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";

export function InstructorPage() {
  return (
    <section className="panel stack">
      <Badge>Instructor Guide</Badge>
      <h1 className="heading-xl">Cohort Delivery Playbook</h1>
      <p className="muted">
        Use this guide to run the bootcamp as a live cohort with clear pacing, office hours, and weekly grading consistency.
      </p>

      {INSTRUCTOR_NOTES.map((note) => (
        <Card key={note.week}>
          <h3 style={{ marginTop: 0 }}>Week {note.week} Teaching Notes</h3>
          <div className="grid grid-2">
            <div>
              <h4>Facilitation tips</h4>
              <ul style={{ paddingLeft: 20 }}>
                {note.facilitationTips.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Common mistakes</h4>
              <ul style={{ paddingLeft: 20 }}>
                {note.commonMistakes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <h4>Office hour plan</h4>
          <ul style={{ paddingLeft: 20, marginBottom: 0 }}>
            {note.officeHourPlan.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Card>
      ))}
    </section>
  );
}
