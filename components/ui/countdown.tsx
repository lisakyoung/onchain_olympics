// components/ui/countdown.tsx
"use client";

import { useEffect, useState } from "react";
import { formatTime } from "../../lib/utils";

interface CountdownProps {
  targetDate: Date;
  onComplete?: () => void;
}

export function Countdown({ targetDate, onComplete }: CountdownProps) {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      const target = targetDate.getTime();
      const diff = Math.max(0, Math.floor((target - now) / 1000));

      setSeconds(diff);

      if (diff === 0 && onComplete) {
        onComplete();
      }
    }, 100);

    return () => clearInterval(interval);
  }, [targetDate, onComplete]);

  return (
    <div className="text-4xl font-mono font-bold text-gold tabular-nums">
      {formatTime(seconds)}
    </div>
  );
}
