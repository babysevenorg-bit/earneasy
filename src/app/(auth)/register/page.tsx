"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export default function RegisterPage() {
  const router = useRouter();
  const { register, isLoading } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [referralCode, setReferralCode] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    try {
      await register({ name, email, password, referralCode });
      router.push("/dashboard");
    } catch (err: any) {
      setError(err.message || "Registration failed. Please try again.");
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
            Create your account and start earning.
          </p>
        </div>

        <Card className="bg-panel border panel-border">
          <CardHeader>
            <CardTitle className="text-brand-900">Create account</CardTitle>
            <CardDescription>
              Join 10,000+ members earning with M-Pesa.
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
                label="Full name"
                id="name"
                type="text"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                autoFocus
              />
              <Input
                label="Email address"
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Input
                label="Phone number (optional)"
                id="phone"
                type="tel"
                placeholder="+254 7XX XXX XXX"
                value=""
                onChange={() => {}}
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
              <Input
                label="Confirm password"
                id="confirmPassword"
                type="password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
              <Input
                label="Referral code (optional)"
                id="referralCode"
                placeholder="Enter a friend's code"
                value={referralCode}
                onChange={(e) => setReferralCode(e.target.value)}
              />
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? "Creating account..." : "Create account"}
              </Button>
            </form>
          </CardContent>

          <CardFooter className="flex flex-col items-center space-y-4 border-t panel-border">
            <p className="text-xs text-slate-600 text-center">
              By creating an account, you agree to our{" "}
              <a href="#" className="text-brand-400 hover:text-brand-300 underline underline-offset-4">
                Terms of Service
              </a>
              and{" "}
              <a href="#" className="text-brand-400 hover:text-brand-300 underline underline-offset-4">
                Privacy Policy
              </a>
              . Account activation requires a KES 450 fee.
            </p>
          </CardFooter>
        </Card>

        <p className="mt-6 text-center text-sm text-slate-400">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-medium text-brand-400 hover:text-brand-300 transition-colors"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
