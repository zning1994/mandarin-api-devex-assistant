import { NextResponse } from "next/server";
import { generateLlmAskResponse, isLlmConfigured } from "@/lib/llm";
import { buildMockAskResponse } from "@/lib/mockResponses";
import { retrieveDocs } from "@/lib/retrieval";
import type { AskRequest } from "@/types";

export async function POST(request: Request) {
  let body: Partial<AskRequest>;

  try {
    body = (await request.json()) as Partial<AskRequest>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const question = body.question?.trim();

  if (!question) {
    return NextResponse.json({ error: "question is required" }, { status: 400 });
  }

  const retrievedDocs = retrieveDocs(question, 3);

  if (!isLlmConfigured()) {
    return NextResponse.json(buildMockAskResponse(question, retrievedDocs));
  }

  try {
    return NextResponse.json(await generateLlmAskResponse(question, retrievedDocs));
  } catch {
    return NextResponse.json(buildMockAskResponse(question, retrievedDocs));
  }
}
