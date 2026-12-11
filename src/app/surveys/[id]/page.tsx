"use client";

import { useState, useEffect, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";

import { useAuth } from "@/contexts/AuthContext";
import { getSurveyById, type Survey } from "@/lib/surveys";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Clock,
  Coins,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";

export default function SurveyDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { user, isLoading, surveyProgress, completeSurvey } = useAuth();

  const [survey, setSurvey] = useState<Survey | null>(null);
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const s = getSurveyById(id as string);
    setSurvey(s ?? null);
    if (!s) {
      setError("Survey not found.");
    }
  }, [id]);

  const isCompleted = !!surveyProgress?.[id as string];

  const handleChange = useCallback(
    (questionId: string, value: string | string[]) => {
      setAnswers((prev) => ({ ...prev, [questionId]: value }));
    },
    []
  );

  const isRequiredAnswered = useCallback(
    (q: { id: string; type: string; required: boolean }) => {
      if (!q.required) return true;
      const value = answers[q.id];
      if (value === undefined || value === null) return false;
      if (Array.isArray(value)) return value.length > 0;
      return String(value).trim().length > 0;
    },
    [answers]
  );

  const allRequiredAnswered = useCallback(() => {
    if (!survey) return false;
    return survey.questions.every(isRequiredAnswered);
  }, [survey, isRequiredAnswered]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!survey || !user) return;
    if (!allRequiredAnswered()) {
      setError("Please answer all required questions.");
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const answerArray = survey.questions.map((q) => ({
        questionId: q.id,
        value: answers[q.id] ?? "",
      }));

      const res = await fetch(`/api/surveys/${id}/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers: answerArray }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to submit survey.");
      }

      await completeSurvey(id as string, answerArray);
      setSubmitted(true);
    } catch (err: any) {
      setError(err.message || "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  if (isLoading || !user) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#050b1a]">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 text-brand-500 animate-spin" />
          <p className="text-slate-300">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user.isActivated) {
    return (
      <div className="flex h-screen flex-col items-center justify-center bg-[#050b1a] p-6">
        <Card className="w-full max-w-md bg-[#0f172a] border border-[#1e293b]">
          <CardHeader className="bg-transparent p-0">
            <CardTitle className="text-brand-500 text-xl font-bold tracking-tight">
              Account Activation Required
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <p className="mb-6 text-slate-300">
              Activate your account (KES 450) to take surveys.
            </p>
            <Button asChild className="w-full">
              <a href="/dashboard">Activate Account</a>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (error && !survey) {
    return (
      <div className="flex h-screen flex-col items-center justify-center bg-[#050b1a] p-6">
        <Card className="w-full max-w-md bg-[#0f172a] border border-[#1e293b]">
          <CardHeader className="bg-transparent p-0">
            <CardTitle className="text-destructive text-xl font-bold tracking-tight">
              Survey Not Found
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <p className="mb-6 text-slate-300">{error}</p>
            <Button asChild className="w-full">
              <a href="/surveys">Back to surveys</a>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#050b1a] text-slate-200">
        <nav className="sticky top-0 z-20 backdrop-blur bg-[#050b1a]/80 border-b border-[#1e293b]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex h-16 items-center justify-between">
              <div className="flex items-center gap-2">
                <Coins className="w-5 h-5 text-brand-500" />
                <span className="font-bold text-xl tracking-tight text-white">EarnEasy</span>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant="secondary">Balance: KES {user.balance}</Badge>
              </div>
            </div>
          </div>
        </nav>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Card className="max-w-md mx-auto bg-[#0f172a] border border-[#1e293b]">
            <CardHeader className="p-6 text-center">
              <div className="mx-auto w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center mb-4">
                <CheckCircle2 className="w-6 h-6 text-emerald-400" />
              </div>
              <CardTitle className="text-2xl font-bold text-white tracking-tight">
                Survey Complete!
              </CardTitle>
              <p className="mt-2 text-slate-400">
                You earned KES {survey?.reward} for completing this survey.
              </p>
            </CardHeader>
            <CardContent className="p-6">
              <Button
                asChild
                className="w-full bg-brand-500 hover:bg-brand-600"
                onClick={() => router.push("/surveys")}
              >
                <a>Back to Surveys</a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (!survey) {
    return null;
  }

  const isDone = !!surveyProgress?.[survey.id];

  return (
    <div className="min-h-screen bg-[#050b1a] text-slate-200">
      <nav className="sticky top-0 z-20 backdrop-blur bg-[#050b1a]/80 border-b border-[#1e293b]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <Button
              asChild
              variant="outline"
              size="sm"
              className="text-slate-300 hover:text-white border-[#334155] hover:border-brand-500"
              onClick={() => router.push("/surveys")}
            >
              <a>
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Surveys
              </a>
            </Button>
            <div className="flex items-center gap-3">
              <Badge variant="secondary">Balance: KES {user.balance}</Badge>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center gap-3 mb-6">
          <Badge variant="outline">{survey.category}</Badge>
          <span className="text-xs text-slate-500">·</span>
          <span className="text-xs text-slate-500">{survey.estimatedTime}</span>
          <span className="text-xs text-slate-500">·</span>
          <span className="text-xs text-brand-400 font-medium">
            Reward: KES {survey.reward}
          </span>
        </div>

        <h1 className="text-3xl font-bold text-white tracking-tight mb-2">
          {survey.title}
        </h1>
        <p className="text-slate-400 mb-8">{survey.description}</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {survey.questions.map((q) => (
            <Card key={q.id} className="bg-[#0f172a] border border-[#1e293b]">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-white">
                  {q.text}
                </CardTitle>
                {q.required && (
                  <span className="ml-2 text-xs font-medium text-brand-400">
                    Required
                  </span>
                )}
              </CardHeader>
              <CardContent className="pt-4 space-y-3">
                {q.type === "single" && (
                  <div className="space-y-2">
                    {q.options?.map((opt) => (
                      <label key={opt.id} className="flex items-start gap-3 cursor-pointer select-none group">
                        <input
                          type="radio"
                          name={q.id}
                          value={opt.id}
                          checked={answers[q.id] === opt.id}
                          onChange={() => handleChange(q.id, opt.id)}
                          className="w-4 h-4 text-brand-500 border-[#334155] bg-[#050b1a] focus:ring-brand-500"
                        />
                        <span className="text-slate-300 group-hover:text-white transition-colors">
                          {opt.text}
                        </span>
                      </label>
                    ))}
                  </div>
                )}

                {q.type === "multiple" && (
                  <div className="space-y-2">
                    {q.options?.map((opt) => (
                      <label key={opt.id} className="flex items-start gap-3 cursor-pointer select-none group">
                        <input
                          type="checkbox"
                          name={q.id}
                          value={opt.id}
                          checked={Boolean((answers[q.id] as string[] | undefined)?.includes(opt.id))}
                          onChange={(e) => {
                            const current = (answers[q.id] as string[] | undefined) ?? [];
                            const next = e.target.checked
                              ? [...current, opt.id]
                              : current.filter((i) => i !== opt.id);
                            handleChange(q.id, next);
                          }}
                          className="w-4 h-4 text-brand-500 border-[#334155] bg-[#050b1a] focus:ring-brand-500"
                        />
                        <span className="text-slate-300 group-hover:text-white transition-colors">
                          {opt.text}
                        </span>
                      </label>
                    ))}
                  </div>
                )}

                {q.type === "text" && (
                  <Input
                    id={q.id}
                    placeholder="Type your answer..."
                    value={typeof answers[q.id] === "string" ? answers[q.id] : ""}
                    onChange={(e) => handleChange(q.id, e.target.value)}
                    className="mt-2"
                  />
                )}
              </CardContent>
            </Card>
          ))}

          {error && (
            <div className="rounded-lg bg-destructive/10 border border-destructive/20 p-4 text-destructive text-sm flex items-start gap-3">
              <AlertCircle className="w-4 h-4 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex justify-end">
            <Button
              type="submit"
              disabled={submitting || isDone || !allRequiredAnswered()}
              className="bg-brand-500 hover:bg-brand-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Submitting...
                </>
              ) : isDone ? (
                "Completed"
              ) : (
                "Submit Survey"
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
