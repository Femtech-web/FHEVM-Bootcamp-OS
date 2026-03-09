import { WEEK_MODULES } from "@/content/weeks/modules";
import { HOMEWORK_ASSIGNMENTS } from "@/content/homework/assignments";
import { INSTRUCTOR_NOTES } from "@/content/instructor/notes";
import { Badge } from "@/components/common/Badge";
import { Card } from "@/components/common/Card";
import { WeekTimeline } from "@/components/learning/WeekTimeline";
import { HomeworkCard } from "@/components/learning/HomeworkCard";
import { RubricTable } from "@/components/learning/RubricTable";
import type { DeliveryMode } from "@/types/curriculum";

type WeekPageProps = {
  week: number;
  mode: DeliveryMode;
};

export function WeekPage({ week, mode }: WeekPageProps) {
  const module = WEEK_MODULES.find((item) => item.week === week);
  const homework = HOMEWORK_ASSIGNMENTS.find((item) => item.week === week);
  const notes = INSTRUCTOR_NOTES.find((item) => item.week === week);

  if (!module || !homework || !notes) {
    return (
      <section className="panel">
        <p>Week content not found.</p>
      </section>
    );
  }

  return (
    <section className="panel stack">
      <Badge>
        Week {module.week}: {module.title}
      </Badge>
      <h1 className="heading-xl" style={{ marginBottom: 0 }}>
        {module.milestone}
      </h1>
      <p className="muted" style={{ marginTop: 6 }}>
        Estimated weekly commitment: {module.estimatedTime}
      </p>

      <Card>
        <h3 style={{ marginTop: 0 }}>Weekly outcomes</h3>
        <ul style={{ marginBottom: 0, paddingLeft: 20 }}>
          {module.outcomes.map((outcome) => (
            <li key={outcome} style={{ marginBottom: 6 }}>
              {outcome}
            </li>
          ))}
        </ul>
      </Card>

      <Card>
        <h3 style={{ marginTop: 0 }}>Week deliverable</h3>
        <p style={{ marginBottom: 0 }}>{module.weekDeliverable}</p>
      </Card>

      <div className="grid grid-2">
        <Card>
          <h3 style={{ marginTop: 0 }}>Lesson plan</h3>
          <WeekTimeline lessons={module.lessons} />
        </Card>

        <Card>
          <h3 style={{ marginTop: 0 }}>Reference resources</h3>
          <div className="stack">
            {module.resources.map((resource) => (
              <a key={resource.href} href={resource.href} target="_blank" rel="noreferrer" className="card" style={{ textDecoration: "none" }}>
                {resource.label}
              </a>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <h3 style={{ marginTop: 0 }}>Lesson deep dive (judge-ready detail)</h3>
        <div className="stack">
          {module.lessons.map((lesson) => (
            <div className="card" key={lesson.id}>
              <h4 style={{ marginTop: 0, marginBottom: 8 }}>
                {lesson.title} <span className="muted">({lesson.duration})</span>
              </h4>
              <p style={{ marginTop: 0 }}>{lesson.objective}</p>
              <p className="muted" style={{ marginTop: 0 }}>
                {lesson.plainLanguageSummary}
              </p>
              <p style={{ marginBottom: 6, fontWeight: 600 }}>Technical focus</p>
              <ul style={{ marginTop: 0, paddingLeft: 20 }}>
                {lesson.technicalFocus.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p style={{ marginBottom: 6, fontWeight: 600 }}>Hands-on task</p>
              <p style={{ marginTop: 0 }}>{lesson.handsOnTask}</p>
              <p style={{ marginBottom: 6, fontWeight: 600 }}>Success check</p>
              <p style={{ marginTop: 0, marginBottom: 0 }}>{lesson.successCheck}</p>
            </div>
          ))}
        </div>
      </Card>

      <HomeworkCard assignment={homework} />

      <Card>
        <h3 style={{ marginTop: 0 }}>Grading rubric</h3>
        <RubricTable rows={homework.grading} />
      </Card>

      <Card>
        <h3 style={{ marginTop: 0 }}>Instructor notes ({mode === "cohort" ? "Cohort focus" : "Self-paced focus"})</h3>
        <div className="grid grid-2">
          <div>
            <h4>Facilitation tips</h4>
            <ul style={{ paddingLeft: 20 }}>
              {notes.facilitationTips.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Common mistakes</h4>
            <ul style={{ paddingLeft: 20 }}>
              {notes.commonMistakes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </Card>
    </section>
  );
}
