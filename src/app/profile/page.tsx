"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

const KYC_LABELS: Record<string, string> = {
  none: "Not submitted",
  pending: "Under review",
  approved: "Approved",
  rejected: "Rejected",
};

const KYC_COLORS: Record<string, string> = {
  none: "text-slate-400 border-slate-600",
  pending: "text-amber-400 border-amber-500/30 bg-amber-500/10",
  approved: "text-success border-success/30 bg-success/10",
  rejected: "text-danger border-danger/30 bg-danger/10",
};

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) router.push("/login");
  }, [user, router]);

  if (!user) return null;

  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone || "");
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaveMessage("");
    // Simulate a profile update
    await new Promise((r) => setTimeout(r, 600));
    setSaving(false);
    setSaveMessage("Profile updated successfully.");
  };

  return (
    <div className="min-h-screen bg-brand-900 text-slate-200">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white">Profile</h1>
            <p className="text-slate-400 text-sm">Manage your account details.</p>
          </div>
          <Link href="/dashboard">
            <Button variant="outline" size="sm">← Back to Dashboard</Button>
          </Link>
        </div>

        {/* Profile info card */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-sm font-semibold text-slate-400">Account</CardTitle>
            <CardDescription>Your personal details and referral info.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 rounded-lg bg-input/50 border border-panel-border/50">
                <div className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">Full name</div>
                <div className="text-base font-medium text-white">{user.name}</div>
              </div>
              <div className="p-4 rounded-lg bg-input/50 border border-panel-border/50">
                <div className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">Email</div>
                <div className="text-base font-medium text-white">{user.email}</div>
              </div>
              <div className="p-4 rounded-lg bg-input/50 border border-panel-border/50">
                <div className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">Phone number</div>
                <div className="text-base font-medium text-white">{user.phone || "Not provided"}</div>
              </div>
              <div className="p-4 rounded-lg bg-input/50 border border-panel-border/50">
                <div className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">Referral code</div>
                <div className="text-base font-mono font-medium text-brand-400">{user.referralCode}</div>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 rounded-lg bg-input/50 border border-panel-border/50">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-brand-500/20 border border-brand-500/40 flex items-center justify-center text-xs font-bold text-brand-400">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div className="text-sm font-medium text-white">Referral link</div>
                  <div className="text-xs text-slate-500 truncate max-w-xs">earneasy.com/r/{user.referralCode}</div>
                </div>
              </div>
              <Button variant="outline" size="sm">Copy</Button>
            </div>
          </CardContent>
        </Card>

        {/* Earnings summary */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-sm font-semibold text-slate-400">Earnings</CardTitle>
            <CardDescription>Your current balance and lifetime earnings.</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 rounded-lg bg-input/50 border border-panel-border/50">
              <div className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">Available balance</div>
              <div className="text-2xl font-bold text-white">KES {user.balance.toLocaleString()}</div>
            </div>
            <div className="p-4 rounded-lg bg-input/50 border border-panel-border/50">
              <div className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">Total earned</div>
              <div className="text-2xl font-bold text-white">KES {user.totalEarnings.toLocaleString()}</div>
            </div>
          </CardContent>
        </Card>

        {/* KYC status */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-sm font-semibold text-slate-400">Identity verification (KYC)</CardTitle>
            <CardDescription>Verify your identity to unlock M-Pesa payouts.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Badge variant="outline" className={KYC_COLORS[user.kycStatus]}>
                  {KYC_LABELS[user.kycStatus]}
                </Badge>
                {user.idNumber && (
                  <span className="text-xs text-slate-500 font-mono">ID: {user.idNumber}</span>
                )}
              </div>
              <Link href="/kyc">
                <Button size="sm" className={user.kycStatus === "approved" ? "opacity-50 pointer-events-none" : ""}>
                  {user.kycStatus === "approved" ? "Verified" : "Submit KYC"}
                </Button>
              </Link>
            </div>
            {user.kycStatus === "rejected" && (
              <div className="text-xs text-danger bg-danger/10 border border-danger/30 rounded-lg p-3">
                Your KYC submission was rejected. Please resubmit with clear documents.
              </div>
            )}
            {user.kycStatus === "pending" && (
              <div className="text-xs text-amber-400 bg-amber-500/10 border border-amber-500/30 rounded-lg p-3">
                Your KYC submission is under review. We will notify you once it is approved.
              </div>
            )}
          </CardContent>
        </Card>

        {/* Editable profile form */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold text-slate-400">Edit details</CardTitle>
            <CardDescription>Update your contact information.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Full name</label>
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Email</label>
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Phone number</label>
                <Input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+254 7xx xxx xxx"
                  className="w-full"
                />
              </div>
              <div className="pt-2">
                <Button type="submit" disabled={saving} className="w-full bg-brand-500 hover:bg-brand-400">
                  {saving ? "Saving…" : "Save changes"}
                </Button>
              </div>
              {saveMessage && (
                <div className="text-xs text-success bg-success/10 border border-success/30 rounded-lg p-3">
                  {saveMessage}
                </div>
              )}
            </form>
          </CardContent>
          <CardFooter className="flex justify-end">
            <Button variant="destructive" onClick={logout} className="ml-auto">
              Sign out
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
