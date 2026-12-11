"use client";

import { useState } from "react";

import Link from "next/link";

import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Clock,
  Coins,
  Filter,
  LayoutList,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

const CATEGORIES = ["All", "Retail", "Technology", "Entertainment", "Travel", "Health"];

export default function ClientSurveys() {
  const { user, isLoading, surveys, surveyProgress, completeSurvey } = useAuth();
  const [category, setCategory] = useState<string>("All");
  const [completedCount, setCompletedCount] = useState(0);

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#050b1a]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-full border-4 border-brand-500 border-t-transparent animate-spin" />
          <p className="text-slate-300">Loading surveys...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex h-screen flex-col items-center justify-center bg-[#050b1a] p-6">
        <Card className="w-full max-w-md bg-[#0f172a] border border-[#1e293b]">
          <CardHeader className="bg-transparent p-0">
            <CardTitle className="text-brand-500 text-xl font-bold tracking-tight">
              Surveys
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <p className="mb-6 text-slate-300">
              Sign in to access daily paid surveys and start earning.
            </p>
            <Button asChild className="w-full">
              <a href="/login">Sign in to take surveys</a>
            </Button>
          </CardContent>
        </Card>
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
              Activate your account (KES 450) to access surveys and start earning.
            </p>
            <Button asChild className="w-full" onClick={() => {}}>
              <a href="/dashboard">Activate Account</a>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const filtered = surveys.filter((s) =>
    category === "All" ? true : s.category === category
  );
  const totalCompleted = Object.values(surveyProgress).filter(Boolean).length;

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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center">
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-white tracking-tight">Daily Surveys</h1>
            <p className="mt-1 text-slate-400">
              Complete short surveys and get paid instantly to M-Pesa.
            </p>
          </div>

          <div className="flex gap-2">
            <label className="flex items-center gap-2 text-sm text-slate-300">
              <Filter className="w-4 h-4" />
              <span>Filter by category</span>
            </label>
            <div className="flex overflow-x-auto gap-2 no-scrollbar pb-1">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                    category === cat
                      ? "border-brand-500 bg-brand-500 text-[#050b1a]"
                      : "border-[#334155] text-slate-300 hover:bg-[#1e293b]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>
              {totalCompleted} of {surveys.length} surveys completed
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm text-brand-400 font-semibold">
            <Coins className="w-4 h-4" />
            <span>Total survey earnings: KES {user.totalEarnings}</span>
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((survey) => {
            const done = !!surveyProgress[survey.id];
            return (
              <Card
                key={survey.id}
                className={`rounded-xl border transition-all hover:border-brand-500/50 ${
                  done ? "bg-emerald-500/5 border-emerald-500/30" : ""
                }`}
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg font-semibold">{survey.title}</CardTitle>
                    <Badge
                      variant={done ? "success" : "default"}
                      className={done ? "bg-emerald-500 text-[#050b1a]" : ""}
                    >
                      {done ? "Completed" : survey.category}
                    </Badge>
                  </div>
                  <p className="mt-1 text-sm text-slate-400">{survey.description}</p>
                </CardHeader>
                <CardContent className="grid grid-cols-3 gap-2 pt-4">
                  <div className="flex flex-col items-center gap-1">
                    <Clock className="w-4 h-4 text-slate-400" />
                    <span className="text-xs font-medium text-slate-300">{survey.estimatedTime}</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <Coins className="w-4 h-4 text-brand-500" />
                    <span className="text-xs font-medium text-brand-400">KES {survey.reward}</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <div className="w-4 h-4 rounded-full border border-[#334155]" />
                    <span className="text-xs text-slate-400">Start</span>
                  </div>
                </CardContent>
                <div className="p-4 pt-0">
                  {done ? (
                    <div className="flex items-center gap-2 text-emerald-400 text-sm font-medium">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Survey completed — KES {survey.reward} added</span>
                    </div>
                  ) : (
                    <Link href={`/surveys/${survey.id}`}>
                      <Button className="w-full" disabled={done}>
                        Take Survey
                      </Button>
                    </Link>
                  )}
                </div>
              </Card>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="mt-12 flex flex-col items-center justify-center py-12 text-center">
            <AlertCircle className="w-10 h-10 text-slate-500" />
            <p className="mt-3 text-slate-400">No surveys found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}
