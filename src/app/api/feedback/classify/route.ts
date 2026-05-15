import { NextResponse } from "next/server";
import { classifyFeedback } from "@/lib/feedback";
import type { FeedbackClassifyRequest } from "@/types";

export async function POST(request: Request) {
  let body: Partial<FeedbackClassifyRequest>;

  try {
    body = (await request.json()) as Partial<FeedbackClassifyRequest>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (!body.question?.trim() || !body.answer?.trim() || !body.rating) {
    return NextResponse.json(
      { error: "question, answer, and rating are required" },
      { status: 400 },
    );
  }

  if (body.rating !== "helpful" && body.rating !== "not_helpful") {
    return NextResponse.json({ error: "rating must be helpful or not_helpful" }, { status: 400 });
  }

  const response = await classifyFeedback({
    question: body.question,
    answer: body.answer,
    feedback: body.feedback ?? "",
    rating: body.rating,
  });

  return NextResponse.json(response);
}
