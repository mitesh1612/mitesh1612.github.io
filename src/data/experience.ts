/**
 * Career timeline shown on the sequencer. Each role lights the years it covers.
 * Add new roles at the top; extend `sequencerYears` when a new year starts.
 */
export type Role = {
  id: string;
  title: string;
  team: string;
  company: string;
  place: string;
  start: number;
  /** Omit for a current role. */
  end?: number;
  highlights: string[];
};

export const roles: Role[] = [
  {
    id: "app-testing",
    title: "Senior Software Engineer",
    team: "Azure App Testing",
    company: "Microsoft",
    place: "Vadodara (remote)",
    start: 2022,
    highlights: [
      "Built Playwright Remote MCP, which powers browser automation for AI agents in Microsoft Foundry.",
      "Took AI-assisted load test authoring from a hackathon prototype to production.",
      "Rebuilt Azure Load Testing deployments into zero-touch pipelines, from 11 to 19 regions.",
    ],
  },
  {
    id: "agci",
    title: "Software Engineer II",
    team: "AGCI",
    company: "Microsoft",
    place: "Hyderabad",
    start: 2020,
    end: 2022,
    highlights: [
      "Built data ingestion and transformation features on Azure Synapse.",
      "Built feature flags and database versioning for schema-less Cosmos DB data, used by several services.",
      "Built a Gaming DevKits proof of concept on Azure.",
    ],
  },
  {
    id: "devops",
    title: "Software Engineer",
    team: "Azure DevOps",
    company: "Microsoft",
    place: "Hyderabad",
    start: 2019,
    end: 2020,
    highlights: [
      "Built security and permission features for Service Connections.",
      "Wrote the official GitHub Action for deploying to Azure Container Instances.",
    ],
  },
  {
    id: "edge",
    title: "Software Engineer Intern",
    team: "Microsoft Edge",
    company: "Microsoft",
    place: "Hyderabad",
    start: 2018,
    end: 2018,
    highlights: ["Improved Reading Mode and Immersive Reader on tables and galleries."],
  },
];

const firstYear = Math.min(...roles.map((role) => role.start));
const thisYear = new Date().getFullYear();

export const sequencerYears = Array.from(
  { length: thisYear - firstYear + 1 },
  (_, index) => firstYear + index,
);

export function isActiveIn(role: Role, year: number): boolean {
  return year >= role.start && year <= (role.end ?? thisYear);
}
