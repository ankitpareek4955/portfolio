export type FeatureIconKey =
  | "layers"
  | "book-open"
  | "scan"
  | "brain"
  | "shield-check"
  | "sparkles"
  | "lock"
  | "users"
  | "split"
  | "calculator"
  | "arrow-left-right"
  | "bar-chart"
  | "play-circle"
  | "award"
  | "credit-card"
  | "layout-dashboard"
  | "search";

export interface ProjectScreenshot {
  readonly src: string;
  readonly alt: string;
  readonly caption: string;
}

export interface ProjectFeature {
  readonly title: string;
  readonly icon: FeatureIconKey;
  readonly tag?: string;
  readonly bullets: readonly string[];
}

export interface ProjectCallout {
  readonly variant: "demo" | "info";
  readonly title: string;
  readonly body: string;
  readonly credentials?: readonly {
    readonly label: string;
    readonly value: string;
  }[];
}

export interface ProjectDeepDive {
  readonly title: string;
  readonly subtitle?: string;
  readonly steps: readonly {
    readonly title: string;
    readonly description: string;
  }[];
  readonly architectureTitle?: string;
  readonly architectureGroups?: readonly {
    readonly label: string;
    readonly items: readonly string[];
  }[];
}

export interface ProjectQuickLink {
  readonly label: string;
  readonly href: string;
}

export interface ProjectCaseStudy {
  readonly slug: string;
  readonly title: string;
  readonly badge: string;
  readonly subtitle: string;
  readonly liveUrl?: string;
  readonly liveLabel?: string;
  readonly repoUrl?: string;
  readonly callout?: ProjectCallout;
  readonly quickLinks?: readonly ProjectQuickLink[];
  readonly techStack: readonly string[];
  readonly overview: readonly string[];
  readonly architectureHighlights?: readonly {
    readonly label: string;
    readonly value: string;
  }[];
  // Swap `.svg` files in public/projects/<slug>/ with real `.png` screenshots anytime
  // and update the `src` paths below.
  readonly screenshots: readonly ProjectScreenshot[];
  readonly featuresSubtitle?: string;
  readonly features: readonly ProjectFeature[];
  readonly deepDive?: ProjectDeepDive;
}

