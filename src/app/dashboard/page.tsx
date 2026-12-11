"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const LEVELS = [
  { level: 1, name: "Level 1", rate: 400, color: "bg-blue-500" },
  { level: 2, name: "Level 2", rate: 200, color: "bg-purple-500" },
  { level: 3, name: "Level 3", rate: 100, color: "bg-pink-500" },
] as const;

export default function DashboardPage() {
  const { user, activateAccount, requestPayout, logout } = useAuth();
  const router = useRouter();
  const [payoutAmount, setPayoutAmount] = useState("");
  const [payoutError, setPayoutError] = useState("");
  const [payoutSuccess, setPayoutSuccess] = useState("");

  if (!user) return null;

  const totalReferrals = user.directReferrals + user.level2Referrals + user.level3Referrals;

  const handlePayout = async (e: React.FormEvent) => {
    e.preventDefault();
    setPayoutError("");
    setPayoutSuccess("");
    const amount = parseFloat(payoutAmount);
    if (!amount || amount <= 0) {
      setPayoutError("Please enter a valid amount.");
      return;
    }
    try {
      await requestPayout(amount);
      setPayoutAmount("");
      setPayoutSuccess(`KES ${amount.toLocaleString()} payout requested via M-Pesa.`);
    } catch (err: any) {
      setPayoutError(err.message || "Payout request failed.");
    }
  };

  return (
    <div className="min-h-screen bg-brand-900 text-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">Dashboard</h1>
            <p className="text-slate-400 text-sm">
              Welcome back, <span className="text-brand-400 font-medium">{user.name}</span>
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant={user.kycStatus === "approved" ? "success" : user.kycStatus === "pending" ? "warning" : "destructive"}>
              {user.kycStatus === "approved" ? "KYC Approved" : user.kycStatus === "pending" ? "KYC Pending" : "KYC Not Submitted"}
            </Badge>
            <Badge variant="outline">
              {user.isActivated ? "Activated" : "Not activated"}
            </Badge>
            <Link href="/profile" className="text-xs font-medium text-brand-400 hover:text-brand-300 underline underline-offset-2">
              Profile
            </Link>
            <Button
              variant="outline"
              size="sm"
              onClick={logout}
              className="text-slate-300 hover:text-white border-slate-600 hover:border-brand-500"
            >
              Sign out
            </Button>
          </div>
        </div>

        {/* Activation prompt */}
        {!user.isActivated && (
          <Card className="bg-amber-500/10 border border-amber-500/30 mb-6">
            <CardContent className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="font-semibold text-white">Account not activated</span>
              </div>
              <p className="text-sm text-amber-100">
                Activate your account for KES 450 to start earning and requesting payouts.
              </p>
              <Button onClick={activateAccount} className="bg-white text-brand-900 hover:bg-amber-100">
                Activate Account — KES 450
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Stats cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold text-slate-400">Available Balance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-white">KES {user.balance.toLocaleString()}</span>
                <span className="text-sm text-slate-500">available for payout</span>
              </div>
            </CardContent>
            <CardFooter className="flex items-center justify-between">
              <span className="text-xs text-slate-500">Total earned</span>
              <span className="text-xs font-medium text-brand-400">KES {user.totalEarnings.toLocaleString()}</span>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold text-slate-400">Total Referrals</CardTitle>
            </CardHeader>
            <CardContent>
              <span className="text-3xl font-bold text-white">{totalReferrals}</span>
            </CardContent>
            <CardFooter className="grid grid-cols-3 gap-4">
              {LEVELS.map((lvl) => {
                const count = lvl.level === 1 ? user.directReferrals : lvl.level === 2 ? user.level2Referrals : user.level3Referrals;
                return (
                  <div key={lvl.level} className="text-center">
                    <div className="text-xs text-slate-500">{lvl.name}</div>
                    <div className="text-sm font-medium text-white">{count}</div>
                  </div>
                );
              })}
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold text-slate-400">Referral Level</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <span className={`px-2 py-1 rounded-full text-xs font-bold text-white ${user.level === 1 ? "bg-blue-500" : user.level === 2 ? "bg-purple-500" : "bg-pink-500"}`}>
                  Level {user.level}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-2">
                Earn up to KES {LEVELS.find(l => l.level === user.level)?.rate}/referral
              </p>
            </CardContent>
            <CardFooter className="flex items-center justify-between">
              <span className="text-xs text-slate-500">Your referral code</span>
              <span className="text-xs font-mono font-medium text-brand-400">{user.referralCode}</span>
            </CardFooter>
          </Card>
        </div>

        {/* Referral breakdown */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-sm font-semibold text-slate-400">Referral Earnings Breakdown</CardTitle>
            <CardDescription>
              Earnings across all three referral levels
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-panel-border text-slate-500">
                    <th className="pb-3 font-medium">Level</th>
                    <th className="pb-3 font-medium">Referrals</th>
                    <th className="pb-3 font-medium">Rate per referral</th>
                    <th className="pb-3 font-medium">Earnings</th>
                  </tr>
                </thead>
                <tbody>
                  {LEVELS.map((lvl) => {
                    const count = lvl.level === 1 ? user.directReferrals : lvl.level === 2 ? user.level2Referrals : user.level3Referrals;
                    const earnings = count * lvl.rate;
                    return (
                      <tr key={lvl.level} className="border-b border-panel-border/50 hover:bg-panel/50 transition-colors">
                        <td className="py-4">
                          <span className={`px-2 py-1 rounded text-xs font-bold text-white ${lvl.color}`}>{lvl.name}</span>
                        </td>
                        <td className="py-4 text-slate-300">{count}</td>
                        <td className="py-4 text-slate-300">KES {lvl.rate}</td>
                        <td className="py-4 font-medium text-brand-400">KES {earnings.toLocaleString()}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Payouts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-sm font-semibold text-slate-400">Request Payout</CardTitle>
                <CardDescription>
                  Withdraw earnings to your M-Pesa number
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              {user.isActivated && user.kycStatus === "approved" ? (
                <form onSubmit={handlePayout} className="space-y-4">
                  {payoutError && (
                    <div className="rounded-md bg-danger/5 border border-danger/20 px-4 py-3 text-sm text-danger">
                      {payoutError}
                    </div>
                  )}
                  {payoutSuccess && (
                    <div className="rounded-md bg-success/5 border border-success/20 px-4 py-3 text-sm text-success">
                      {payoutSuccess}
                    </div>
                  )}
                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-2">Amount (KES)</label>
                    <input
                      type="number"
                      min="1"
                      max={user.balance}
                      placeholder="e.g. 500"
                      value={payoutAmount}
                      onChange={(e) => setPayoutAmount(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg bg-input border border-input-border text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
                      disabled={!user.balance}
                    />
                  </div>
                  <p className="text-xs text-slate-500">
                    Max withdrawable: KES {user.balance.toLocaleString()} • Paid via M-Pesa
                  </p>
                  <Button type="submit" className="w-full" disabled={!user.balance || !user.isActivated}>
                    Request Payout
                  </Button>
                </form>
              ) : user.isActivated ? (
                <div className="text-center py-8">
                  {user.kycStatus === "pending" ? (
                    <p className="text-sm text-slate-500 mb-4">Your KYC is under review. You can request payouts once approved.</p>
                  ) : (
                    <>
                      <p className="text-sm text-slate-500 mb-4">Complete KYC verification to request payouts.</p>
                      <Button onClick={() => router.push("/kyc")} className="w-full bg-brand-500 hover:bg-brand-400 text-white">
                        Submit KYC
                      </Button>
                    </>
                  )}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-sm text-slate-500 mb-4">Activate your account to request payouts.</p>
                  <Button onClick={activateAccount} className="w-full bg-brand-500 hover:bg-brand-400 text-white">
                    Activate Account — KES 450
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold text-slate-400">Payout History</CardTitle>
            </CardHeader>
            <CardContent>
              {user.payouts.length === 0 ? (
                <div className="text-center py-8 text-slate-500 text-sm">No payouts yet.</div>
              ) : (
                <div className="space-y-4">
                  {user.payouts.map((p) => (
                    <div key={p.id} className="flex items-center justify-between p-3 rounded-lg bg-input/50 border border-panel-border/50">
                      <div>
                        <div className="text-sm font-medium text-white">M-Pesa Payout</div>
                        <div className="text-xs text-slate-500">{new Date(p.createdAt).toLocaleDateString()}</div>
                      </div>
                      <div className="text-right">
                        <div className={`text-sm font-medium ${p.status === "paid" ? "text-success" : p.status === "pending" ? "text-warning" : "text-danger"}`}>
                          KES {p.amount.toLocaleString()}
                        </div>
                        <Badge variant={p.status === "paid" ? "success" : p.status === "pending" ? "warning" : "destructive"}>
                          {p.status.charAt(0).toUpperCase() + p.status.slice(1)}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Referral link */}
        <Card className="mt-8">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Your referral link</span>
                <span className="text-xs font-mono text-slate-300">earneasy.com/r/{user.referralCode}</span>
              </div>
              <div className="flex w-full sm:w-auto items-center gap-2">
                <input
                  type="text"
                  value={`earneasy.com/r/${user.referralCode}`}
                  readOnly
                  className="flex-1 px-4 py-3 rounded-lg bg-input border border-input-border text-slate-200 text-sm font-mono"
                />
                <Button variant="outline" size="sm">Copy</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

}
