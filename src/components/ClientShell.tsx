"use client";

import { Navbar } from "@/components/Navbar";
import { AuthProvider } from "@/contexts/AuthContext";

export function ClientShell({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <Navbar />
      <main className="flex-1">{children}</main>
    </AuthProvider>
  );
}
