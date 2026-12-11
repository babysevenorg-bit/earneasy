"use client";

import { useState, useEffect, useRef } from "react";

import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  MessageCircle,
  Send,
  Coins,
  Clock,
  AlertCircle,
  CheckCircle2,
  User,
} from "lucide-react";

const WELCOME_MESSAGE =
  "Hey! I'm your EarnEasy assistant. Ask me about referral levels, how to earn, or your balance — I can help you boost your earnings.";

const BOT_REPLIES: Record<string, string> = {
  balance: "Your current balance is KES {balance}. Keep referring friends to grow it!",
  referral: "You earn KES 400 per Level 1 referral, KES 200 per Level 2, and KES 100 per Level 3. Share your referral link to start earning.",
  level: "Referral levels: Level 1 (direct) = KES 400 each, Level 2 = KES 200 each, Level 3 = KES 100 each.",
  activate: "Activate your account for KES 450 to unlock surveys, chat earnings, and M-Pesa payouts.",
  payout: "Request a payout from your dashboard once you have a balance. Payouts are sent instantly to M-Pesa.",
  surveys: "Complete daily surveys in the Surveys section and get paid instantly to M-Pesa.",
  default:
    "I can help with your balance, referral levels, activation, payouts, and surveys. Just ask!",
};

function getBotReply(text: string, balance: number): string {
  const q = text.toLowerCase();
  if (q.includes("balance")) return BOT_REPLIES.balance.replace("{balance}", String(balance));
  if (q.includes("referral") || q.includes("refer")) return BOT_REPLIES.referral;
  if (q.includes("level")) return BOT_REPLIES.level;
  if (q.includes("activat")) return BOT_REPLIES.activate;
  if (q.includes("payout") || q.includes("withdraw") || q.includes("m-pesa")) return BOT_REPLIES.payout;
  if (q.includes("survey")) return BOT_REPLIES.surveys;
  return BOT_REPLIES.default;
}

interface ChatMessage {
  id: string;
  text: string;
  sender: "user" | "bot";
  time: string;
}

export default function ChatPage() {
  const { user, isLoading } = useAuth();
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: "1", text: WELCOME_MESSAGE, sender: "bot", time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#050b1a]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-full border-4 border-brand-500 border-t-transparent animate-spin" />
          <p className="text-slate-300">Loading chat...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex h-screen flex-col items-center justify-center bg-[#050b1a] p-6">
        <Card className="w-full max-w-md bg-[#0f172a] border border-[#1e293b]">
          <CardHeader className="bg-transparent p-0">
            <CardTitle className="text-brand-500 text-xl font-bold tracking-tight">Chat & Earn</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <p className="mb-6 text-slate-300">Sign in to chat with your assistant and earn.</p>
            <Button asChild className="w-full">
              <a href="/login">Sign in to chat</a>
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
            <CardTitle className="text-brand-500 text-xl font-bold tracking-tight">Account Activation Required</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <p className="mb-6 text-slate-300">Activate your account (KES 450) to unlock Chat & Earn.</p>
            <Button asChild className="w-full">
              <a href="/dashboard">Activate Account</a>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      text: input,
      sender: "user",
      time: now,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const reply = getBotReply(input, user.balance);
      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: reply,
        sender: "bot",
        time: now,
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#050b1a] text-slate-200">
      <nav className="sticky top-0 z-20 backdrop-blur bg-[#050b1a]/80 border-b border-[#1e293b]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-brand-500" />
              <span className="font-bold text-xl tracking-tight text-white">EarnEasy</span>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="secondary">Balance: KES {user.balance}</Badge>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center">
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-white tracking-tight">Chat & Earn</h1>
            <p className="mt-1 text-slate-400">Ask your assistant about earnings, referrals, and payouts.</p>
          </div>
        </div>

        <Card className="mt-8 h-[600px] flex flex-col overflow-hidden border-[#1e293b]">
          <CardHeader className="p-4 border-b border-[#1e293b]">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-brand-500" />
              <span className="font-semibold text-slate-200">Assistant</span>
              <span className="ml-auto text-xs text-slate-500">Online</span>
            </div>
          </CardHeader>
          <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 ${
                  msg.sender === "user" ? "flex-row-reverse items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm ${
                    msg.sender === "user"
                      ? "bg-brand-500 text-[#050b1a] rounded-tr-none"
                      : "bg-[#0f172a] border border-[#1e293b] text-slate-300 rounded-tl-none"
                  }`}
                >
                  <p className="leading-relaxed">{msg.text}</p>
                  <span className="text-[10px] text-slate-500 mt-1 block">{msg.time}</span>
                </div>
                {msg.sender === "bot" && (
                  <div className="w-8 h-8 rounded-full bg-brand-500/20 flex items-center justify-center text-brand-500 text-xs">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}
            {isTyping && (
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-brand-500/20 flex items-center justify-center text-brand-500 text-xs">
                  <MessageCircle className="w-4 h-4 animate-pulse" />
                </div>
                <div className="flex gap-1">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-2 h-2 rounded-full bg-slate-500 animate-bounce" style={{ animationDelay: `${i * 100}ms` }} />
                  ))}
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </CardContent>

          <div className="p-4 border-t border-[#1e293b] bg-[#0f172a]">
            <form onSubmit={handleSend} className="flex gap-2">
              <Input
                placeholder="Type a message…"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 bg-[#050b1a] border-[#1e293b] text-slate-200 placeholder-slate-500 focus:ring-brand-500"
              />
              <Button type="submit" disabled={!input.trim() || isTyping}>
                <Send className="w-4 h-4" />
              </Button>
            </form>
            <p className="mt-2 text-xs text-slate-500 text-center">
              Try asking about your <span className="text-brand-400">balance</span>, <span className="text-brand-400">referral level</span>, or <span className="text-brand-400">payouts</span>.
            </p>
          </div>
        </Card>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <Card className="p-4">
            <CardHeader>
              <CardTitle className="text-sm font-semibold">KES {user.balance}</CardTitle>
              <p className="text-xs text-slate-500">Current balance</p>
            </CardHeader>
          </Card>
          <Card className="p-4">
            <CardHeader>
              <CardTitle className="text-sm font-semibold">{user.directReferrals}</CardTitle>
              <p className="text-xs text-slate-500">Level 1 referrals</p>
            </CardHeader>
          </Card>
          <Card className="p-4">
            <CardHeader>
              <CardTitle className="text-sm font-semibold">KES {user.totalEarnings}</CardTitle>
              <p className="text-xs text-slate-500">Total earned</p>
            </CardHeader>
          </Card>
        </div>
      </div>
    </div>
  );
}
