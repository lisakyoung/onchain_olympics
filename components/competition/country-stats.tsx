// components/competition/country-stats.tsx
"use client";

import { Card } from "@/components/ui/card";
import { countryStats } from "@/lib/mock-data";
import { formatNumber } from "@/lib/utils";
import { Users, Trophy, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

export function CountryStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {countryStats.slice(0, 3).map((stat, index) => (
        <motion.div
          key={stat.country}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <Card glass className="relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-teal/10 rounded-full blur-2xl" />

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-lg font-serif text-offwhite">
                  {stat.name}
                </h4>
                <span className="text-2xl font-bold text-gold">
                  #{index + 1}
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 text-offwhite/60">
                    <Users className="w-4 h-4" />
                    참가자
                  </span>
                  <span className="text-offwhite font-medium">
                    {formatNumber(stat.participants)}
                  </span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 text-offwhite/60">
                    <TrendingUp className="w-4 h-4" />
                    평균 점수
                  </span>
                  <span className="text-offwhite font-medium">
                    {stat.avgScore}
                  </span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 text-offwhite/60">
                    <Trophy className="w-4 h-4" />
                    우승 횟수
                  </span>
                  <span className="text-offwhite font-medium">{stat.wins}</span>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
