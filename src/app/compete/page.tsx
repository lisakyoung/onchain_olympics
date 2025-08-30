// app/compete/page.tsx
"use client";

import { Navbar } from "../../../components/layout/navbar";
import { GameBoard } from "../../../components/competition/game-board";
import { Leaderboard } from "../../../components/competition/leaderboard";
import { Badge } from "../../../components/ui/badge";
import { motion } from "framer-motion";
import { Zap, Users, Trophy } from "lucide-react";

export default function CompetePage() {
  return (
    <div className="min-h-screen bg-charcoal">
      <Navbar />

      <div className="pt-24 pb-20 px-4">
        <div className="container mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <h1 className="text-4xl font-serif text-offwhite mb-4">
              실시간 경쟁
            </h1>
            <div className="flex items-center justify-center gap-4">
              <Badge variant="teal">
                <Zap className="w-3 h-3 mr-1" />
                LIVE
              </Badge>
              <span className="text-offwhite/60">
                매 60초마다 새로운 경쟁 시작
              </span>
            </div>
          </motion.div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <GameBoard />

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="grid grid-cols-3 gap-4 mt-6"
              >
                <div className="glass rounded-lg p-4 text-center">
                  <Users className="w-6 h-6 text-teal mx-auto mb-2" />
                  <div className="text-2xl font-bold text-offwhite">8,734</div>
                  <div className="text-sm text-offwhite/60">현재 참가자</div>
                </div>
                <div className="glass rounded-lg p-4 text-center">
                  <Trophy className="w-6 h-6 text-gold mx-auto mb-2" />
                  <div className="text-2xl font-bold text-offwhite">8.734</div>
                  <div className="text-sm text-offwhite/60">상금 풀 (MON)</div>
                </div>
                <div className="glass rounded-lg p-4 text-center">
                  <Zap className="w-6 h-6 text-teal mx-auto mb-2" />
                  <div className="text-2xl font-bold text-offwhite">287</div>
                  <div className="text-sm text-offwhite/60">내 순위</div>
                </div>
              </motion.div>
            </div>

            <div>
              <Leaderboard />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
