import { NextResponse } from "next/server";
import { SurveyAnswer } from "@/contexts/AuthContext";
import { getSurveyById } from "@/lib/surveys";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const survey = getSurveyById((await params).id);
  if (!survey) {
    return NextResponse.json({ error: "Survey not found" }, { status: 404 });
  }

  const body = await req.json();
  const { answers }: { answers?: SurveyAnswer[] } = body ?? {};

  // Validate required questions are answered
  const required = survey.questions.filter((q) => q.required);
  for (const q of required) {
    const answer = answers?.find((a) => a.questionId === q.id);
    if (!answer) {
      return NextResponse.json(
        { error: `Question "${q.text}" is required` },
        { status: 400 }
      );
    }
  }

  return NextResponse.json({
    success: true,
    surveyId: survey.id,
    reward: survey.reward,
    message: "Survey submitted successfully",
  });
}
