// components/competition/leaderboard.tsx
"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Medal, Award } from "lucide-react";
import { mockLeaderboard } from "@/lib/mock-data";
import { motion } from "framer-motion";

const rankIcons = [Trophy, Medal, Award];

export function Leaderboard() {
  return (
    <Card glass>
      <h3 className="text-xl font-serif text-offwhite mb-4">실시간 리더보드</h3>

      <div className="space-y-2">
        {mockLeaderboard.map((entry, index) => {
          const Icon = rankIcons[index] || null;

          return (
            <motion.div
              key={entry.rank}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 text-center">
                  {Icon ? (
                    <Icon
                      className={`w-5 h-5 ${index === 0 ? "text-gold" : index === 1 ? "text-gray-400" : "text-orange-600"}`}
                    />
                  ) : (
                    <span className="text-offwhite/60">{entry.rank}</span>
                  )}
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-offwhite">
                      {entry.username}
                    </span>
                    <Badge variant="default">{entry.country}</Badge>
                  </div>
                  <div className="text-sm text-offwhite/60">
                    {entry.score} WPM
                  </div>
                </div>
              </div>

              <div className="text-right">
                <div className="text-gold font-medium">+{entry.reward} MON</div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </Card>
  );
}
