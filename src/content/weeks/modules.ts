import type { WeekModule } from "@/types/curriculum";

export const WEEK_MODULES: WeekModule[] = [
  {
    week: 1,
    title: "FHEVM Foundations",
    milestone: "Deploy your first encrypted smart contract",
    estimatedTime: "8-10 hours",
    introVideo: {
      title: "Week 1 Intro",
      embedUrl: "https://www.youtube.com/embed/VIDEO_ID_WEEK_1",
      duration: "1-2 min",
      weekScope: "Understand FHEVM basics and set up your first confidential contract project.",
      buildOutcome: "Deploy a basic confidential contract and validate environment setup.",
      gradingFocus: "Setup reproducibility, core confidentiality logic, and explanation clarity."
    },
    outcomes: [
      "Explain FHEVM in practical terms to a non-cryptography audience",
      "Run a working local FHEVM setup with confidence checks",
      "Transform a basic Solidity contract into a confidential contract"
    ],
    weekDeliverable:
      "A deployed confidential contract, a setup guide anyone can run, and a short walkthrough video.",
    lessons: [
      {
        id: "w1-l1",
        title: "What FHEVM Is and Why It Matters",
        duration: "60 min",
        objective: "Build intuition for encrypted computation before touching code.",
        plainLanguageSummary:
          "You will learn how a smart contract can process private values without exposing them on-chain.",
        technicalFocus: ["FHEVM mental model", "Encrypted values vs plaintext", "Privacy use cases"],
        handsOnTask: "Map 3 public dApps to confidential variants and state what data becomes private.",
        successCheck: "Learner explains FHEVM value in under 90 seconds using one real-world example."
      },
      {
        id: "w1-l2",
        title: "Environment Setup and First Validation",
        duration: "90 min",
        objective: "Set up all tooling and verify with a deterministic local test.",
        plainLanguageSummary:
          "You will install the tools and prove your environment is healthy before writing features.",
        technicalFocus: ["Hardhat project setup", "Zama config", "Compile/test sanity flow"],
        handsOnTask: "Run a clean setup checklist and capture one passing compile + test output.",
        successCheck: "Any classmate can clone your repo and run your setup in one pass."
      },
      {
        id: "w1-l3",
        title: "Turn a Simple Contract into a Confidential Contract",
        duration: "120 min",
        objective: "Implement encrypted state and encrypted operations safely.",
        plainLanguageSummary:
          "You will convert a plain Solidity contract so sensitive values are no longer readable on-chain.",
        technicalFocus: ["Encrypted types", "Core operations", "State updates with confidentiality"],
        handsOnTask: "Build a confidential counter or score contract with encrypted updates.",
        successCheck: "Contract behavior is correct and sensitive values are not exposed in plaintext."
      }
    ],
    resources: [
      {
        label: "Zama Quick Start Tutorial",
        href: "https://docs.zama.org/protocol/solidity-guides/getting-started/quick-start-tutorial"
      },
      {
        label: "Zama Solidity Types",
        href: "https://docs.zama.org/protocol/solidity-guides/smart-contract/types"
      },
      {
        label: "Write a Simple Contract",
        href: "https://docs.zama.org/protocol/solidity-guides/getting-started/quick-start-tutorial/write_a_simple_contract"
      }
    ]
  },
  {
    week: 2,
    title: "Secure Contract Logic + Testing",
    milestone: "Build ACL-correct decrypt and input handling flows",
    estimatedTime: "10-12 hours",
    introVideo: {
      title: "Week 2 Intro",
      embedUrl: "https://www.youtube.com/embed/VIDEO_ID_WEEK_2",
      duration: "1-2 min",
      weekScope: "Implement secure access control and encrypted decision logic.",
      buildOutcome: "Deliver an ACL-safe contract module with robust tests.",
      gradingFocus: "Permission correctness, rejection tests, and secure input handling."
    },
    outcomes: [
      "Apply least-privilege ACL patterns in contract logic",
      "Use encrypted inputs and conditions without leaking private data",
      "Write reliable tests for both success and rejection paths"
    ],
    weekDeliverable:
      "A tested confidential contract module with explicit ACL policy and documented edge-case behavior.",
    lessons: [
      {
        id: "w2-l1",
        title: "ACL Patterns That Prevent Data Leakage",
        duration: "90 min",
        objective: "Implement permission boundaries that match business roles.",
        plainLanguageSummary:
          "You will decide who can read what, then enforce that rule directly in smart contract logic.",
        technicalFocus: ["allowThis/allowTransient", "Permission scope", "Operator boundaries"],
        handsOnTask: "Implement role-based access for employer and employee roles.",
        successCheck: "Unauthorized reads fail consistently in tests."
      },
      {
        id: "w2-l2",
        title: "Encrypted Inputs, Conditions, and Error Paths",
        duration: "120 min",
        objective: "Handle encrypted values in conditions and branching safely.",
        plainLanguageSummary:
          "You will build logic that makes decisions on encrypted values without revealing the values.",
        technicalFocus: ["Encrypted input format", "Conditional logic", "Failure handling"],
        handsOnTask: "Implement one conditional business rule that relies on encrypted amounts.",
        successCheck: "Rule behaves correctly and never prints or emits sensitive plaintext."
      },
      {
        id: "w2-l3",
        title: "Testing Strategy for Confidential Contracts",
        duration: "120 min",
        objective: "Create a robust test suite that catches functional and security regressions.",
        plainLanguageSummary:
          "You will test the happy path and the abuse path so your contract is reliable in real use.",
        technicalFocus: ["Hardhat test layout", "Negative tests", "Regression cases"],
        handsOnTask: "Write tests for permissions, invalid inputs, and invalid decrypt attempts.",
        successCheck: "Test suite clearly proves both correctness and security behavior."
      }
    ],
    resources: [
      {
        label: "ACL Examples",
        href: "https://docs.zama.org/protocol/solidity-guides/smart-contract/acl/acl_examples"
      },
      {
        label: "FHEVM Inputs",
        href: "https://docs.zama.org/protocol/solidity-guides/smart-contract/inputs"
      },
      {
        label: "Hardhat Write Test",
        href: "https://docs.zama.org/protocol/solidity-guides/development-guide/hardhat/write_test"
      }
    ]
  },
  {
    week: 3,
    title: "Confidential Tokens + Frontend Integration",
    milestone: "Ship a working full-stack confidential token flow",
    estimatedTime: "10-12 hours",
    introVideo: {
      title: "Week 3 Intro",
      embedUrl: "https://www.youtube.com/embed/VIDEO_ID_WEEK_3",
      duration: "1-2 min",
      weekScope: "Ship confidential token actions with frontend encrypt/decrypt integration.",
      buildOutcome: "Build wrap, unwrap, send, and decrypt UX end-to-end.",
      gradingFocus: "Functional token flow, relayer integration quality, and UX clarity."
    },
    outcomes: [
      "Use ERC-7984/OpenZeppelin confidential token patterns correctly",
      "Integrate relayer-based encrypt/decrypt in frontend transactions",
      "Design UI states that make confidentiality understandable"
    ],
    weekDeliverable:
      "A working app with wrap, unwrap, send, and decrypt flows plus resilient UI states for transaction lifecycle.",
    lessons: [
      {
        id: "w3-l1",
        title: "ERC-7984 in Practice",
        duration: "90 min",
        objective: "Understand wrappers, confidential balances, and token action semantics.",
        plainLanguageSummary:
          "You will connect regular ERC-20 style behavior to confidential token operations users can trust.",
        technicalFocus: ["ERC-7984 wrappers", "OpenZeppelin confidential contracts", "Token lifecycle"],
        handsOnTask: "Deploy and wire a confidential wrapper against an underlying token.",
        successCheck: "Wrap/unwrap behavior is functionally correct and reproducible."
      },
      {
        id: "w3-l2",
        title: "Relayer SDK Frontend Integration",
        duration: "120 min",
        objective: "Encrypt user input and decrypt balances safely from the webapp.",
        plainLanguageSummary:
          "You will make the frontend handle privacy correctly instead of asking users to manage cryptographic internals.",
        technicalFocus: ["Relayer initialization", "Input encryption", "User/public decrypt flows"],
        handsOnTask: "Implement action hooks for wrap, unwrap, send, and decrypt with clear loading states.",
        successCheck: "Users can complete flows without manual handle/proof manipulation."
      },
      {
        id: "w3-l3",
        title: "UX for Confidential Data",
        duration: "90 min",
        objective: "Design intuitive states for hidden, pending, and decrypted values.",
        plainLanguageSummary:
          "You will make privacy feel simple, not confusing, for non-expert users.",
        technicalFocus: ["State modeling", "Error messaging", "Action confirmation UX"],
        handsOnTask: "Add clear states for encrypted, decrypting, decrypted, and failed actions.",
        successCheck: "A first-time user can explain what happened after each token action."
      }
    ],
    resources: [
      {
        label: "ERC-7984 Tutorial",
        href: "https://docs.zama.org/protocol/examples/openzeppelin-confidential-contracts/erc7984/erc7984-tutorial"
      },
      {
        label: "Relayer SDK Webapp Guide",
        href: "https://docs.zama.org/protocol/relayer-sdk-guides/development-guide/webapp"
      },
      {
        label: "User Decrypt",
        href: "https://docs.zama.org/protocol/relayer-sdk-guides/fhevm-relayer/decryption/user-decryption"
      }
    ]
  },
  {
    week: 4,
    title: "Production Readiness + Capstone",
    milestone: "Deliver and present a deployable confidential dApp",
    estimatedTime: "12-14 hours",
    introVideo: {
      title: "Week 4 Intro",
      embedUrl: "https://www.youtube.com/embed/VIDEO_ID_WEEK_4",
      duration: "1-2 min",
      weekScope: "Harden your project for deployment and final presentation.",
      buildOutcome: "Deliver a complete confidential dApp capstone package.",
      gradingFocus: "Production readiness, security posture, and communication quality."
    },
    outcomes: [
      "Perform architecture and security readiness review",
      "Prepare deployment assets, runbook, and documentation",
      "Present a capstone with clear product value and technical depth"
    ],
    weekDeliverable:
      "A complete capstone package: deployed app, technical docs, security model, and a concise final demo.",
    lessons: [
      {
        id: "w4-l1",
        title: "Production Security and Failure Handling",
        duration: "90 min",
        objective: "Evaluate risk points and define concrete mitigations.",
        plainLanguageSummary:
          "You will inspect your app like an auditor and remove easy failure points before demo day.",
        technicalFocus: ["Threat modeling", "Permission hardening", "Reorg and edge-case handling"],
        handsOnTask: "Create a one-page security checklist and implement at least 5 mitigations.",
        successCheck: "Each mitigation maps to a specific risk and is demonstrable in code or tests."
      },
      {
        id: "w4-l2",
        title: "Deployment and Operations Runbook",
        duration: "90 min",
        objective: "Ship with reproducible deployment and validation commands.",
        plainLanguageSummary:
          "You will make sure another developer can deploy and verify your app without guessing steps.",
        technicalFocus: ["Network config", "Address exports", "Post-deploy verification"],
        handsOnTask: "Write and test a complete deploy + export + verify checklist.",
        successCheck: "A reviewer can repeat deployment from docs and get matching outputs."
      },
      {
        id: "w4-l3",
        title: "Capstone Demo and Review",
        duration: "120 min",
        objective: "Present technical quality and real-world value in one coherent story.",
        plainLanguageSummary:
          "You will demonstrate both why your app matters and why your implementation is trustworthy.",
        technicalFocus: ["Demo narrative", "Engineering evidence", "Rubric-aligned presentation"],
        handsOnTask: "Record a capstone walkthrough with architecture, security, and user flow proof.",
        successCheck: "Demo communicates problem, approach, and production readiness within time limits."
      }
    ],
    resources: [
      {
        label: "Contract Addresses + Config",
        href: "https://docs.zama.org/protocol/solidity-guides/smart-contract/configure/contract_addresses"
      },
      {
        label: "Reorg Handling",
        href: "https://docs.zama.org/protocol/solidity-guides/smart-contract/acl/reorgs_handling"
      },
      {
        label: "OpenZeppelin Confidential Wallet Guide",
        href: "https://docs.zama.org/protocol/examples/openzeppelin-confidential-contracts/wallet-guide"
      }
    ]
  }
];
