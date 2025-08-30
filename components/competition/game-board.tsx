// components/competition/game-board.tsx
"use client";

import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Countdown } from "@/components/ui/countdown";
import { Timer, Users, Trophy, Zap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function GameBoard() {
  const [gameState, setGameState] = useState<
    "waiting" | "playing" | "finished"
  >("waiting");
  const [score, setScore] = useState(0);
  const [inputValue, setInputValue] = useState("");
  const [targetText] = useState("블록체인의 미래는 실시간 경쟁에 있다");
  const [startTime, setStartTime] = useState<Date | null>(null);

  useEffect(() => {
    setStartTime(new Date(Date.now() + 10000));
  }, []);

  const handleStart = () => {
    setGameState("playing");
    setTimeout(() => {
      setGameState("finished");
    }, 30000);
  };

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);

    if (value === targetText) {
      setScore(score + 100);
      setInputValue("");
    }
  };

  return (
    <Card glass className="relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-gold/20 rounded-full blur-3xl" />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-serif text-offwhite mb-1">
              타이핑 스프린트
            </h3>
            <div className="flex items-center gap-4 text-sm text-offwhite/60">
              <span className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                8,734명 참가
              </span>
              <span className="flex items-center gap-1">
                <Trophy className="w-4 h-4" />
                8.734 MON
              </span>
            </div>
          </div>

          <Badge variant="teal" className="text-lg px-4 py-2">
            <Timer className="w-4 h-4 mr-2" />
            {startTime && (
              <Countdown targetDate={startTime} onComplete={handleStart} />
            )}
          </Badge>
        </div>

        <AnimatePresence mode="wait">
          {gameState === "waiting" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-12"
            >
              <Zap className="w-16 h-16 text-gold mx-auto mb-4" />
              <p className="text-offwhite/60 mb-4">경쟁이 곧 시작됩니다</p>
              <Button variant="gold" onClick={handleStart}>
                연습 모드 시작
              </Button>
            </motion.div>
          )}

          {gameState === "playing" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <div className="mb-4 p-4 bg-white/5 rounded-lg">
                <p className="text-lg text-offwhite mb-2">{targetText}</p>
              </div>

              <input
                type="text"
                value={inputValue}
                onChange={handleInput}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-offwhite placeholder:text-offwhite/40 focus:outline-none focus:ring-2 focus:ring-gold/50"
                placeholder="위 문장을 입력하세요..."
                autoFocus
              />

              <div className="mt-4 flex justify-between">
                <span className="text-offwhite/60">현재 점수</span>
                <span className="text-2xl font-bold text-gold">{score}</span>
              </div>
            </motion.div>
          )}

          {gameState === "finished" && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8"
            >
              <Trophy className="w-16 h-16 text-gold mx-auto mb-4" />
              <h4 className="text-2xl font-serif text-offwhite mb-2">
                경쟁 종료!
              </h4>
              <p className="text-3xl font-bold text-gold mb-1">{score}점</p>
              <p className="text-offwhite/60 mb-4">전체 287위 (상위 3.3%)</p>
              <p className="text-lg text-teal">+0.003 MON 획득</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Card>
  );
}
