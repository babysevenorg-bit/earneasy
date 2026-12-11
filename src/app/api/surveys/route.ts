import { NextResponse } from "next/server";
import { SURVEYS } from "@/lib/surveys";

export async function GET() {
  // Return survey summaries (without full questions) for the listing page
  const summaries = SURVEYS.map((s) => ({
    id: s.id,
    title: s.title,
    description: s.description,
    reward: s.reward,
    category: s.category,
    estimatedTime: s.estimatedTime,
    questionCount: s.questions.length,
  }));
  return NextResponse.json({ surveys: summaries });
}
