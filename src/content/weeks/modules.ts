import type { WeekModule } from "@/types/curriculum";

export const WEEK_MODULES: WeekModule[] = [
  {
    week: 1,
    title: "FHEVM Foundations",
    milestone: "Deploy your first encrypted smart contract",
    estimatedTime: "8-10 hours",
    introVideo: {
      title: "Week 1 Intro",
      embedUrl: "https://www.youtube.com/embed/sscV-p3HSw4?si=Ooh4DRahihpknjuT",
      duration: "1-2 min",
      weekScope: "Understand FHEVM basics and set up your first confidential contract project.",
      buildOutcome: "Deploy an encrypted counter using euint64 state, FHE arithmetic, and ACL-safe handle access.",
      gradingFocus: "Setup reproducibility, encrypted state correctness, and clear confidentiality explanation."
    },
    outcomes: [
      "Explain FHEVM in practical terms to a non-cryptography audience",
      "Run a working local FHEVM setup with confidence checks",
      "Transform a basic Solidity contract into an encrypted-state contract with handle-based access checks"
    ],
    weekDeliverable:
      "A deployed encrypted counter contract, reproducible setup guide, and a short walkthrough video explaining handle-based access.",
    runGuide: {
      prerequisites: [
        "Node.js 22+ and npm installed",
        "Clone the FHEVM-Bootcamp-Code repository locally",
        "Use the Week 1 starter first before opening the solution"
      ],
      terminalSteps: [
        {
          title: "Terminal 1: install dependencies",
          code: `cd FHEVM-Bootcamp-Code/starter/week-1
npm install`
        },
        {
          title: "Terminal 2: compile and test",
          code: `cd FHEVM-Bootcamp-Code/starter/week-1
npm run compile
npm run test`
        }
      ],
      verification: [
        "Compile completes without Solidity or TypeScript errors",
        "Week 1 tests pass locally",
        "You can explain where encrypted state lives and why plaintext reads are removed"
      ],
      troubleshooting: [
        "If compile fails, verify Node version and reinstall dependencies with a clean npm install",
        "If tests fail, confirm you are running commands from the correct Week 1 folder",
        "If learner output differs from the site text, compare against the Week 1 starter README first"
      ]
    },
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
        technicalFocus: [
          "Encrypted types (`euint64`)",
          "Core arithmetic (`FHE.add`, `FHE.sub`, `FHE.asEuint64`)",
          "Handle-based permissions (`FHE.allow`, `FHE.isSenderAllowed`)"
        ],
        handsOnTask: "Build an encrypted counter that exposes handle access checks instead of plaintext value reads.",
        successCheck: "Contract updates encrypted state correctly and access checks work for authorized/unauthorized callers."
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
    milestone: "Build ACL-correct access-control and encrypted input handling flows",
    estimatedTime: "10-12 hours",
    introVideo: {
      title: "Week 2 Intro",
      embedUrl: "https://www.youtube.com/embed/Rt2jeEYbisU?si=wi1hUpJdkrNWUd1_",
      duration: "1-2 min",
      weekScope: "Implement secure access control and encrypted decision logic.",
      buildOutcome: "Deliver an ACL-safe encrypted salary module with external encrypted inputs and robust rejection-path tests.",
      gradingFocus: "Permission correctness, encrypted input flow quality, and rejection-path coverage."
    },
    outcomes: [
      "Apply least-privilege ACL patterns in contract logic",
      "Use external encrypted inputs and conditional select logic without leaking private data",
      "Write reliable tests for both success and rejection paths, including unauthorized handle access"
    ],
    weekDeliverable:
      "A tested encrypted ACL module with explicit role policy, external input handling, and documented edge-case behavior.",
    runGuide: {
      prerequisites: [
        "Complete Week 1 compile and test flow first",
        "Node.js 22+ and npm installed",
        "Use the Week 2 starter project before opening the solution"
      ],
      terminalSteps: [
        {
          title: "Terminal 1: install dependencies",
          code: `cd FHEVM-Bootcamp-Code/starter/week-2
npm install`
        },
        {
          title: "Terminal 2: compile and test ACL logic",
          code: `cd FHEVM-Bootcamp-Code/starter/week-2
npm run compile
npm run test`
        }
      ],
      verification: [
        "Unauthorized access tests fail for the right reasons",
        "Encrypted salary adjustment flow compiles and behaves correctly in tests",
        "You can point to the exact ACL checks that separate employer and employee capabilities"
      ],
      troubleshooting: [
        "If tests fail unexpectedly, verify role setup and expected revert conditions first",
        "If encrypted input handling breaks, review the expected handle and proof flow from the lesson",
        "If access checks appear too broad, re-check where FHE permissions are granted"
      ]
    },
    lessons: [
      {
        id: "w2-l1",
        title: "ACL Patterns That Prevent Data Leakage",
        duration: "90 min",
        objective: "Implement permission boundaries that match business roles.",
        plainLanguageSummary:
          "You will decide who can read what, then enforce that rule directly in smart contract logic.",
        technicalFocus: ["`FHE.allow`/`FHE.allowThis`", "Permission scope", "Role boundaries (employer/employee)"],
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
        technicalFocus: [
          "External encrypted input format (`externalEuint64`, `inputProof`)",
          "Conditional logic (`FHE.gt`, `FHE.select`)",
          "Failure handling"
        ],
        handsOnTask: "Implement encrypted salary adjustment and an encrypted salary-cap rule using compare + select.",
        successCheck: "Rules behave correctly and never expose sensitive plaintext."
      },
      {
        id: "w2-l3",
        title: "Testing Strategy for Confidential Contracts",
        duration: "120 min",
        objective: "Create a robust test suite that catches functional and security regressions.",
        plainLanguageSummary:
          "You will test the happy path and the abuse path so your contract is reliable in real use.",
        technicalFocus: ["Hardhat test layout", "Negative tests", "Regression cases"],
        handsOnTask: "Write tests for permissions, invalid inputs, and unauthorized salary-handle access attempts.",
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
      embedUrl: "https://www.youtube.com/embed/_EbiPqllJdg?si=b-XBuzxQ7gNGnml9",
      duration: "1-2 min",
      weekScope: "Ship confidential token actions with frontend encrypt/decrypt integration.",
      buildOutcome: "Build encrypted wrap, unwrap, and confidential send actions with user-decrypt and explicit public-decrypt publication flow.",
      gradingFocus: "Functional encrypted action flow, relayer integration quality, and UX clarity."
    },
    outcomes: [
      "Use ERC-7984/OpenZeppelin confidential token patterns correctly",
      "Integrate relayer-based encrypted payload patterns in frontend transactions and copied `fhevm` runtime helpers",
      "Design UI states that make confidentiality understandable"
    ],
    weekDeliverable:
      "A working app with encrypted wrap/unwrap/send flows, relayer-ready payload handling, `userDecrypt` for owned handles, explicit `publicDecrypt` publication, and resilient transaction lifecycle UI states.",
    runGuide: {
      prerequisites: [
        "Node.js 22+ and npm installed",
        "A browser wallet available for Sepolia and local Hardhat testing",
        "Week 3 starter contract and frontend dependencies installed",
        "For the Week 3 starter frontend, add the real contract ABI in src/abi/week3ConfidentialWalletFlowAbi.ts before testing browser actions",
        "Sepolia RPC access or a local Hardhat node running on chain ID 31337"
      ],
      terminalSteps: [
        {
          title: "Terminal 1: contract install, compile, and local node",
          code: `cd FHEVM-Bootcamp-Code/starter/week-3
npm install
npm run compile
npm run node`
        },
        {
          title: "Terminal 2: deploy the Week 3 contract locally",
          code: `cd FHEVM-Bootcamp-Code/starter/week-3
npx hardhat run scripts/deploy.ts --network localhost`
        },
        {
          title: "Terminal 3: frontend install and dev server",
          code: `cd FHEVM-Bootcamp-Code/starter/week-3/frontend
npm install
npm run dev`
        },
        {
          title: "Optional: run tests before opening the UI",
          code: `cd FHEVM-Bootcamp-Code/starter/week-3
npm run test`
        }
      ],
      browserSteps: [
        "Open the Week 3 frontend in the browser and connect your wallet.",
        "Switch to Hardhat for local testing or Sepolia for testnet testing.",
        "If deployments.json was generated, verify the contract field auto-loads the deployed Week 3 address. Otherwise paste it manually.",
        "Before running actions in the starter frontend, add the real contract ABI to src/abi/week3ConfidentialWalletFlowAbi.ts.",
        "Fund encrypted public balance, then run wrap, unwrap, send, user decrypt, and public decrypt flows in sequence.",
        "Observe how encrypted handles change after each action and verify decrypt output states."
      ],
      verification: [
        "FHE status becomes ready after wallet connection",
        "Local Hardhat and Sepolia can both initialize the frontend correctly",
        "Wrap, unwrap, and confidential send complete successfully",
        "User decrypt works for owned balances and public decrypt works only after publication"
      ],
      troubleshooting: [
        "If FHE does not initialize, verify wallet connection and correct network selection first",
        "If local testing fails, confirm the Hardhat node is running and deploy step completed successfully",
        "If actions revert, check that the contract address matches the currently selected chain",
        "If decrypt fails, verify whether you are using user decrypt on an owned handle or public decrypt after publication"
      ]
    },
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
        technicalFocus: [
          "Relayer initialization",
          "Input encryption payloads (`handle`, `inputProof`)",
          "Contract ABI import and frontend wiring",
          "Copied `fhevm` module integration",
          "User/public decrypt flows"
        ],
        handsOnTask:
          "Add the generated contract ABI to the starter frontend, then implement wrap, unwrap, confidential send, user-decrypt for owned balances, and explicit public-decrypt publication with clear loading states.",
        successCheck: "Users can complete encrypted actions, user-decrypt owned balances, and public-decrypt only after opt-in publication."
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
      },
      {
        label: "Public Decrypt",
        href: "https://docs.zama.org/protocol/relayer-sdk-guides/fhevm-relayer/decryption/public-decryption"
      }
    ]
  },
  {
    week: 4,
    title: "Blind Auction Capstone",
    milestone: "Ship a full-stack ERC7984 confidential blind auction",
    estimatedTime: "12-14 hours",
    introVideo: {
      title: "Week 4 Intro",
      embedUrl: "https://www.youtube.com/embed/7w5p5zAMZv8?si=40FJeSmMzdk9GMrf",
      duration: "1-2 min",
      weekScope: "Build and ship a confidential blind auction with a demo-ready frontend and standard ERC7984 token flow.",
      buildOutcome: "Deliver a capstone that combines public ERC20 funding, ERC7984 wrapping, encrypted bidding, public winner reveal, winner claim, and loser refunds.",
      gradingFocus: "Standard-path correctness, capstone completeness, and demo clarity."
    },
    outcomes: [
      "Compose a real confidential product from a public ERC20, an ERC7984 wrapper, a prize asset, and blind auction logic",
      "Run an end-to-end blind auction lifecycle with frontend-assisted bid, reveal, claim, and refund flows",
      "Present a capstone with clear product value, technical depth, and a reproducible deployment and demo path"
    ],
    weekDeliverable:
      "A complete capstone package: public bid token, ERC7984 wrapper, blind auction contract, frontend demo, deployment runbook, and a concise final walkthrough.",
    runGuide: {
      prerequisites: [
        "Week 3 contract and frontend flow already working",
        "Week 4 starter dependencies installed with npm install --legacy-peer-deps in both contract and frontend folders",
        "A browser wallet available for localhost or Sepolia validation",
        "Deployment target selected: local or Sepolia"
      ],
      terminalSteps: [
        {
          title: "Terminal 1: install dependencies, compile, test, and start a local node",
          code: `cd FHEVM-Bootcamp-Code/starter/week-4
npm install --legacy-peer-deps
npm run compile
npm run test
npm run node`
        },
        {
          title: "Terminal 2: deploy the blind auction stack and export addresses",
          code: `cd FHEVM-Bootcamp-Code/starter/week-4
npx hardhat run scripts/deploy.ts --network localhost`
        },
        {
          title: "Terminal 3: install and run the Week 4 frontend demo",
          code: `cd FHEVM-Bootcamp-Code/starter/week-4/frontend
npm install --legacy-peer-deps
npm run dev`
        }
      ],
      browserSteps: [
        "Open the Week 4 frontend and connect your wallet.",
        "Load the deployed addresses from deployments.json or paste them manually if needed.",
        "Mint public bid tokens, wrap them into the ERC7984 confidential token, and set the blind auction as operator.",
        "Place encrypted bids from multiple accounts, end the auction, request the public winner summary, and resolve the winner.",
        "Claim the prize as the winner and refund the losing bidder while documenting each visible state."
      ],
      verification: [
        "Contract tests pass before deployment",
        "Deployment writes the contract addresses needed by the frontend demo",
        "Public ERC20 mint and ERC7984 wrap both work before bidding starts",
        "Encrypted bids update the blind auction state without revealing the leader during bidding",
        "Winner reveal, prize claim, and loser refund all execute successfully and can be replayed by another developer"
      ],
      troubleshooting: [
        "If compile fails, rerun npm install --legacy-peer-deps after pulling the latest Week 4 package.json",
        "If wrap fails, confirm the public token approval went to the ERC7984 wrapper address, not the auction",
        "If bidding fails, verify the auction was set as operator on the confidential wrapper before encrypting the bid",
        "If reveal fails, confirm the auction has ended and requestDecryptWinningSummary ran before resolveAuction"
      ]
    },
    lessons: [
      {
        id: "w4-l1",
        title: "Architecture of a Confidential Blind Auction",
        duration: "90 min",
        objective: "Compose the public token, ERC7984 wrapper, prize item, and blind auction into one coherent product flow.",
        plainLanguageSummary:
          "You will build an auction where bids stay private during bidding but the winner and final price can be revealed at the end.",
        technicalFocus: ["Public ERC20 funding", "ERC7984 wrapping", "Encrypted bid state", "Winner summary reveal"],
        handsOnTask: "Deploy the public token, confidential wrapper, prize item, and blind auction, then map every token move in the lifecycle.",
        successCheck: "You can explain why the public token, wrapper, auction, and prize contracts are separate and how they interact."
      },
      {
        id: "w4-l2",
        title: "Blind Auction Lifecycle Testing",
        duration: "120 min",
        objective: "Prove the auction works from funding through winner settlement and loser refunds.",
        plainLanguageSummary:
          "You will test not just that the auction works, but that the privacy and settlement logic behave correctly under real user actions.",
        technicalFocus: ["Encrypted bid tests", "Public winner reveal", "Winner claim", "Loser refunds"],
        handsOnTask: "Write or complete tests that cover wrapped bidding, reveal resolution, winner claim, and loser withdrawal.",
        successCheck: "Tests prove that the highest bidder wins, the winner cannot withdraw, and losers recover their confidential balances."
      },
      {
        id: "w4-l3",
        title: "Frontend Demo and Delivery Runbook",
        duration: "90 min",
        objective: "Turn the auction stack into a replayable demo another developer can run without guesswork.",
        plainLanguageSummary:
          "You will connect the frontend to the deployed contracts and demonstrate the full auction flow clearly from a user point of view.",
        technicalFocus: ["Deploy output wiring", "Frontend transaction flow", "Runbook quality", "Demo structure"],
        handsOnTask: "Run a full browser demo: mint, wrap, bid, reveal, claim, and refund, then document every step in the runbook.",
        successCheck: "Another developer can repeat your Week 4 demo from the runbook and see the same blind auction lifecycle."
      }
    ],
    resources: [
      {
        label: "ERC7984 Tutorial",
        href: "https://docs.zama.org/protocol/examples/openzeppelin-confidential-contracts/erc7984/erc7984-tutorial"
      },
      {
        label: "Swap ERC7984 to ERC7984",
        href: "https://docs.zama.org/protocol/examples/openzeppelin-confidential-contracts/erc7984/swaperc7984toerc7984"
      },
      {
        label: "OpenZeppelin Confidential Wallet Guide",
        href: "https://docs.zama.org/protocol/examples/openzeppelin-confidential-contracts/wallet-guide"
      },
      {
        label: "Blind Auction Reference Contract",
        href: "https://github.com/zama-ai/dapps/tree/main/packages/hardhat/contracts/auctions"
      }
    ]
  }
];
