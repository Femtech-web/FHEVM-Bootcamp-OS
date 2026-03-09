import { Badge } from "@/components/common/Badge";
import { Card } from "@/components/common/Card";
import { CodeBlock } from "@/components/common/CodeBlock";

export function SetupPage() {
  return (
    <section className="panel stack">
      <Badge>Environment Setup</Badge>
      <h1 className="heading-xl">Setup</h1>
      <p className="muted">
        Complete this page before starting Week 1. It ensures every learner can run contracts, tests, and weekly starter projects reliably.
      </p>

      <Card>
        <h3 style={{ marginTop: 0 }}>Prerequisites</h3>
        <ul style={{ marginBottom: 0, paddingLeft: 20 }}>
          <li>Node.js 20+ and npm 10+</li>
          <li>Git installed and configured</li>
          <li>Basic Hardhat and Solidity familiarity</li>
        </ul>
      </Card>

      <Card>
        <h3 style={{ marginTop: 0 }}>Clone repositories</h3>
        <CodeBlock
          code={`git clone https://github.com/Femtech-web/FHEVM-Bootcamp-Code.git
cd FHEVM-Bootcamp-Code`}
        />
      </Card>

      <Card>
        <h3 style={{ marginTop: 0 }}>Validate week project workflow</h3>
        <CodeBlock
          code={`cd starter/week-1
npm install
npm run compile
npm test`}
        />
      </Card>

      <Card>
        <h3 style={{ marginTop: 0 }}>Expected outcomes</h3>
        <ul style={{ marginBottom: 0, paddingLeft: 20 }}>
          <li>Bootcamp code repository is cloned successfully.</li>
          <li>Starter and solution folders for Week 1 are easy to locate.</li>
          <li>Week 1 starter compiles and test suite runs.</li>
        </ul>
      </Card>
    </section>
  );
}
