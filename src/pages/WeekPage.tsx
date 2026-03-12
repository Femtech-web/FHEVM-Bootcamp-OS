import { useMemo, useState } from "react";
import { WEEK_MODULES } from "@/content/weeks/modules";
import { HOMEWORK_ASSIGNMENTS } from "@/content/homework/assignments";
import { INSTRUCTOR_NOTES } from "@/content/instructor/notes";
import { SELF_PACED_CHECKPOINTS } from "@/content/self-paced/checkpoints";
import { REPOSITORY_PACKS } from "@/content/starters/repositories";
import { Badge } from "@/components/common/Badge";
import { Card } from "@/components/common/Card";
import { CodeBlock } from "@/components/common/CodeBlock";
import { WeekTimeline } from "@/components/learning/WeekTimeline";
import { HomeworkCard } from "@/components/learning/HomeworkCard";
import { RubricTable } from "@/components/learning/RubricTable";
import type { DeliveryMode } from "@/types/curriculum";

type WeekPageProps = {
  week: number;
  mode: DeliveryMode;
};

export function WeekPage({ week, mode }: WeekPageProps) {
  const [tab, setTab] = useState<"overview" | "lessons" | "homework" | "rubric" | "resources">(
    "overview"
  );
  const module = WEEK_MODULES.find((item) => item.week === week);
  const homework = HOMEWORK_ASSIGNMENTS.find((item) => item.week === week);
  const notes = INSTRUCTOR_NOTES.find((item) => item.week === week);
  const selfPaced = SELF_PACED_CHECKPOINTS.find((item) => item.week === week);
  const repoPack = REPOSITORY_PACKS.find((item) => item.week === week);
  const progress = useMemo(() => Math.round((week / WEEK_MODULES.length) * 100), [week]);
  const hasRealVideo = useMemo(() => !module?.introVideo.embedUrl.includes("VIDEO_ID"), [module]);

  if (!module || !homework || !notes || !selfPaced) {
    return (
      <section className="panel">
        <p>Week content not found.</p>
      </section>
    );
  }

  return (
    <section className="panel stack">
      <div className="breadcrumb">
        Bootcamp <span>/</span> Curriculum <span>/</span> Week {module.week}
      </div>

      <div className="progress-wrap">
        <div className="progress-meta">
          <span>Program progress</span>
          <strong>{progress}%</strong>
        </div>
        <div className="progress-bar">
          <span style={{ width: `${progress}%` }} />
        </div>
      </div>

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
        <h3 style={{ marginTop: 0 }}>{module.introVideo.title}</h3>
        <p className="muted" style={{ marginTop: 0 }}>
          {module.introVideo.duration} overview: what this week covers, what you will build, and how grading works.
        </p>
        {hasRealVideo ? (
          <div className="video-wrap">
            <iframe
              src={module.introVideo.embedUrl}
              title={`${module.title} intro video`}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        ) : (
          <div className="video-placeholder">
            Add your YouTube embed URL in <span className="code-style">src/content/weeks/modules.ts</span> for
            this week.
          </div>
        )}
        <div className="grid grid-3">
          <div className="card">
            <p className="code-style" style={{ marginBottom: 6 }}>
              This week
            </p>
            <p style={{ margin: 0 }}>{module.introVideo.weekScope}</p>
          </div>
          <div className="card">
            <p className="code-style" style={{ marginBottom: 6 }}>
              You will build
            </p>
            <p style={{ margin: 0 }}>{module.introVideo.buildOutcome}</p>
          </div>
          <div className="card">
            <p className="code-style" style={{ marginBottom: 6 }}>
              Grading focus
            </p>
            <p style={{ margin: 0 }}>{module.introVideo.gradingFocus}</p>
          </div>
        </div>
      </Card>

      <Card>
        <h3 style={{ marginTop: 0 }}>
          {mode === "cohort" ? "Cohort execution for this week" : "Self-paced execution for this week"}
        </h3>
        {mode === "cohort" ? (
          <ul style={{ marginBottom: 0, paddingLeft: 20 }}>
            <li>Attend the weekly lesson sequence with your cohort facilitator.</li>
            <li>Submit homework by cohort deadline and collect rubric feedback.</li>
            <li>Use office hour slots to fix blockers before next week starts.</li>
          </ul>
        ) : (
          <ul style={{ marginBottom: 0, paddingLeft: 20 }}>
            <li>Complete this week at your pace but keep the tab order strict.</li>
            <li>Use pass criteria as your acceptance gate before advancing.</li>
            <li>Log unresolved issues and compare with solution repo after attempt.</li>
          </ul>
        )}
      </Card>

      <Card>
        <h3 style={{ marginTop: 0 }}>Checklist</h3>
        {mode === "cohort" ? (
          <div className="grid grid-2">
            <div>
              <h4>Live delivery checklist</h4>
              <ul style={{ paddingLeft: 20 }}>
                {notes.liveSessionPlan.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Submission and review checklist</h4>
              <ul style={{ paddingLeft: 20, marginBottom: 0 }}>
                {[
                  "Confirm the learner completed the starter before looking at the solution",
                  ...notes.reviewCheckpoints,
                  ...notes.gradingTurnaround
                ].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <div className="grid grid-2">
            <div>
              <h4>Independent completion checklist</h4>
              <ul style={{ paddingLeft: 20 }}>
                {[...selfPaced.soloRhythm, ...selfPaced.minimumCompletion].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Recovery path if blocked</h4>
              <ul style={{ paddingLeft: 20, marginBottom: 0 }}>
                {selfPaced.recoveryPlan.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </Card>

      <div className="lesson-tabs" role="tablist" aria-label="Week section tabs">
        {[
          ["overview", "Overview"],
          ["lessons", "Lessons"],
          ["homework", "Homework"],
          ["rubric", "Rubric"],
          ["resources", "Resources"]
        ].map(([id, label]) => (
          <button
            key={id}
            type="button"
            className={tab === id ? "active" : ""}
            onClick={() =>
              setTab(id as "overview" | "lessons" | "homework" | "rubric" | "resources")
            }
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "overview" && (
        <>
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
        </>
      )}

      {tab === "lessons" && (
        <>
          <div className="grid grid-2">
            <Card>
              <h3 style={{ marginTop: 0 }}>Lesson plan</h3>
              <WeekTimeline lessons={module.lessons} />
            </Card>

            <Card>
              <h3 style={{ marginTop: 0 }}>Reference resources</h3>
              <div className="stack">
                {module.resources.map((resource) => (
                  <a
                    key={resource.href}
                    href={resource.href}
                    target="_blank"
                    rel="noreferrer"
                    className="card"
                    style={{ textDecoration: "none" }}
                  >
                    {resource.label}
                  </a>
                ))}
              </div>
            </Card>
          </div>

          <Card>
            <h3 style={{ marginTop: 0 }}>Lesson deep dive</h3>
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
        </>
      )}

      {tab === "homework" && <HomeworkCard assignment={homework} />}

      {tab === "rubric" && (
        <>
          <Card>
            <h3 style={{ marginTop: 0 }}>Grading rubric</h3>
            <RubricTable rows={homework.grading} />
          </Card>

          <Card>
            <h3 style={{ marginTop: 0 }}>
              Instructor notes ({mode === "cohort" ? "Cohort focus" : "Self-paced focus"})
            </h3>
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
        </>
      )}

      {tab === "resources" && (
        <>
          {repoPack && (
            <Card>
              <h3 style={{ marginTop: 0 }}>Week {week} code packs</h3>
              <ul style={{ marginBottom: 0, paddingLeft: 20 }}>
                <li style={{ marginBottom: 8 }}>
                  <strong>Starter project:</strong>{" "}
                  <a href={`https://${repoPack.starterRepo}`} target="_blank" rel="noreferrer">
                    {repoPack.starterRepo}
                  </a>
                </li>
                <li style={{ marginBottom: 8 }}>
                  <strong>Solution project:</strong>{" "}
                  <a href={`https://${repoPack.solutionRepo}`} target="_blank" rel="noreferrer">
                    {repoPack.solutionRepo}
                  </a>
                </li>
              </ul>
              <p className="muted" style={{ marginBottom: 0 }}>
                Start with the starter project. Review solution only after your own attempt.
              </p>
            </Card>
          )}

          <Card>
            <h3 style={{ marginTop: 0 }}>Week resources</h3>
            <ul style={{ marginBottom: 0, paddingLeft: 20 }}>
              {module.resources.map((resource) => (
                <li key={resource.href} style={{ marginBottom: 8 }}>
                  <a href={resource.href} target="_blank" rel="noreferrer">
                    {resource.label}
                  </a>
                </li>
              ))}
            </ul>
          </Card>

          {module.runGuide && (
            <Card>
              <h3 style={{ marginTop: 0 }}>Run This Week</h3>

              <h4>Prerequisites</h4>
              <ul style={{ paddingLeft: 20 }}>
                {module.runGuide.prerequisites.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <h4>Terminal workflow</h4>
              <div className="stack">
                {module.runGuide.terminalSteps.map((step) => (
                  <div key={step.title} className="card">
                    <p className="code-style" style={{ marginTop: 0, marginBottom: 10 }}>
                      {step.title}
                    </p>
                    <CodeBlock code={step.code} />
                  </div>
                ))}
              </div>

              {module.runGuide.browserSteps && module.runGuide.browserSteps.length > 0 && (
                <>
                  <h4>Browser steps</h4>
                  <ul style={{ paddingLeft: 20 }}>
                    {module.runGuide.browserSteps.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </>
              )}

              {module.runGuide.verification && module.runGuide.verification.length > 0 && (
                <>
                  <h4>Verification checklist</h4>
                  <ul style={{ paddingLeft: 20 }}>
                    {module.runGuide.verification.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </>
              )}

              {module.runGuide.troubleshooting && module.runGuide.troubleshooting.length > 0 && (
                <>
                  <h4>Troubleshooting notes</h4>
                  <ul style={{ paddingLeft: 20, marginBottom: 0 }}>
                    {module.runGuide.troubleshooting.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </>
              )}
            </Card>
          )}
        </>
      )}
    </section>
  );
}
