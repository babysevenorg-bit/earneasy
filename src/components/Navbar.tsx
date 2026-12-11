"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { signOut, useAuth } from "@/contexts/AuthContext";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/surveys", label: "Surveys" },
  { href: "/chat", label: "Chat & Earn" },
  { href: "/dashboard", label: "Dashboard" },
];

export function Navbar() {
  const { user } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    signOut();
    router.push("/login");
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-panel-border bg-panel/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link
            href="/"
            className="flex items-center gap-2 font-bold text-brand-500 tracking-tight"
          >
            <span className="text-xl">💰</span>
            <span>EarnEasy</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  pathname === link.href
                    ? "text-brand-400"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-3 pl-4 border-l border-panel-border">
                <span className="text-xs text-muted">{user.name}</span>
                <button
                  onClick={handleLogout}
                  className="text-xs text-muted hover:text-white transition-colors"
                >
                  Sign out
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link href="/login" className="text-sm text-muted hover:text-white transition-colors">
                  Sign in
                </Link>
                <Link href="/register" className="text-sm font-medium text-white hover:text-brand-400 transition-colors">
                  Get started
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
