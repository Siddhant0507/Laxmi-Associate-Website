import type { IconName } from "@/components/ui/Icon";
import type { ArchVariant } from "@/components/ui/ArchVisual";

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export type ServiceGroup = "design" | "approvals" | "feasibility";

export type Service = {
  id: string;
  title: string;
  summary: string;
  points: string[];
  icon: IconName;
  group: ServiceGroup;
};

export const serviceGroups: Record<
  ServiceGroup,
  { title: string; intro: string }
> = {
  design: {
    title: "Design & Planning",
    intro:
      "Architecture and planning developed with the applicable development regulations in view from the very first sketch.",
  },
  approvals: {
    title: "Approvals & Statutory Consultancy",
    intro:
      "Structured, document-led handling of building permissions, NOCs and the statutory process with the planning authority.",
  },
  feasibility: {
    title: "Feasibility & Financial Analysis",
    intro:
      "Clear, reasoned numbers on what a plot can yield, what it will cost to build and what it can return.",
  },
};

export const services: Service[] = [
  {
    id: "architectural-planning-design",
    title: "Architectural Planning & Design",
    summary:
      "Considered architecture from concept to working drawings, shaped around the site, the brief and the regulations that apply to it.",
    points: [
      "Site study, concept and massing options",
      "Space planning and functional layouts",
      "Plans, elevations, sections and working drawings",
      "Design developed in line with applicable regulations",
    ],
    icon: "compass",
    group: "design",
  },
  {
    id: "town-planning-dp-consultancy",
    title: "Town Planning & Development Plan Consultancy",
    summary:
      "Interpretation of Development Plan and Regional Plan provisions so that zoning, reservations and road widening are understood before design begins.",
    points: [
      "Zone and reservation verification",
      "Impact of DP roads and road widening",
      "Guidance on DP opinion and zone certificates",
      "Planning inputs for layouts and sub-division",
    ],
    icon: "map",
    group: "design",
  },
  {
    id: "building-permission-municipal-approvals",
    title: "Building Permission & Municipal Approvals",
    summary:
      "End-to-end coordination of the building permission process with the concerned planning authority, from submission to sanction.",
    points: [
      "Assessment of the applicable approval route",
      "Preparation and compilation of the proposal",
      "Online / offline submission coordination",
      "Follow-up on scrutiny remarks and compliances",
    ],
    icon: "building",
    group: "approvals",
  },
  {
    id: "building-plan-approval",
    title: "Building Plan Approval",
    summary:
      "Submission drawings and supporting documentation prepared to the authority's requirements, with careful attention to scrutiny compliance.",
    points: [
      "Submission drawings to prescribed standards",
      "Area statements and FSI calculations",
      "Checklist-based document compilation",
      "Responses to authority queries",
    ],
    icon: "stamp",
    group: "approvals",
  },
  {
    id: "plinth-checking-occupancy-certificate",
    title: "Plinth Checking & Occupancy Certificate",
    summary:
      "Support through the post-sanction stages — plinth checking, setback verification and the documentation needed for the Occupancy Certificate.",
    points: [
      "Plinth checking application and documentation",
      "Setback / margin verification coordination",
      "Completion documents and as-built drawings",
      "Occupancy Certificate application support",
    ],
    icon: "ruler",
    group: "approvals",
  },
  {
    id: "authority-approval-consultancy",
    title: "PCMC / PMC / PMRDA / Nagar Parishad Approval Consultancy",
    summary:
      "Approval consultancy that accounts for the procedures, forms and departments specific to each planning authority.",
    points: [
      "Pimpri Chinchwad Municipal Corporation (PCMC)",
      "Pune Municipal Corporation (PMC)",
      "Pune Metropolitan Region Development Authority (PMRDA)",
      "Nagar Parishad and Nagar Panchayat areas",
    ],
    icon: "landmark",
    group: "approvals",
  },
  {
    id: "noc-consultancy",
    title: "NOC Consultancy",
    summary:
      "Identification and handling of the No Objection Certificates a project needs — the application, the supporting documents and the follow-up.",
    points: [
      "Water, drainage and fire NOCs as applicable",
      "Garden / tree authority and property tax NOCs",
      "Environment and other specialised clearances",
      "Application forms, annexures and follow-up",
    ],
    icon: "clipboard",
    group: "approvals",
  },
  {
    id: "statutory-fee-guidance",
    title: "Statutory Approval & Government Fee Guidance",
    summary:
      "Advance estimates and clear guidance on the statutory charges and challans payable at each stage of approval.",
    points: [
      "Scrutiny fees and development charges",
      "Premium and other authority charges",
      "Labour welfare cess and related levies",
      "Stage-wise fee planning and challan guidance",
    ],
    icon: "receipt",
    group: "approvals",
  },
  {
    id: "feasibility-reports",
    title: "Feasibility Reports",
    summary:
      "A structured report on a plot's development potential — what can be built, what it will cost and whether it makes sense.",
    points: [
      "Permissible built-up area for the plot",
      "Regulation-wise FSI breakdown",
      "Cost, revenue and statutory fee estimates",
      "Print-ready report for decision making",
    ],
    icon: "report",
    group: "feasibility",
  },
  {
    id: "fsi-tdr-calculations",
    title: "FSI & TDR Calculations",
    summary:
      "Calculation of basic FSI and loadable TDR based on plot area, road width and the regulations applicable to the location.",
    points: [
      "Basic FSI linked to road width",
      "TDR loading potential",
      "Deductions for road widening and reservations",
      "Clear, verifiable calculation sheets",
    ],
    icon: "layers",
    group: "feasibility",
  },
  {
    id: "paid-ancillary-fsi-analysis",
    title: "Paid FSI & Ancillary FSI Analysis",
    summary:
      "Analysis of premium (paid) FSI and ancillary FSI so the full development potential and its cost are understood together.",
    points: [
      "Premium / paid FSI availability",
      "Ancillary FSI applicability",
      "Premium charges and their impact",
      "Total permissible BUA build-up",
    ],
    icon: "calculator",
    group: "feasibility",
  },
  {
    id: "construction-cost-estimation",
    title: "Construction Cost Estimation",
    summary:
      "Realistic construction cost estimates based on built-up area and prevailing rates, giving owners and developers a reliable baseline.",
    points: [
      "Area-based construction cost estimate",
      "Inclusion of statutory and approval costs",
      "Assumptions stated clearly",
      "Basis for budgeting and financing",
    ],
    icon: "cost",
    group: "feasibility",
  },
  {
    id: "project-profitability-analysis",
    title: "Project Profitability Analysis",
    summary:
      "Revenue projections against total project cost, using prevailing market conditions, to indicate the viability of a development.",
    points: [
      "Saleable area and revenue projection",
      "Total project cost build-up",
      "Gross profit and margin indication",
      "Scenario comparison where useful",
    ],
    icon: "chart",
    group: "feasibility",
  },
];

