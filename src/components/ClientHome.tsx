"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/AuthContext";

const FEATURES = [
  {
    title: "Referral Levels",
    description: "Earn up to KES 400 per referral across 3 levels of your network.",
    icon: "🔗",
  },
  {
    title: "Daily Surveys",
    description: "Complete short surveys and get paid instantly to your M-Pesa.",
    icon: "📋",
  },
  {
    title: "Chat & Earn",
    description: "Chat with members and earn bonuses for active participation.",
    icon: "💬",
  },
  {
    title: "Instant Payouts",
    description: "Withdraw your earnings directly to M-Pesa with no delays.",
    icon: "💸",
  },
];

const HOW_IT_WORKS = [
  { step: 1, title: "Activate your account", description: "Pay a one-time activation fee of KES 450 to unlock earning." },
  { step: 2, title: "Share your referral link", description: "Invite friends with your unique referral code and earn per level." },
  { step: 3, title: "Complete daily surveys", description: "Answer quick surveys to boost your daily earnings." },
  { step: 4, title: "Withdraw to M-Pesa", description: "Request a payout and receive funds instantly on your phone." },
];

const REFERRAL_LEVELS = [
  { level: 1, label: "Direct Referrals", rate: "KES 400", desc: "People you invite directly" },
  { level: 2, label: "Level 2 Referrals", rate: "KES 200", desc: "Referrals of your direct referrals" },
  { level: 3, label: "Level 3 Referrals", rate: "KES 100", desc: "Third-level network referrals" },
];

const FAQS = [
  {
    q: "How do I start earning?",
    a: "Register, activate your account for KES 450, then share your referral link and complete daily surveys.",
  },
  {
    q: "How much can I earn per referral?",
    a: "Up to KES 400 per direct referral (Level 1), KES 200 for Level 2, and KES 100 for Level 3.",
  },
  {
    q: "How are payouts made?",
    a: "All earnings are paid out instantly to your registered M-Pesa number.",
  },
  {
    q: "Is phone number required?",
    a: "Phone number is optional for registration but required for M-Pesa payouts.",
  },
];

