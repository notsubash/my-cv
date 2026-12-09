// Scopic Software role on /cv: named products, then cross-project work.
//
// Link policy (attribution check, 2026-12-09): link a product only where the
// public record already ties it to Scopic.
// - Scopic AI Assistant, ClusterView: Scopic's own portfolio pages.
// - Codeaid: scopicsoftware.com/portfolio/codeaid-ai-interviewer, and
//   codeaid.io/terms ("created, owned, and licensed by Scopic").
// - The voice AI receptionist client: no public tie to Scopic, so it stays unnamed.
// Metrics come from the November 2026 CV and were measured on the sales assistant; do not add new ones without a source.

export type ScopicProject = {
  name: string
  /** What the product is, in the reader's words. */
  kind: string
  /** Omit when the product cannot be publicly attributed to Scopic. */
  url?: string
  /** Bare hostname, shown after the link when the page is printed. */
  host?: string
  did: string
  /** Measured outcomes on this product, shown as bullets under it. */
  results?: string[]
}

export const scopic = {
  role: 'AI/ML Engineer (remote)',
  org: 'Scopic Software',
  period: 'Oct 2024 – now',
  projects: [
    {
      name: 'Scopic AI Assistant',
      kind: 'GenAI sales assistant',
      url: 'https://scopicsoftware.com/portfolio/scopic-ai-assistant/',
      host: 'scopicsoftware.com',
      did: 'Led development: LangGraph and RAG over Qdrant, wired into Zoho CRM for intent detection, lead qualification and scoring.',
      results: [
        'Benchmarked a replacement routing classifier against GPT-4o-mini on the golden set: 88% vs 80% handler accuracy, 86% vs 77% intent accuracy, about 6× cheaper, p95 under 0.6 s against 2–3 s.',
        'Grounding improvements, measured by the evals pipeline, raised response accuracy by 20% while lowering latency and cost.',
      ],
    },
    {
      name: 'Codeaid',
      kind: 'AI interviewer platform',
      url: 'https://codeaid.io/',
      host: 'codeaid.io',
      did: 'Owned the AI service layer: question generation, grading logic, prompt engineering and the end-to-end GenAI integration behind the AI interviewer.',
    },
    {
      name: 'Voice AI receptionist',
      kind: 'Client platform, multiple deployments',
      did: 'Maintain the platform and ship new AI features, including its voice-agent layer (speech-to-text, text-to-speech, turn handling); resolve production issues.',
    },
    {
      name: 'ClusterView',
      kind: 'AI keyword clustering and rank-tracking SaaS',
      url: 'https://scopicsoftware.com/portfolio/clusterview/',
      host: 'scopicsoftware.com',
      did: 'Full-stack: backend services, schemas and migrations, subscription billing, authentication and AI keyword analysis.',
    },
  ] satisfies ScopicProject[],
  points: [
    'Contribute to the team’s evals framework for GenAI applications.',
    'R&D on audio feature extraction (pitch, pause, pace) with Parselmouth, Librosa and Praat.',
    'Scope AI projects for internal and client work into phased plans with man‑hour estimates.',
  ],
  stack: 'Python, LangGraph, LangFuse, TypeScript, Node.js, FastAPI, Docker, AWS (Lambda, Fargate, CodeBuild), GCP Cloud Run, Serverless, Redis, MySQL, CI/CD',
}
