// lib/mock-data.ts
export interface Competition {
  id: string;
  name: string;
  type: "typing" | "reaction" | "math" | "pattern";
  startTime: Date;
  duration: number;
  participants: number;
  prizePool: number;
}

export interface LeaderboardEntry {
  rank: number;
  username: string;
  country: string;
  score: number;
  reward: number;
}

export const mockCompetitions: Competition[] = [
  {
    id: "1",
    name: "타이핑 스프린트",
    type: "typing",
    startTime: new Date(Date.now() + 45000),
    duration: 60,
    participants: 8734,
    prizePool: 8.734,
  },
  {
    id: "2",
    name: "반응속도 챌린지",
    type: "reaction",
    startTime: new Date(Date.now() + 165000),
    duration: 60,
    participants: 5421,
    prizePool: 5.421,
  },
];

export const mockLeaderboard: LeaderboardEntry[] = [
  { rank: 1, username: "SpeedDemon", country: "KR", score: 145, reward: 2.5 },
  {
    rank: 2,
    username: "LightningFast",
    country: "JP",
    score: 142,
    reward: 1.5,
  },
  { rank: 3, username: "QuickSilver", country: "US", score: 139, reward: 1.0 },
  { rank: 4, username: "FlashGordon", country: "UK", score: 138, reward: 0.8 },
  { rank: 5, username: "RapidFire", country: "DE", score: 136, reward: 0.5 },
];

export const countryStats = [
  {
    country: "KR",
    name: "대한민국",
    participants: 12453,
    avgScore: 124,
    wins: 287,
  },
  {
    country: "JP",
    name: "일본",
    participants: 10234,
    avgScore: 121,
    wins: 234,
  },
  { country: "US", name: "미국", participants: 8932, avgScore: 118, wins: 198 },
  {
    country: "CN",
    name: "중국",
    participants: 15234,
    avgScore: 122,
    wins: 312,
  },
  { country: "DE", name: "독일", participants: 6234, avgScore: 119, wins: 145 },
];
