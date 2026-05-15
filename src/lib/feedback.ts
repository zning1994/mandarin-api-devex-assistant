import type { FeedbackClassifyRequest, FeedbackClassifyResponse } from "@/types";
import { classifyFeedbackWithLlm, isLlmConfigured } from "@/lib/llm";
import { classifyFeedbackWithRules } from "@/lib/mockResponses";

export async function classifyFeedback(
  request: FeedbackClassifyRequest,
): Promise<FeedbackClassifyResponse> {
  if (!isLlmConfigured()) {
    return classifyFeedbackWithRules(request);
  }

  try {
    return await classifyFeedbackWithLlm(request);
  } catch {
    return classifyFeedbackWithRules(request);
  }
}
