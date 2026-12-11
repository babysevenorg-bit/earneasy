"use client";

import { useState } from "react";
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

export default function KYCPage() {
  const { user, submitKyc } = useAuth();
  const [idNumber, setIdNumber] = useState(user?.idNumber || "");
  const [idFile, setIdFile] = useState<File | null>(null);
  const [selfieFile, setSelfieFile] = useState<File | null>(null);
  const [idPreview, setIdPreview] = useState<string | null>(null);
  const [selfiePreview, setSelfiePreview] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  if (!user) return null;

  const handleIdChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setIdFile(file);
    if (file) setIdPreview(URL.createObjectURL(file));
  };

  const handleSelfieChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setSelfieFile(file);
    if (file) setSelfiePreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!idNumber.trim()) {
      setError("Please enter your ID number.");
      return;
    }
    if (!idFile) {
      setError("Please upload your ID document.");
      return;
    }
    if (!selfieFile) {
      setError("Please upload a selfie photo.");
      return;
    }

    setSubmitting(true);
    try {
      // Simulate document upload + KYC submission
      await new Promise((r) => setTimeout(r, 1200));
      await submitKyc({
        idNumber: idNumber.trim(),
        idDocumentUrl: idPreview || `file://${idFile?.name}`,
        selfieUrl: selfiePreview || `file://${selfieFile?.name}`,
      });
      setSuccess("KYC submitted successfully. It is under review.");
    } catch (err: any) {
      setError(err.message || "KYC submission failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-900 text-slate-200">
      <div className="max-w-lg mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <Link href="/profile">
            <Button variant="outline" size="sm">← Back to Profile</Button>
          </Link>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold text-slate-400">Identity Verification (KYC)</CardTitle>
            <CardDescription>
              Submit your ID and a selfie so we can verify your identity and enable M-Pesa payouts.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center gap-3 mb-4">
              <Badge variant="outline" className={KYC_COLORS[user.kycStatus]}>
                {KYC_LABELS[user.kycStatus]}
              </Badge>
              {user.kycStatus === "approved" && (
                <span className="text-xs font-medium text-success">You are verified</span>
              )}
            </div>

            {user.kycStatus === "pending" && (
              <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-4">
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 text-amber-400 shrink-0 mt-0.5">⟳</div>
                  <div>
                    <div className="text-sm font-medium text-amber-400">Submission under review</div>
                    <div className="text-xs text-amber-300 mt-1">
                      Your documents are being reviewed. You will be notified once approved.
                    </div>
                  </div>
                </div>
              </div>
            )}

            {user.kycStatus === "rejected" && (
              <div className="rounded-lg border border-danger/30 bg-danger/10 p-4">
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 text-danger shrink-0 mt-0.5">⚠</div>
                  <div>
                    <div className="text-sm font-medium text-danger">Submission rejected</div>
                    <div className="text-xs text-danger/70 mt-1">
                      Please resubmit with clearer documents.
                    </div>
                  </div>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">ID Number</label>
                <Input
                  type="text"
                  value={idNumber}
                  onChange={(e) => setIdNumber(e.target.value)}
                  placeholder="e.g. 12345678"
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">ID Document (photo or scan)</label>
                <div className="flex items-center gap-3 mb-2">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleIdChange}
                    className="block w-full text-sm text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-brand-500 file:text-white hover:file:bg-brand-400"
                  />
                  {idFile && (
                    <span className="text-xs text-slate-400">{idFile.name}</span>
                  )}
                </div>
                {idPreview && (
                  <img src={idPreview} alt="ID preview" className="w-24 h-16 rounded-lg border border-panel-border object-cover" />
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Selfie</label>
                <div className="flex items-center gap-3 mb-2">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleSelfieChange}
                    className="block w-full text-sm text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-brand-500 file:text-white hover:file:bg-brand-400"
                  />
                  {selfieFile && (
                    <span className="text-xs text-slate-400">{selfieFile.name}</span>
                  )}
                </div>
                {selfiePreview && (
                  <img src={selfiePreview} alt="Selfie preview" className="w-24 h-24 rounded-full border border-panel-border object-cover" />
                )}
              </div>

              <p className="text-xs text-slate-500">
                Documents are processed securely and only used for identity verification.
              </p>

              {user.kycStatus !== "approved" && (
                <Button
                  type="submit"
                  disabled={submitting || user.kycStatus === "pending"}
                  className="w-full bg-brand-500 hover:bg-brand-400"
                >
                  {submitting ? "Submitting…" : "Submit KYC"}
                </Button>
              )}

              {error && (
                <div className="rounded-lg border border-danger/30 bg-danger/10 p-3 text-xs text-danger">{error}</div>
              )}
              {success && (
                <div className="rounded-lg border border-success/30 bg-success/10 p-3 text-xs text-success">{success}</div>
              )}
            </form>
          </CardContent>
          <CardFooter className="flex justify-between">
            <Link href="/dashboard">
              <Button variant="outline" size="sm">Back to Dashboard</Button>
            </Link>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
