"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export default function LoginPage() {
  const router = useRouter();
  const { login, isLoading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      await login(email, password);
      router.push("/dashboard");
    } catch (err: any) {
      setError(err.message || "Login failed. Please try again.");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-brand-900 to-slate-950 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        <div className="mx-auto mb-8">
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-brand-600 shadow-lg shadow-brand-600/30">
              <span className="text-white font-bold">E</span>
            </div>
            <span className="text-xl font-bold text-white tracking-tight">EarnEasy</span>
          </div>
          <p className="mt-4 text-slate-400 text-sm">
            Welcome back. Sign in to access your dashboard.
          </p>
        </div>

        <Card className="bg-panel border panel-border">
          <CardHeader>
            <CardTitle className="text-brand-900">Sign in</CardTitle>
            <CardDescription>
              Enter your credentials to continue.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-5">
            {error && (
              <div className="rounded-md bg-danger/5 border border-danger/20 px-4 py-3 text-sm text-danger flex items-start gap-3">
                <span className="flex shrink-0 mt-0.5">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                </span>
                {error}
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-5">
              <Input
                label="Email address"
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoFocus
              />
              <Input
                label="Password"
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <Button
                type="submit"
                className="w-full"
                disabled={isLoading}
              >
                {isLoading ? "Signing in..." : "Sign in"}
              </Button>
            </form>
          </CardContent>

          <CardFooter className="flex flex-col items-center space-y-4 border-t panel-border">
            <p className="text-sm text-slate-600">
              Demo credentials: <span className="font-mono text-xs bg-slate-200/50 px-2 py-1 rounded text-brand-900">admin@earneasy.com</span> / <span className="font-mono text-xs bg-slate-200/50 px-2 py-1 rounded text-brand-900">admin123</span>
            </p>
            <div className="w-full flex items-center justify-center gap-4 text-sm">
              <span className="w-full border-t panel-border"></span>
              <span className="text-slate-500">Or continue with</span>
              <span className="w-full border-t panel-border"></span>
            </div>
            <div className="w-full grid grid-cols-2 gap-3">
              <Button variant="outline" className="w-full text-sm">
                Google
              </Button>
              <Button variant="outline" className="w-full text-sm">
                Apple
              </Button>
            </div>
          </CardFooter>
        </Card>

        <p className="mt-6 text-center text-sm text-slate-400">
          Don't have an account?{" "}
          <Link
            href="/register"
            className="font-medium text-brand-400 hover:text-brand-300 transition-colors"
          >
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
}