export const PROJECT_CASE_STUDIES: readonly ProjectCaseStudy[] = [
  {
    slug: "arthadesk",
    title: "ArthaDesk",
    badge: "Case Study · Live",
    subtitle:
      "Unified Indian F&O Multi-Broker Trading Ledger, Behavioral ML Analytics & Blockchain Integrity Proofs",
    liveUrl: "https://arthadesk.vercel.app",
    liveLabel: "Live Demo",
    repoUrl: "https://github.com/ankitpareek4955/ArthaDesk",
    techStack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase (PostgreSQL + RLS)",
      "Python",
      "FastAPI",
      "Scikit-Learn",
      "Solidity",
      "Polygon Amoy",
      "Gemini API",
      "SheetJS",
      "Tesseract.js",
      "Vercel",
      "Render",
    ],
    overview: [
      "ArthaDesk solves a core problem faced by Indian retail F&O traders: managing positions across multiple brokers while losing visibility into true net P&L after brokerage, STT, and taxes—and losing discipline during emotional trading streaks.",
      "Instead of relying on expensive broker API subscriptions or easily altered spreadsheets, ArthaDesk provides a unified, charge-aware ledger backed by automated behavioral analytics and tamper-evident cryptographic proofs.",
    ],
    architectureHighlights: [
      { label: "Brokers", value: "4 Supported" },
      { label: "ML Signals", value: "6 Risk Features" },
      { label: "Proof Batch", value: "500 Trades" },
      { label: "API Cost", value: "Zero Paid APIs" },
    ],
    // Real 1440x900 (2x) screenshots captured from the live deployed app (Demo Preview).
    screenshots: [
      {
        src: "/projects/arthadesk/dashboard.png",
        alt: "ArthaDesk multi-broker desk and charge-aware P&L analytics dashboard",
        caption: "Multi-Broker Desk & Charge-Aware P&L Analytics",
      },
      {
        src: "/projects/arthadesk/calendar.png",
        alt: "ArthaDesk monthly trading calendar with daily realized P&L",
        caption: "Monthly Trading Calendar & Running Balance Ledger",
      },
      {
        src: "/projects/arthadesk/ml-risk.png",
        alt: "ArthaDesk behavioral tilt risk ML scoring and mistake tagging breakdown",
        caption: "Behavioral Tilt Risk Microservice & Mistake Tagging",
      },
      {
        src: "/projects/arthadesk/blockchain-proof.png",
        alt: "ArthaDesk zero-PII Polygon Amoy integrity proof card and ArthaChat trading coach",
        caption: "Zero-PII Polygon Amoy Merkle Proof Verification & ArthaChat",
      },
    ],
    featuresSubtitle:
      "End-to-end engineering breakdown covering multi-broker analytics, ML scoring, cryptographic proofs, AI review, and security.",
    features: [
      {
        title: "Multi-Broker Workspace & Charge-Aware Analytics",
        icon: "layers",
        tag: "Core Desk",
        bullets: [
          "Tracks Groww, Upstox, Angel One, and Zerodha with combined desk overviews, broker-level filtering, and an isolated Demo Preview mode.",
          "Computes tax- and brokerage-adjusted Net P&L, Gross P&L, Margin Deployed, ROI/ROM, Trading Capital, Day Win Rate, and Expectancy.",
          "Interactive breakdowns: Equity Curve, Monthly Net P&L, Segment Contribution, Broker Share, Strategy Performance, Expiry vs. Non-Expiry Day performance, and Cost of Mistakes & Discipline tracker.",
          "Monthly trading calendar (profit/loss days, market holidays, capital flows) with shareable P&L summary cards and dark/light themes.",
        ],
      },
      {
        title: "Running Balance Ledger & Risk Management Utilities",
        icon: "book-open",
        tag: "Ledger & Risk",
        bullets: [
          "Multi-filter Running Balance Ledger (broker, entry type, segment, strategy, date range) tracking margin used, gross P&L, taxes/charges, net P&L, ROI %, individual broker balance, and combined balance.",
          "Tax/CA-ready F&O turnover reports, manual trade logging, capital deposit/withdrawal tracking, lot-size & risk calculator, daily max-loss kill-switches, max-trades-per-day caps, and import/backup workflows.",
        ],
      },
      {
        title: "Zero-Cost Multi-Modal Trade Ingestion",
        icon: "scan",
        tag: "Ingestion",
        bullets: [
          "Operates without paid broker APIs using client-side spreadsheet parsing (SheetJS), trade-screenshot OCR (Tesseract.js), and browser voice logging (Web Speech API).",
        ],
      },
      {
        title: "Behavioral Tilt Risk Microservice (ML)",
        icon: "brain",
        tag: "Python · FastAPI",
        bullets: [
          "Standalone Python FastAPI service on Render scoring post-trade discipline across 6 quantitative signals: consecutive loss streak, cooldown minutes since last loss, lot-size ratio, daily max-loss usage %, intraday trade frequency ratio, and IST trading hour.",
          "Combines `StandardScaler` + `LogisticRegression` for tilt-risk probability (Low / Moderate / High) and `IsolationForest` anomaly detection (15+ trade vectors) to surface top standardized drivers and suggest tags (Clean Execution, FOMO Entry, Revenge Sizing, Overtrading, Outlier Execution).",
          "Exposes `/ml/retrain` to transition from the synthetic baseline (`bootstrap-v1`) to user-specific labeled histories (40+ samples). Strictly post-trade and non-advisory.",
        ],
      },
      {
        title: "Zero-PII Blockchain Journal Integrity Proofs",
        icon: "shield-check",
        tag: "Polygon Amoy",
        bullets: [
          "Anchors salted SHA-256 Merkle roots of up to 500 trades per batch to a custom Solidity (`^0.8.28`) immutable registry (`ArthaProofRegistry.sol`) on Polygon Amoy testnet (`chainId: 80002`).",
          "Server-side Vercel relayer API provides gasless, wallet-free on-chain proofs; zero PII or raw trade data is stored on-chain—only `merkleRoot`, trade count, timestamp, and schema version.",
          "Issues PolygonScan transaction links and public login-free `/?verify=<proofId>` URLs that recompute off-chain snapshot hashes against the on-chain root to detect post-anchor edits (post-anchor tamper-integrity seal, not SEBI-registered return verification).",
        ],
      },
      {
        title: "AI Trading Coach (ArthaChat)",
        icon: "sparkles",
        tag: "Gemini API",
        bullets: [
          "Server-side Gemini API assistant with 4 tabs—Chat, Strategy Vault, Bulk Import, and Risk Rules—for desk audits and structured trading reviews.",
          "Explicit non-advisory guardrails focusing strictly on logged ledger metrics and risk discipline rather than live price predictions or buy/sell tips.",
        ],
      },
      {
        title: "Security & Multi-Tenant Architecture",
        icon: "lock",
        tag: "Supabase RLS",
        bullets: [
          "Supabase PostgreSQL with strict Row-Level Security (RLS), `pgcrypto`, and PKCE Google OAuth authentication.",
          "Dedicated migrated tables (`trade_proofs`, `trade_proof_snapshots`, `ml_risk_logs`) with privileged API keys and relayer private key isolated inside server-side Vercel Secret environment variables.",
        ],
      },
    ],
  },
  {
    slug: "splitflow",
    title: "SplitFlow",
    badge: "Case Study · Live",
    subtitle:
      "Smart Expense Splitting & Greedy Minimum-Cash-Flow Debt Simplification Platform",
    liveUrl: "https://splitflow-zeta.vercel.app",
    liveLabel: "Live Demo",
    repoUrl: "https://github.com/ankitpareek4955/splitflow",
    callout: {
      variant: "demo",
      title: "One-Click Demo Login (Recruiter Mode)",
      body: "Explore pre-seeded groups, multi-currency expenses, Recharts analytics, and simplified settlements instantly without creating an account.",
      credentials: [
        { label: "Email", value: "demo@splitflow.app" },
        { label: "Password", value: "Demo@1234" },
      ],
    },
    techStack: [
      "React 18",
      "Vite",
      "Tailwind CSS",
      "React Router v6",
      "Axios",
      "Recharts",
      "Node.js (ESM)",
      "Express.js",
      "MongoDB Atlas",
      "Mongoose",
      "JWT",
      "bcryptjs",
      "Brevo SMTP",
      "Google OAuth 2.0",
      "GitHub Actions CI",
      "Render",
      "Vercel",
    ],
    overview: [
      "SplitFlow is a full-stack expense-splitting web application (a modern Splitwise / Tricount alternative) built with the MERN stack.",
      "It helps trips, flatmates, couples, and teams track shared bills across INR, USD, and EUR, split costs in four flexible modes, and minimize settlement transactions using a Minimum Cash Flow (Greedy Debt Simplification) engine.",
    ],
    architectureHighlights: [
      { label: "Currencies", value: "INR · USD · EUR" },
      { label: "Split Modes", value: "4 Flexible Modes" },
      { label: "Precision", value: "Integer-Cent Math" },
      { label: "Max Transfers", value: "≤ N - 1" },
    ],
    // Real 1440x900 (2x) screenshots captured from the live deployed app (Recruiter Demo).
    screenshots: [
      {
        src: "/projects/splitflow/dashboard.png",
        alt: "SplitFlow multi-currency groups dashboard and personal balance overview",
        caption: "Multi-Currency Groups Dashboard & Personal Balance Overview",
      },
      {
        src: "/projects/splitflow/split-modes.png",
        alt: "SplitFlow 4-mode flexible expense splitting modal",
        caption: "4-Mode Flexible Expense Splitting (Equal, Exact, %, Shares)",
      },
      {
        src: "/projects/splitflow/debt-simplifier.png",
        alt: "SplitFlow greedy minimum-cash-flow debt simplification and group expenses",
        caption: "Greedy Minimum-Cash-Flow Debt Simplification & Settlements",
      },
      {
        src: "/projects/splitflow/analytics.png",
        alt: "SplitFlow Recharts category breakdown and paid vs fair share analytics",
        caption: "Recharts Category Breakdown, Fair Share Charts & CSV Export",
      },
    ],
    featuresSubtitle:
      "Key engineering highlights across authentication, cent-exact splitting, debt simplification, settlements, and analytics.",
    features: [
      {
        title: "Auth, Email OTP, Google OAuth & Recruiter Demo Mode",
        icon: "shield-check",
        tag: "Auth & Security",
        bullets: [
          "`bcryptjs` + JWT protected routes with 6-digit Brevo SMTP email verification and password reset OTPs.",
          "Google OAuth 2.0 sign-in plus One-Click Demo Login (`demo@splitflow.app`) with resettable pre-seeded workspaces.",
        ],
      },
      {
        title: "Group Management & Shareable Invites",
        icon: "users",
        tag: "Collaboration",
        bullets: [
          "Create, edit, and manage groups in `INR`, `USD`, or `EUR`.",
          "Add members via email or shareable invite codes and links (`/join/:code`).",
        ],
      },
      {
        title: "4-Mode Flexible Expense Splitting",
        icon: "split",
        tag: "Split Engine",
        bullets: [
          "Split bills by Equal, Exact Amounts, Percentages, or Shares.",
          "Uses Largest Remainder (Hamilton) cent-exact distribution in `server/utils/splitCalculator.js` so shares always reconcile to the exact total.",
        ],
      },
      {
        title: "Smart Debt Simplification Engine",
        icon: "calculator",
        tag: "Algorithm",
        bullets: [
          "Uses integer-cent math (`Math.round(amount * 100)`) to avoid IEEE-754 floating-point drift.",
          "Reduces up to `N(N-1)/2` pairwise debts to at most `N-1` optimal transfers in `server/utils/debtSimplifier.js`.",
        ],
      },
      {
        title: "Full & Partial Settlements + Activity Timeline",
        icon: "arrow-left-right",
        tag: "Ledger",
        bullets: [
          "Settle up directly from simplified debt suggestions or record custom partial payments.",
          "Every expense, edit, and settlement is logged in a real-time group activity feed.",
        ],
      },
      {
        title: "Analytics & 1-Click CSV Export",
        icon: "bar-chart",
        tag: "Reporting",
        bullets: [
          "Interactive Recharts visualizations: Category Breakdown donut chart and Paid vs. Fair Share bar chart.",
          "Instant spreadsheet-ready CSV export via `GET /api/groups/:id/export`.",
        ],
      },
    ],
    deepDive: {
      title: "Greedy Minimum Cash Flow Algorithm",
      subtitle:
        "How SplitFlow collapses tangled pairwise group debts into the smallest practical set of settlement transfers.",
      steps: [
        {
          title: "Integer-Cent Ledger Accumulation",
          description:
            "Every expense share and settlement is converted to integer cents via `Math.round(amount * 100)` so sums never drift from IEEE-754 rounding.",
        },
        {
          title: "Net Balance Calculation",
          description:
            "Computes each member's net position (`totalPaid - totalOwed + settlements`) across the group, filtering out zero-balance participants.",
        },
        {
          title: "Greedy Creditor / Debtor Matching",
          description:
            "Matches the largest creditor with the largest debtor and emits `min(credit, debt)` transfers repeatedly until all balances hit zero—at most `N-1` transactions.",
        },
      ],
      architectureTitle: "Architecture & REST API Summary",
      architectureGroups: [
        {
          label: "Auth & OTP",
          items: [
            "`/api/auth/*`",
            "JWT + bcryptjs",
            "Brevo SMTP OTP",
            "Google OAuth 2.0",
          ],
        },
        {
          label: "Groups & CSV Export",
          items: [
            "`/api/groups/*`",
            "`/join/:code` invites",
            "`GET /api/groups/:id/export`",
          ],
        },
        {
          label: "Expenses & Settlements",
          items: [
            "`/api/expenses/*`",
            "`/api/settlements/*`",
            "Cent-exact utils",
          ],
        },
        {
          label: "Deployment & CI",
          items: [
            "MongoDB Atlas M0",
            "Render API (`GET /api/health`)",
            "Vercel SPA (`vercel.json` rewrite)",
            "GitHub Actions CI",
          ],
        },
      ],
    },
  },
  {
    slug: "pareekhub",
    title: "PareekHub — Learning Management System",
    badge: "Case Study · Live",
    subtitle:
      "Full-Stack MERN LMS with Role-Based Access Control, Video Courses, Certification Exams & Multi-Option Checkout",
    liveUrl: "https://front-end-rosy-sigma.vercel.app",
    liveLabel: "Live App",
    repoUrl: "https://github.com/ankitpareek4955/Learning-Management-System",
    quickLinks: [
      {
        label: "Courses Catalog",
        href: "https://front-end-rosy-sigma.vercel.app/courses",
      },
      {
        label: "Free & Paid Exams",
        href: "https://front-end-rosy-sigma.vercel.app/exams",
      },
      {
        label: "Payment History",
        href: "https://front-end-rosy-sigma.vercel.app/payments",
      },
      {
        label: "Backend API",
        href: "https://learning-management-system-0027.onrender.com",
      },
    ],
    callout: {
      variant: "info",
      title: "Render Free-Tier Note",
      body: "The backend API may take ~30–50 seconds to wake up on the first request after inactivity.",
    },
    techStack: [
      "React 18",
      "Vite",
      "Redux Toolkit",
      "React Router",
      "Tailwind CSS",
      "Framer Motion",
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "Mongoose",
      "JWT",
      "Bcrypt",
      "Vercel",
      "Render",
    ],
    overview: [
      "PareekHub is a full-featured Learning Management System built on the MERN stack.",
      "Learners can browse and enroll in free or paid video courses, take timed practice tests and certification exams, and complete multi-option checkout with downloadable receipts—while trainers and admins manage courses, assessments, users, and platform revenue from a unified dashboard.",
    ],
    architectureHighlights: [
      { label: "User Roles", value: "4 RBAC Roles" },
      { label: "Video Support", value: "YouTube & Direct" },
      { label: "Assessments", value: "Timed + Certified" },
      { label: "Checkout", value: "4 Payment Modes" },
    ],
    // Real 1440x900 (2x) screenshots captured from the live deployed app.
    // Note: `/payments` requires login when unauthenticated, so `admin-payments.png`
    // showcases the featured courses homepage.
    screenshots: [
      {
        src: "/projects/pareekhub/courses.png",
        alt: "PareekHub courses catalog with search, filters, and enrollment",
        caption: "Courses Catalog with Search, Filters & Enrollment",
      },
      {
        src: "/projects/pareekhub/player.png",
        alt: "PareekHub course details, syllabus, and lesson preview",
        caption: "Course Overview, Syllabus & Lesson Preview",
      },
      {
        src: "/projects/pareekhub/exams.png",
        alt: "PareekHub free practice tests and paid certification exams",
        caption: "Timed Practice Tests, Certification Exams & Certificates",
      },
      {
        src: "/projects/pareekhub/admin-payments.png",
        alt: "PareekHub homepage hero and featured course discovery",
        caption: "Featured Courses Showcase & Platform Homepage",
      },
    ],
    featuresSubtitle:
      "Core LMS modules spanning role-based access, video delivery, timed assessments, multi-option payments, and admin controls.",
    features: [
      {
        title: "Authentication & Role-Based Access Control (RBAC)",
        icon: "lock",
        tag: "Security",
        bullets: [
          "Secure JWT + Bcrypt authentication protecting frontend and backend routes.",
          "Distinct permissions and workflows for Learner, Trainer, Examinee, and Admin roles.",
        ],
      },
      {
        title: "Course Discovery & Enrollment",
        icon: "search",
        tag: "Catalog",
        bullets: [
          "Browse, search, and filter across both free and paid courses.",
          "Structured curriculum views with smooth enrollment flows.",
        ],
      },
      {
        title: "Multi-Source Video Lesson Playback",
        icon: "play-circle",
        tag: "Learning",
        bullets: [
          "Seamless lesson playback supporting both embedded YouTube lectures and direct video streams.",
          "Organized module navigation designed for focused, distraction-free study.",
        ],
      },
      {
        title: "Practice Tests & Paid Certification Exams",
        icon: "award",
        tag: "Assessments",
        bullets: [
          "Built-in exam engine featuring countdown timers and automated scoring.",
          "Generates completion certificates for passed certification assessments.",
        ],
      },
      {
        title: "Multi-Option Checkout & Receipts",
        icon: "credit-card",
        tag: "Payments",
        bullets: [
          "Supports UPI, Credit/Debit Cards, Net Banking, and Wallets.",
          "Complete payment history (`/payments`) with downloadable transaction receipts.",
        ],
      },
      {
        title: "Admin & Trainer Management Dashboard",
        icon: "layout-dashboard",
        tag: "Operations",
        bullets: [
          "Dedicated control panel to create and manage courses, exams, and platform users.",
          "Revenue analytics and transaction monitoring via `/admin/payments`.",
        ],
      },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECT_CASE_STUDIES.find((project) => project.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return PROJECT_CASE_STUDIES.map((project) => project.slug);
}
