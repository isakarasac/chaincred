"use client";

import { motion } from "framer-motion";
import { Trophy, Award, TrendingUp } from "lucide-react";
import Image from "next/image";

// Mock leaderboard data
const leaderboardData = [
  {
    rank: 1,
    handle: "@suimaster",
    avatar: "🏆",
    trustScore: 9850,
    suiPoints: 12400,
    verified: true,
  },
  {
    rank: 2,
    handle: "@cryptodev",
    avatar: "🚀",
    trustScore: 8920,
    suiPoints: 11200,
    verified: true,
  },
  {
    rank: 3,
    handle: "@web3builder",
    avatar: "⚡",
    trustScore: 8450,
    suiPoints: 10800,
    verified: true,
  },
  {
    rank: 4,
    handle: "@defiking",
    avatar: "💎",
    trustScore: 7890,
    suiPoints: 9600,
    verified: true,
  },
  {
    rank: 5,
    handle: "@nftartist",
    avatar: "🎨",
    trustScore: 7320,
    suiPoints: 8900,
    verified: false,
  },
];

const getRankColor = (rank: number) => {
  switch (rank) {
    case 1:
      return "text-yellow-400";
    case 2:
      return "text-gray-300";
    case 3:
      return "text-orange-400";
    default:
      return "text-gray-400";
  }
};

const getRankBadge = (rank: number) => {
  switch (rank) {
    case 1:
      return "🥇";
    case 2:
      return "🥈";
    case 3:
      return "🥉";
    default:
      return `#${rank}`;
  }
};

export default function LeaderboardSection() {
  return (
    <section id="leaderboard" className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center space-x-2 glass px-6 py-3 rounded-full mb-6">
            <Trophy className="w-5 h-5 text-yellow-400" />
            <span className="text-sm">Top Performers</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Leaderboard</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Top verified profiles on the Sui blockchain
          </p>
        </motion.div>

        {/* Leaderboard Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-strong rounded-3xl p-6 md:p-8"
        >
          {/* Table Header */}
          <div className="hidden md:grid grid-cols-12 gap-4 pb-4 border-b border-white/10 text-sm text-gray-400 font-medium">
            <div className="col-span-1">Rank</div>
            <div className="col-span-5">Profile</div>
            <div className="col-span-3 text-center">Trust Score</div>
            <div className="col-span-3 text-center">Sui Points</div>
          </div>

          {/* Leaderboard Entries */}
          <div className="space-y-3 mt-4">
            {leaderboardData.map((entry, index) => (
              <motion.div
                key={entry.rank}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="glass hover:glass-strong rounded-xl p-4 transition-all hover:scale-[1.02] cursor-pointer"
              >
                <div className="grid grid-cols-12 gap-4 items-center">
                  {/* Rank */}
                  <div className="col-span-2 md:col-span-1">
                    <div
                      className={`text-2xl md:text-xl font-bold ${getRankColor(
                        entry.rank
                      )}`}
                    >
                      {getRankBadge(entry.rank)}
                    </div>
                  </div>

                  {/* Profile */}
                  <div className="col-span-10 md:col-span-5 flex items-center space-x-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-sui-blue to-sui-light flex items-center justify-center text-2xl">
                      {entry.avatar}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-lg">
                          {entry.handle}
                        </span>
                        {entry.verified && (
                          <Award className="w-4 h-4 text-sui-blue" />
                        )}
                      </div>
                      <div className="text-sm text-gray-400 md:hidden">
                        TS: {entry.trustScore.toLocaleString()} | SP:{" "}
                        {entry.suiPoints.toLocaleString()}
                      </div>
                    </div>
                  </div>

                  {/* Trust Score */}
                  <div className="hidden md:block col-span-3 text-center">
                    <div className="flex items-center justify-center space-x-1">
                      <TrendingUp className="w-4 h-4 text-green-400" />
                      <span className="font-bold text-sui-blue">
                        {entry.trustScore.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  {/* Sui Points */}
                  <div className="hidden md:block col-span-3 text-center">
                    <div className="font-bold text-yellow-400">
                      ⚡ {entry.suiPoints.toLocaleString()}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* View All Button */}
          <div className="text-center mt-8">
            <button className="btn-secondary">
              View Full Leaderboard
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

