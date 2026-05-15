export type FeedbackRating = "helpful" | "not_helpful";

export type FeedbackCategory =
  | "documentation_issue"
  | "product_issue"
  | "sample_code_issue"
  | "unclear_question"
  | "other";

export type FeedbackSeverity = "low" | "medium" | "high";

export type SuggestedOwner =
  | "docs_owner"
  | "product_manager"
  | "developer_support"
  | "engineering";

export type ResponseMode = "llm" | "mock";

export type MockDoc = {
  id: string;
  title: string;
  category: string;
  summary: string;
  endpoint?: string;
  tags: string[];
  content: string;
};

export type RetrievedDoc = MockDoc & {
  score: number;
  reason: string;
};

export type DocReference = {
  id: string;
  title: string;
  reason: string;
};

export type CodeExamples = {
  curl: string;
  python: string;
  nodejs: string;
};

export type AskRequest = {
  question: string;
};

export type AskResponse = {
  answer: string;
  docReferences: DocReference[];
  codeExamples: CodeExamples;
  commonMistakes: string[];
  retrievedDocs: RetrievedDoc[];
  mode: ResponseMode;
};

export type FeedbackClassifyRequest = {
  question: string;
  answer: string;
  feedback: string;
  rating: FeedbackRating;
};

export type FeedbackClassifyResponse = {
  category: FeedbackCategory;
  severity: FeedbackSeverity;
  summary: string;
  suggestedOwner: SuggestedOwner;
  recommendedAction: string;
  mode: ResponseMode;
};
