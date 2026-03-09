import type { HomeworkAssignment } from "@/types/curriculum";

type HomeworkCardProps = {
  assignment: HomeworkAssignment;
};

export function HomeworkCard({ assignment }: HomeworkCardProps) {
  return (
    <section className="card stack">
      <div>
        <p className="badge" style={{ margin: 0 }}>
          Homework Week {assignment.week}
        </p>
        <h3 style={{ marginBottom: 8 }}>{assignment.title}</h3>
        <p className="muted" style={{ margin: 0 }}>
          {assignment.summary}
        </p>
      </div>

      <div>
        <h4 style={{ marginBottom: 8 }}>Deliverables</h4>
        <ul style={{ margin: 0, paddingLeft: 20 }}>
          {assignment.deliverables.map((item) => (
            <li key={item} style={{ marginBottom: 6 }}>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