/** The services highlighted on the home page. */
export const featuredServiceIds = [
  "architectural-planning-design",
  "building-permission-municipal-approvals",
  "noc-consultancy",
  "feasibility-reports",
  "fsi-tdr-calculations",
  "town-planning-dp-consultancy",
];

/* ------------------------------------------------------------------ */
/* Why choose us                                                       */
/* ------------------------------------------------------------------ */

export const strengths: { title: string; text: string; icon: IconName }[] = [
  {
    title: "Regulation-first thinking",
    text: "Every design and feasibility decision is checked against the regulations that actually apply to the site.",
    icon: "shield",
  },
  {
    title: "Jurisdiction awareness",
    text: "Procedures differ between corporations, PMRDA and Nagar Parishads. We plan the approval route accordingly.",
    icon: "landmark",
  },
  {
    title: "Transparent numbers",
    text: "Feasibility and fee estimates come with their assumptions stated, so you can see how every figure is reached.",
    icon: "calculator",
  },
  {
    title: "Documentation discipline",
    text: "Checklist-driven preparation of drawings, applications and annexures reduces avoidable queries and delays.",
    icon: "clipboard",
  },
  {
    title: "Single point of coordination",
    text: "Design, approvals and NOCs are coordinated together rather than handled as disconnected tasks.",
    icon: "handshake",
  },
  {
    title: "Clear communication",
    text: "Regular status updates at each stage, so you always know where your approval stands and what comes next.",
    icon: "message",
  },
];

/* ------------------------------------------------------------------ */
/* Regulatory expertise                                                */
/* ------------------------------------------------------------------ */

export type Regime = {
  id: string;
  short: string;
  title: string;
  text: string;
  points: string[];
};

export const regimes: Regime[] = [
  {
    id: "udcpr",
    short: "UDCPR",
    title: "Maharashtra UDCPR",
    text: "The Unified Development Control and Promotion Regulations for Maharashtra apply to most planning authorities in the state and set out the framework for FSI, TDR, premium FSI, ancillary FSI, margins and building requirements.",
    points: [
      "Road-width based permissible FSI",
      "TDR, premium FSI and ancillary FSI provisions",
      "Margins, setbacks and building requirements",
      "Read together with the local Development Plan",
    ],
  },
  {
    id: "pmc-pcmc",
    short: "PMC · PCMC",
    title: "PMC and PCMC regulations",
    text: "In Pune and Pimpri Chinchwad Municipal Corporation areas, development permission is processed by each corporation, guided by the applicable regulations together with its sanctioned Development Plan, circulars and departmental procedures.",
    points: [
      "Corporation building permission process",
      "Sanctioned Development Plan provisions",
      "Corporation-issued NOCs and inspections",
      "Local circulars and procedural requirements",
    ],
  },
  {
    id: "pmrda",
    short: "PMRDA",
    title: "PMRDA and regional development plans",
    text: "For areas within the Pune Metropolitan Region outside municipal corporation limits, PMRDA acts as the planning authority. Regional and development plan provisions apply, and some clearances may involve local bodies.",
    points: [
      "PMRDA development permission",
      "Regional / development plan zoning",
      "Coordination with local bodies where required",
      "Layout and land-use considerations",
    ],
  },
  {
    id: "nagar-parishad",
    short: "Nagar Parishad",
    title: "Nagar Parishad and Nagar Panchayat",
    text: "Smaller urban local bodies grant building permission for their towns under the applicable regulations and the town's sanctioned plan, with their own departmental procedures and fee structures.",
    points: [
      "Council-level building permission",
      "Town's sanctioned plan provisions",
      "Locally issued NOCs and assessments",
      "Coordination with district-level offices",
    ],
  },
];

