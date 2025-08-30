// components/layout/navbar.tsx
"use client";

import { Button } from "@/components/ui/button";
import { Trophy, Timer, Globe } from "lucide-react";
import Link from "next/link";

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <Trophy className="w-6 h-6 text-gold" />
            <span className="font-serif text-xl text-offwhite">
              OnChain Olympics
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link
              href="/compete"
              className="text-offwhite/80 hover:text-offwhite transition-colors"
            >
              경쟁하기
            </Link>
            <Link
              href="#leaderboard"
              className="text-offwhite/80 hover:text-offwhite transition-colors"
            >
              리더보드
            </Link>
            <Link
              href="#countries"
              className="text-offwhite/80 hover:text-offwhite transition-colors"
            >
              국가 순위
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm">
              <Globe className="w-4 h-4 mr-2" />
              KR
            </Button>
            <Button variant="gold" size="sm">
              지갑 연결
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
