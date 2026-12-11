"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Survey, SurveyQuestion, SURVEYS } from "@/lib/surveys";

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  referralCode: string;
  referredBy?: string;
  balance: number;
  totalEarnings: number;
  level: number;
  directReferrals: number;
  level2Referrals: number;
  level3Referrals: number;
  isActivated: boolean;
  activatedAt?: string;
  kycStatus: "none" | "pending" | "approved" | "rejected";
  idNumber?: string;
  idDocumentUrl?: string;
  selfieUrl?: string;
  verifiedAt?: string;
  payouts: Payout[];
}

export interface Payout {
  id: string;
  amount: number;
  status: "pending" | "paid" | "failed";
  method: string;
  createdAt: string;
}

export interface ReferralEarnings {
  level: number;
  count: number;
  earnings: number;
}

interface SurveyProgress {
  [surveyId: string]: boolean;
}

export interface SurveyAnswer {
  questionId: string;
  value: string | string[];
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
  activateAccount: () => Promise<void>;
  requestPayout: (amount: number) => Promise<void>;
  surveys: Survey[];
  surveyProgress: SurveyProgress;
  completeSurvey: (surveyId: string, answers?: SurveyAnswer[]) => Promise<void>;
  submitKyc: (data: { idNumber: string; idDocumentUrl?: string; selfieUrl?: string }) => Promise<void>;
}

interface RegisterData {
  name: string;
  email: string;
  phone?: string;
  password: string;
  referralCode?: string;
}

const DEMO_USERS: Record<string, { password: string; user: User }> = {
  "admin@earneasy.com": {
    password: "admin123",
    user: {
      id: "usr_001",
      name: "Admin User",
      email: "admin@earneasy.com",
      phone: "+254700000000",
      referralCode: "EASY123",
      balance: 1250,
      totalEarnings: 4850,
      level: 3,
      directReferrals: 12,
      level2Referrals: 34,
      level3Referrals: 56,
      isActivated: true,
      activatedAt: "2026-11-01T10:00:00Z",
      kycStatus: "approved",
      idNumber: "12345678",
      idDocumentUrl: "/docs/id_usr_001.pdf",
      selfieUrl: "/docs/selfie_usr_001.jpg",
      verifiedAt: "2026-11-01T11:00:00Z",
      payouts: [
        { id: "pay_001", amount: 2000, status: "paid", method: "M-Pesa", createdAt: "2026-11-15T14:30:00Z" },
        { id: "pay_002", amount: 1500, status: "paid", method: "M-Pesa", createdAt: "2026-11-30T09:15:00Z" },
        { id: "pay_003", amount: 500, status: "pending", method: "M-Pesa", createdAt: "2026-12-05T16:45:00Z" },
      ],
    },
  },
};

const STORAGE_KEY = "earneasy_auth";


