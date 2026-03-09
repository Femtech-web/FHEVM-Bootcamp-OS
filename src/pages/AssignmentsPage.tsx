import { HOMEWORK_ASSIGNMENTS } from "@/content/homework/assignments";
import { HomeworkCard } from "@/components/learning/HomeworkCard";
import { RubricTable } from "@/components/learning/RubricTable";
import { Badge } from "@/components/common/Badge";
import { Card } from "@/components/common/Card";

export function AssignmentsPage() {
  return (
    <section className="panel stack">
      <Badge>Homework</Badge>
      <h1 className="heading-xl">Assignments and Grading</h1>
      <p className="muted">
        Every week has a practical build task with explicit grading criteria. Learners know exactly what "done" looks like.
      </p>

      {HOMEWORK_ASSIGNMENTS.map((assignment) => (
        <div className="stack" key={assignment.id}>
          <HomeworkCard assignment={assignment} />
          <Card>
            <h3 style={{ marginTop: 0 }}>Week {assignment.week} Rubric</h3>
            <RubricTable rows={assignment.grading} />
          </Card>
        </div>
      ))}
    </section>
  );
}
