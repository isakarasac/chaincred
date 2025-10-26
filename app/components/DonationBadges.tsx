"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Heart, Trees, Award } from "lucide-react";

interface DonationBadge {
  id: string;
  type: string;
  level: string;
  amount: number;
  trees: number;
  date: string;
  image: string;
}

export default function DonationBadges() {
  const [badges, setBadges] = useState<DonationBadge[]>([]);

  useEffect(() => {
    const storedBadges = localStorage.getItem('donationBadges');
    if (storedBadges) {
      setBadges(JSON.parse(storedBadges));
    }
  }, []);

  if (badges.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-strong rounded-2xl p-8 text-center text-gray-400"
      >
        <Heart className="w-12 h-12 mx-auto mb-4 opacity-50" />
        <h3 className="text-xl font-bold mb-2">No Donation Badges Yet</h3>
        <p>Make a donation to earn your first badge!</p>
      </motion.div>
    );
  }

  const totalDonated = badges.reduce((sum, badge) => sum + badge.amount, 0);
  const totalTrees = badges.reduce((sum, badge) => sum + badge.trees, 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-strong rounded-2xl p-8"
    >
      <h2 className="text-2xl font-bold mb-6 flex items-center justify-center space-x-2">
        <Heart className="w-6 h-6 text-red-400" />
        <span>🎖️ My Donation Badges ({badges.length})</span>
      </h2>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 gap-4 mb-6 p-4 glass rounded-xl">
        <div className="text-center">
          <p className="text-sm text-gray-400 mb-1">💰 Total Donated</p>
          <p className="text-2xl font-bold gradient-text">{totalDonated.toFixed(2)} SUI</p>
        </div>
        <div className="text-center">
          <p className="text-sm text-gray-400 mb-1">🌳 Total Trees</p>
          <p className="text-2xl font-bold text-green-400">{totalTrees}</p>
        </div>
      </div>

      {/* Badges Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {badges.map((badge, index) => (
          <motion.div
            key={badge.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="glass rounded-xl p-4 hover:glass-strong transition-all cursor-pointer"
            whileHover={{ scale: 1.05 }}
          >
            <div className="flex items-start space-x-4">
              {/* Badge Icon */}
              <div className="text-5xl">{badge.image}</div>

              {/* Badge Info */}
              <div className="flex-1">
                <h3 className="font-bold text-lg mb-1">{badge.level} Badge</h3>
                <div className="space-y-1 text-sm text-gray-400">
                  <p>💰 {badge.amount} SUI donated</p>
                  <p>🌳 {badge.trees} trees planted</p>
                  <p className="text-xs">{new Date(badge.date).toLocaleDateString()}</p>
                </div>
              </div>
            </div>

            {/* Achievement Bar */}
            <div className="mt-3 pt-3 border-t border-white/10">
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-500">Impact Level</span>
                <span className="font-bold text-green-400">
                  {badge.amount >= 50 ? "Legendary" : badge.amount >= 20 ? "Epic" : "Rare"}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Call to Action */}
      <div className="mt-6 pt-6 border-t border-white/10 text-center">
        <p className="text-sm text-gray-400 mb-3">
          🌟 Make more donations to collect all badge levels!
        </p>
        <div className="flex items-center justify-center space-x-4 text-xs">
          <span className="flex items-center space-x-1">
            <span>🥉</span>
            <span className="text-gray-400">Bronze: 0-20 SUI</span>
          </span>
          <span className="flex items-center space-x-1">
            <span>🥈</span>
            <span className="text-gray-400">Silver: 20-50 SUI</span>
          </span>
          <span className="flex items-center space-x-1">
            <span>🏆</span>
            <span className="text-gray-400">Gold: 50+ SUI</span>
          </span>
        </div>
      </div>
    </motion.div>
  );
}

