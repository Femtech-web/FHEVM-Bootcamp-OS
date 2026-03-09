import type { Lesson } from "@/types/curriculum";

type WeekTimelineProps = {
  lessons: Lesson[];
};

export function WeekTimeline({ lessons }: WeekTimelineProps) {
  return (
    <div className="stack">
      {lessons.map((lesson) => (
        <div className="timeline-item" key={lesson.id}>
          <p style={{ margin: 0, fontWeight: 700 }}>
            <span className="dot" />
            {lesson.title}
          </p>
          <p className="muted" style={{ margin: "6px 0" }}>
            {lesson.plainLanguageSummary}
          </p>
          <p className="code-style" style={{ margin: 0 }}>
            Estimated: {lesson.duration}
          </p>
        </div>
      ))}
    </div>
  );
}
