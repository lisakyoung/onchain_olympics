// app/page.tsx
"use client";

import { Navbar } from "../../components/layout/navbar";
import { Button } from "../../components/ui/button";
import { Card } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Leaderboard } from "../../components/competition/leaderboard";
import { CountryStats } from "../../components/competition/country-stats";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Zap,
  Globe,
  Trophy,
  Clock,
  Shield,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-charcoal">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gold/10 via-transparent to-teal/10" />

        <div className="container mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <Badge variant="gold" className="mb-4">
              <Sparkles className="w-3 h-3 mr-1" />
              Powered by Monad
            </Badge>

            <h1 className="text-5xl md:text-7xl font-serif text-offwhite mb-6 leading-tight">
              매 60초마다 시작되는
              <span className="block text-gold">글로벌 경쟁</span>
            </h1>

            <p className="text-xl text-offwhite/80 mb-8 max-w-2xl mx-auto">
              전 세계 누구나 참여할 수 있는 실시간 온체인 경쟁 플랫폼. 타이핑,
              반응속도, 퍼즐 등 다양한 종목에서 경쟁하고 즉시 보상받으세요.
            </p>

            <div className="flex gap-4 justify-center">
              <Link href="/compete">
                <Button variant="gold" size="lg">
                  지금 경쟁 참여
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Button variant="outline" size="lg">
                작동 원리 보기
              </Button>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-center"
              >
                <div className="text-3xl font-bold text-gold">10,000+</div>
                <div className="text-sm text-offwhite/60">TPS</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-center"
              >
                <div className="text-3xl font-bold text-gold">0.8초</div>
                <div className="text-sm text-offwhite/60">최종성</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-center"
              >
                <div className="text-3xl font-bold text-gold">$0.001</div>
                <div className="text-sm text-offwhite/60">참가비</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-offwhite mb-4">
              왜 OnChain Olympics인가?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Card glass className="h-full">
                <Clock className="w-12 h-12 text-gold mb-4" />
                <h3 className="text-xl font-serif text-offwhite mb-2">
                  초단기 경쟁
                </h3>
                <p className="text-offwhite/60">
                  매 60초마다 새로운 경쟁이 시작됩니다. 언제든 참여하고 2분 안에
                  결과를 확인하세요.
                </p>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <Card glass className="h-full">
                <Shield className="w-12 h-12 text-gold mb-4" />
                <h3 className="text-xl font-serif text-offwhite mb-2">
                  완전한 투명성
                </h3>
                <p className="text-offwhite/60">
                  모든 경쟁 결과는 블록체인에 기록되어 조작이 불가능합니다.
                  공정한 경쟁을 보장합니다.
                </p>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Card glass className="h-full">
                <Zap className="w-12 h-12 text-gold mb-4" />
                <h3 className="text-xl font-serif text-offwhite mb-2">
                  즉시 보상
                </h3>
                <p className="text-offwhite/60">
                  Monad의 0.8초 최종성으로 경쟁이 끝나자마자 상금이 지갑에
                  입금됩니다.
                </p>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Live Stats */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent to-white/5">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-offwhite mb-4">
              실시간 현황
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Leaderboard />

            <div className="space-y-6">
              <h3 className="text-xl font-serif text-offwhite">국가별 순위</h3>
              <CountryStats />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <Card
            glass
            className="text-center py-12 px-8 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-gold/20 to-teal/20" />

            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-serif text-offwhite mb-4">
                지금 바로 경쟁에 참여하세요
              </h2>
              <p className="text-xl text-offwhite/80 mb-8 max-w-2xl mx-auto">
                다음 경쟁까지 45초 남았습니다. 전 세계 8,734명이 대기 중입니다.
              </p>
              <Link href="/compete">
                <Button variant="gold" size="lg">
                  경쟁 참여하기
                  <Trophy className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
