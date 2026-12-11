import { NextResponse } from "next/server";
import { SURVEYS, getSurveyById } from "@/lib/surveys";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const survey = getSurveyById((await params).id);
  if (!survey) {
    return NextResponse.json({ error: "Survey not found" }, { status: 404 });
  }
  return NextResponse.json({ survey });
}
