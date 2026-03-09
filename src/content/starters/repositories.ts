export type RepositoryPack = {
  week: number;
  starterRepo: string;
  solutionRepo: string;
  includes: string[];
};

export const REPOSITORY_PACKS: RepositoryPack[] = [
  {
    week: 1,
    starterRepo: "github.com/your-org/fhevm-bootcamp-week1-starter",
    solutionRepo: "github.com/your-org/fhevm-bootcamp-week1-solution",
    includes: [
      "Hardhat scaffold",
      "Baseline Solidity contract",
      "Setup checklist"
    ]
  },
  {
    week: 2,
    starterRepo: "github.com/your-org/fhevm-bootcamp-week2-starter",
    solutionRepo: "github.com/your-org/fhevm-bootcamp-week2-solution",
    includes: [
      "ACL starter module",
      "Test skeleton",
      "Edge-case prompts"
    ]
  },
  {
    week: 3,
    starterRepo: "github.com/your-org/fhevm-bootcamp-week3-starter",
    solutionRepo: "github.com/your-org/fhevm-bootcamp-week3-solution",
    includes: [
      "ERC-7984 wrapper integration",
      "Relayer SDK frontend hooks",
      "UI state templates"
    ]
  },
  {
    week: 4,
    starterRepo: "github.com/your-org/fhevm-bootcamp-week4-starter",
    solutionRepo: "github.com/your-org/fhevm-bootcamp-week4-solution",
    includes: [
      "Deployment pipeline skeleton",
      "Security checklist template",
      "Capstone demo script template"
    ]
  }
];