const emptyUser: User = {
  id: "",
  name: "",
  email: "",
  referralCode: "",
  balance: 0,
  totalEarnings: 0,
  level: 1,
  directReferrals: 0,
  level2Referrals: 0,
  level3Referrals: 0,
  isActivated: false,
  kycStatus: "none",
  payouts: [],
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [surveys, setSurveys] = useState<Survey[]>(SURVEYS);
  const [surveyProgress, setSurveyProgress] = useState<SurveyProgress>({});
  const router = useRouter();

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const u = JSON.parse(saved);
        setUser(u);
        document.cookie = `earneasy_auth=${u.id}; path=/; max-age=${7 * 24 * 60 * 60}; SameSite=Lax`;
      } catch {
        localStorage.removeItem(STORAGE_KEY);
        document.cookie = "earneasy_auth=; path=/; max-age=0";
      }
    }
    setIsLoading(false);
  }, []);

  const persist = useCallback((u: User | null) => {
    if (u) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
      document.cookie = `earneasy_auth=${u.id}; path=/; max-age=${7 * 24 * 60 * 60}; SameSite=Lax`;
    } else {
      localStorage.removeItem(STORAGE_KEY);
      document.cookie = "earneasy_auth=; path=/; max-age=0";
    }
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    setIsLoading(true);
    // Simulate network delay
    await new Promise((r) => setTimeout(r, 800));
    const record = DEMO_USERS[email.toLowerCase()];
    if (!record || record.password !== password) {
      setIsLoading(false);
      throw new Error("Invalid credentials");
    }
    setUser(record.user);
    persist(record.user);
    router.push("/dashboard");
    setIsLoading(false);
  }, [persist, router]);

  const register = useCallback(async (data: RegisterData) => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    if (DEMO_USERS[data.email.toLowerCase()]) {
      setIsLoading(false);
      throw new Error("An account with this email already exists");
    }
    const newUser: User = {
      id: "usr_" + Math.random().toString(36).slice(2, 9),
      name: data.name,
      email: data.email,
      phone: data.phone,
      referralCode: data.name
        .split(" ")
        .map((p) => p[0])
        .join("")
        .toUpperCase() + Math.floor(Math.random() * 900 + 100),
      referredBy: data.referralCode || undefined,
      balance: 0,
      totalEarnings: 0,
      level: 1,
      directReferrals: 0,
      level2Referrals: 0,
      level3Referrals: 0,
      isActivated: false,
      kycStatus: "none",
      payouts: [],
    };
    setUser(newUser);
    persist(newUser);
    router.push("/dashboard");
    setIsLoading(false);
  }, [persist, router]);

  const logout = useCallback(() => {
    setUser(null);
    persist(null);
    router.push("/login");
  }, [persist, router]);

  const activateAccount = useCallback(async () => {
    if (!user) throw new Error("Not authenticated");
    await new Promise((r) => setTimeout(r, 600));
    const updated: User = { ...user, isActivated: true, activatedAt: new Date().toISOString() };
    setUser(updated);
    persist(updated);
  }, [user, persist]);

  const requestPayout = useCallback(async (amount: number) => {
    if (!user) throw new Error("Not authenticated");
    if (!user.isActivated) throw new Error("Account must be activated first");
    if (user.kycStatus !== "approved") throw new Error("KYC must be approved before requesting a payout");
    if (amount > user.balance) throw new Error("Insufficient balance");
    await new Promise((r) => setTimeout(r, 600));
    const payout: Payout = {
      id: "pay_" + Math.random().toString(36).slice(2, 9),
      amount,
      status: "pending",
      method: "M-Pesa",
      createdAt: new Date().toISOString(),
    };
    const updated: User = {
      ...user,
      balance: user.balance - amount,
      payouts: [payout, ...user.payouts],
    };
    setUser(updated);
    persist(updated);
  }, [user, persist]);

  const completeSurvey = useCallback(async (surveyId: string, answers: SurveyAnswer[] = []) => {
    if (!user) throw new Error("Not authenticated");
    if (!user.isActivated) throw new Error("Account must be activated first");
    const survey = SURVEYS.find((s) => s.id === surveyId);
    if (!survey) throw new Error("Survey not found");
    if (surveyProgress[surveyId]) throw new Error("Survey already completed");

    // Validate required questions are answered
    const required = survey.questions.filter((q) => q.required);
    for (const q of required) {
      const answer = answers.find((a) => a.questionId === q.id);
      if (!answer) throw new Error(`Question "${q.text}" is required`);
    }

    await new Promise((r) => setTimeout(r, 500));
    setSurveyProgress((prev) => ({ ...prev, [surveyId]: true }));
    const updated: User = {
      ...user,
      balance: user.balance + survey.reward,
      totalEarnings: user.totalEarnings + survey.reward,
    };
    setUser(updated);
    persist(updated);
  }, [user, surveyProgress, persist]);

  const submitKyc = useCallback(async (data: { idNumber: string; idDocumentUrl?: string; selfieUrl?: string }) => {
    if (!user) throw new Error("Not authenticated");
    if (user.kycStatus === "pending") throw new Error("KYC already submitted, awaiting review");
    await new Promise((r) => setTimeout(r, 800));
    const updated: User = {
      ...user,
      kycStatus: "pending",
      idNumber: data.idNumber,
      idDocumentUrl: data.idDocumentUrl,
      selfieUrl: data.selfieUrl,
    };
    setUser(updated);
    persist(updated);
  }, [user, persist]);

  const value: AuthContextType = {
    user,
    isLoading,
    login,
    register,
    logout,
    activateAccount,
    requestPayout,
    surveys,
    surveyProgress,
    completeSurvey,
    submitKyc,
  };

  return (
    <AuthContext.Provider value={value}>
      {!isLoading && children}
    </AuthContext.Provider>
  );
}

const AuthContext = createContext<AuthContextType | null>(null);

export function signOut() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  ctx.logout();
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}