export const jurisdictionFactors: { title: string; icon: IconName }[] = [
  { title: "Permissible FSI by road width", icon: "layers" },
  { title: "TDR and premium FSI availability", icon: "calculator" },
  { title: "Ancillary FSI applicability", icon: "chart" },
  { title: "Margins, setbacks and heights", icon: "ruler" },
  { title: "NOCs required for the project", icon: "clipboard" },
  { title: "Fee structure and procedure", icon: "receipt" },
];

/* ------------------------------------------------------------------ */
/* Process                                                             */
/* ------------------------------------------------------------------ */

export const processSteps: {
  title: string;
  text: string;
  deliverables: string[];
  icon: IconName;
}[] = [
  {
    title: "Initial Consultation",
    text: "We understand your plot, your objectives and your timeline, and outline how the project is likely to proceed.",
    deliverables: [
      "Understanding of brief and goals",
      "Preliminary scope of work",
      "Initial list of required documents",
    ],
    icon: "message",
  },
  {
    title: "Site & Document Assessment",
    text: "Ownership and land records, the site and its surroundings are reviewed, and the applicable authority and Development Plan provisions are identified.",
    deliverables: [
      "Review of title and land documents",
      "Zoning, reservation and road-width check",
      "Identification of planning authority",
    ],
    icon: "search",
  },
  {
    title: "Feasibility Study",
    text: "We work out what the plot can yield under the applicable regulations, what it will cost and the statutory charges involved.",
    deliverables: [
      "Permissible BUA and FSI breakdown",
      "Cost and statutory fee estimate",
      "Profitability indication",
    ],
    icon: "calculator",
  },
  {
    title: "Planning & Design",
    text: "The design is developed around the brief and the regulations, with options discussed and refined before drawings are finalised.",
    deliverables: [
      "Concept and layout options",
      "Finalised design drawings",
      "Area statements",
    ],
    icon: "compass",
  },
  {
    title: "Approval Documentation",
    text: "Submission drawings, applications and NOC documents are prepared and submitted, and scrutiny remarks are addressed.",
    deliverables: [
      "Building permission proposal",
      "NOC applications and annexures",
      "Responses to authority remarks",
    ],
    icon: "stamp",
  },
  {
    title: "Project Coordination",
    text: "We continue through plinth checking, completion and the Occupancy Certificate, coordinating with the authority at each stage.",
    deliverables: [
      "Plinth checking coordination",
      "Completion documentation",
      "Occupancy Certificate support",
    ],
    icon: "handshake",
  },
];

/* ------------------------------------------------------------------ */
/* Work / projects (placeholders until real project images are added)  */
/* ------------------------------------------------------------------ */

export type WorkCategory = "drawings" | "design" | "planning";

export const workCategories: Record<WorkCategory, string> = {
  drawings: "Architectural Drawings",
  design: "Building Designs",
  planning: "Planning & Development",
};

export type WorkItem = {
  title: string;
  category: WorkCategory;
  variant: ArchVariant;
  tone: "light" | "dark";
  /**
   * Path to a real project image in /public (e.g. "/images/projects/1.jpg").
   * Leave undefined to show the architectural placeholder visual.
   */
  image?: string;
};

export const workItems: WorkItem[] = [
  { title: "Building elevation study", category: "design", variant: "facade", tone: "dark" },
  { title: "Floor plan layout", category: "drawings", variant: "plan", tone: "light" },
  { title: "Site plan & setbacks", category: "planning", variant: "site", tone: "light" },
  { title: "Building section", category: "drawings", variant: "section", tone: "dark" },
  { title: "Massing & skyline study", category: "planning", variant: "skyline", tone: "dark" },
  { title: "Facade detail", category: "design", variant: "detail", tone: "light" },
  { title: "Residential building design", category: "design", variant: "facade", tone: "light" },
  { title: "Layout & plot planning", category: "planning", variant: "site", tone: "dark" },
  { title: "Working drawing sheet", category: "drawings", variant: "plan", tone: "dark" },
];