export function ClientHome() {
  const { user, login, register } = useAuth();
  const [authModal, setAuthModal] = useState<"login" | "register" | null>(null);
  const [calcAmount, setCalcAmount] = useState("0");
  const [calcResult, setCalcResult] = useState(0);

  const handleCalc = () => {
    const n = Number(calcAmount) || 0;
    setCalcResult(Math.floor(n * 400));
  };

  if (authModal === "login") {
    return <AuthForm type="login" onSwitch={() => setAuthModal("register")} onClose={() => setAuthModal(null)} />;
  }
  if (authModal === "register") {
    return <AuthForm type="register" onSwitch={() => setAuthModal("login")} onClose={() => setAuthModal(null)} />;
  }

  return (
    <div className="min-h-full flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-900/90 via-background to-brand-900/60">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="text-center md:text-left max-w-3xl md:max-w-4xl">
            <span className="inline-block px-3 py-1 rounded-full bg-brand-500/10 text-brand-400 text-xs font-semibold mb-4 border border-brand-500/20">
              Refer & Earn with M-Pesa
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
              Turn your network into <br />
              <span className="text-brand-400">real M-Pesa earnings.</span>
            </h1>
            <p className="text-slate-300 text-lg mb-8 max-w-xl leading-relaxed">
              Activate your account for KES 450, invite friends across 3 referral levels, complete daily surveys,
              and withdraw instantly to M-Pesa. Join 10,000+ members earning every day.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
              <Button size="lg" className="w-full sm:w-auto" onClick={() => setAuthModal("register")}>
                Get Started — KES 450
              </Button>
              <Button variant="outline" size="lg" className="w-full sm:w-auto" onClick={() => setAuthModal("login")}>
                Sign in
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 border-b border-panel-border bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-foreground mb-12 text-center">What you can earn from</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {FEATURES.map((f) => (
              <Card key={f.title} className="hover:border-brand-500/50 transition-colors">
                <CardHeader className="flex items-center gap-3 pb-2">
                  <span className="text-2xl">{f.icon}</span>
                  <CardTitle className="text-sm">{f.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted leading-relaxed">{f.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 bg-panel/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            <div className="lg:w-1/3 space-y-8">
              <h2 className="text-2xl font-bold text-foreground">How it works</h2>
              <p className="text-muted text-lg">Four simple steps to start earning.</p>
            </div>
            <div className="flex-1 space-y-6">
              {HOW_IT_WORKS.map((step) => (
                <div key={step.step} className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-500 flex items-center justify-center text-white font-bold text-sm">
                    {step.step}
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{step.title}</h3>
                    <p className="text-muted text-sm">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Referral levels */}
      <section className="py-16 border-b border-panel-border bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Referral Levels</h2>
              <p className="text-muted">Earn across 3 levels of your referral network.</p>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {REFERRAL_LEVELS.map((l) => (
              <Card key={l.level} className="group relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-brand-500/5 group-hover:to-brand-500/10 transition-colors" />
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-lg">{l.label}</CardTitle>
                    <Badge variant={l.level === 1 ? "success" : "default"}>{l.rate}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted text-sm">{l.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Earnings calculator */}
      <section className="py-16 bg-brand-900/30">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="bg-brand-900/50 border-brand-500/20">
            <CardHeader className="pb-4">
              <h2 className="text-2xl font-bold text-white">Earnings Calculator</h2>
              <p className="text-slate-400 text-sm">Estimate your Level 1 referral earnings</p>
            </CardHeader>
            <CardContent className="space-y-6 pt-0">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-300">Number of direct referrals</label>
                <Input
                  type="number"
                  value={calcAmount}
                  onChange={(e) => setCalcAmount(e.target.value)}
                  placeholder="e.g. 10"
                />
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-brand-500/20">
                <span className="text-lg font-semibold text-white">Estimated earnings</span>
                <span className="text-2xl font-bold text-brand-400">KES {calcResult.toLocaleString()}</span>
              </div>
              <Button onClick={handleCalc} className="w-full">
                Calculate
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-background">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-foreground mb-10 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {FAQS.map((faq, i) => (
              <div key={i} className="border border-panel-border rounded-lg overflow-hidden">
                <button
                  className="w-full flex items-center justify-between px-4 py-3 text-left text-foreground hover:bg-panel transition-colors focus:outline-none"
                >
                  <span className="text-sm font-medium">{faq.q}</span>
                  <span className="text-slate-500 text-xs">▾</span>
                </button>
                <div className="px-4 pb-3">
                  <p className="text-sm text-muted">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-b from-brand-900 to-background border-t border-panel-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to start earning?</h2>
          <p className="text-slate-300 mb-8 text-lg">Join 10,000+ members earning with M-Pesa every day.</p>
          <Button size="lg" className="bg-brand-500 hover:bg-brand-400 text-white" onClick={() => setAuthModal("register")}>
            Create your account
          </Button>
        </div>
      </section>
    </div>
  );
}

interface AuthFormProps {
  type: "login" | "register";
  onSwitch: () => void;
  onClose: () => void;
}

function AuthForm({ type, onSwitch, onClose }: AuthFormProps) {
  const { login, register } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [referralCode, setReferralCode] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (type === "login") {
      login(email, password);
    } else {
      register({ name, email, password, phone, referralCode });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <Card className="w-full max-w-md mx-auto">
        <CardHeader className="flex justify-between items-center pb-2">
          <CardTitle className="text-lg">{type === "login" ? "Sign in" : "Create account"}</CardTitle>
          <button onClick={onClose} className="text-muted hover:text-foreground">
            ✕
          </button>
        </CardHeader>
        <CardContent className="space-y-4 pb-4">
          <form onSubmit={handleSubmit}>
            {type === "register" && (
              <div className="space-y-2">
                <Input label="Full name" value={name} onChange={(e) => setName(e.target.value)} required />
                <Input
                  label="Phone number (optional)"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            )}
            <div className="space-y-2">
              <Input label="Email address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            {type === "register" && (
              <div className="space-y-2">
                <Input label="Referral code (optional)" value={referralCode} onChange={(e) => setReferralCode(e.target.value)} />
                <p className="text-xs text-muted">By continuing, you agree to our Terms of Service and Privacy Policy.</p>
              </div>
            )}
            <Button type="submit" className="w-full">
              {type === "login" ? "Sign in" : "Create account"}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="pt-2">
          <p className="text-xs text-muted text-center">
            {type === "login" ? "Don't have an account?" : "Already have an account?"}{" "}
            <button onClick={onSwitch} className="text-brand-400 hover:underline font-medium">
              {type === "login" ? "Create one" : "Sign in"}
            </button>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
