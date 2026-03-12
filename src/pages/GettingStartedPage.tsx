import { Card } from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";
import type { DeliveryMode } from "@/types/curriculum";

type GettingStartedPageProps = {
  mode: DeliveryMode;
};

export function GettingStartedPage({ mode }: GettingStartedPageProps) {
  return (
    <section className="panel stack">
      <Badge>Start Here</Badge>
      <h1 className="heading-xl">Getting Started</h1>
      <p className="muted">
        This bootcamp assumes Solidity and Hardhat basics. No prior FHE or cryptography background is required.
      </p>

      <Card>
        <h3 style={{ marginTop: 0 }}>Prerequisites</h3>
        <ul style={{ marginBottom: 0, paddingLeft: 20 }}>
          <li>Basic Ethereum and smart contract understanding</li>
          <li>Comfort with Solidity syntax</li>
          <li>Working knowledge of Hardhat workflow</li>
        </ul>
      </Card>

      <Card>
        <h3 style={{ marginTop: 0 }}>Recommended first session (90 minutes)</h3>
        <ol style={{ marginBottom: 0, paddingLeft: 20 }}>
          <li>Read the Overview page and Week 1 milestone</li>
          <li>Open the Setup page and complete environment/validation commands</li>
          <li>Clone Week 1 starter repository and run baseline tests</li>
          <li>Read Week 1 homework rubric before coding</li>
        </ol>
      </Card>

      <Card>
        <h3 style={{ marginTop: 0 }}>How to use this bootcamp (end-to-end)</h3>
        <ol style={{ marginBottom: 0, paddingLeft: 20 }}>
          <li>Open <strong>Overview</strong> and understand the 4-week outcomes.</li>
          <li>Finish this <strong>Getting Started</strong> page and validate your setup.</li>
          <li>Open <strong>Curriculum</strong> and complete Week 1 to Week 4 in order.</li>
          <li>
            For each week, use tabs in this sequence:
            <span className="code-style"> Overview → Lessons → Homework → Rubric → Resources</span>.
          </li>
          <li>Use <strong>Assignments</strong> page to view all weekly grading criteria together.</li>
          <li>Use <strong>Solutions</strong> only after attempting starter tasks yourself.</li>
          <li>If you run classes, use <strong>Instructor Guide</strong>; if learning alone, use checkpoints.</li>
          <li>Use <strong>Glossary</strong> whenever a term is unclear.</li>
        </ol>
      </Card>

      <Card>
        <h3 style={{ marginTop: 0 }}>How starter and solution repos work</h3>
        <p className="muted" style={{ marginTop: 0 }}>
          You are not expected to start from an empty repository every week. Each starter repo is a runnable guided
          scaffold, and each solution repo is the completed reference implementation.
        </p>
        <ul style={{ marginBottom: 0, paddingLeft: 20 }}>
          <li>Use <strong>starter</strong> repos as your main learner workspace.</li>
          <li>Starter repos include project structure, dependencies, and enough baseline code to reduce setup friction.</li>
          <li>Your job is to complete, extend, or validate the required behavior for that week.</li>
          <li>Use <strong>solution</strong> repos only after your own attempt, to compare architecture and behavior.</li>
          <li>The goal is to spend time learning FHEVM concepts and product flows, not rebuilding boilerplate every week.</li>
        </ul>
      </Card>

      <Card>
        <h3 style={{ marginTop: 0 }}>Learning mode guidance</h3>
        <p className="muted" style={{ marginTop: 0 }}>
          Current mode: <strong>{mode === "cohort" ? "Cohort" : "Self-paced"}</strong>
        </p>
        <div className="grid grid-2">
          <div>
            <h4>Cohort mode</h4>
            <ul style={{ paddingLeft: 20 }}>
              <li>Follow a fixed weekly schedule and live delivery</li>
              <li>Submit homework by cohort deadlines for instructor grading</li>
              <li>Use office hours and peer reviews to resolve blockers quickly</li>
            </ul>
          </div>
          <div>
            <h4>Self-paced mode</h4>
            <ul style={{ paddingLeft: 20 }}>
              <li>Set your own weekly cadence and use checkpoint gates</li>
              <li>Track progress using pass criteria before moving to next week</li>
              <li>Use solutions as validation, not as first implementation source</li>
            </ul>
          </div>
        </div>
      </Card>

      <Card>
        <h3 style={{ marginTop: 0 }}>Before moving to Week 1</h3>
        <ul style={{ marginBottom: 0, paddingLeft: 20 }}>
          <li>Environment setup is complete and repeatable.</li>
          <li>You can run compile and tests successfully.</li>
          <li>You understand what will stay private in your first project.</li>
        </ul>
      </Card>
    </section>
  );
}
