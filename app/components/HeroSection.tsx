"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Sparkles, Zap, Shield } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 px-4">
      <div className="max-w-6xl mx-auto text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-2 glass px-6 py-3 rounded-full mb-8"
        >
          <Sparkles className="w-5 h-5 text-sui-blue" />
          <span className="text-sm">Built on Sui Blockchain</span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
        >
          Your On-Chain Identity,
          <br />
          <span className="gradient-text">Powered by Sui</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto"
        >
          Create a verified Web3 profile, <span className="text-yellow-400 font-bold">EARN REAL SUI TOKENS</span> from clicks, and spin the daily wheel for bonuses! 🎡
        </motion.p>

        {/* New Features Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-wrap justify-center gap-4 mb-12 max-w-4xl mx-auto"
        >
          <div className="glass px-4 py-2 rounded-lg flex items-center space-x-2">
            <span className="text-2xl">💰</span>
            <span className="text-sm">1000 clicks = 1 SUI token</span>
          </div>
          <div className="glass px-4 py-2 rounded-lg flex items-center space-x-2">
            <span className="text-2xl">🎡</span>
            <span className="text-sm">Daily Wheel - Free Rewards!</span>
          </div>
          <div className="glass px-4 py-2 rounded-lg flex items-center space-x-2">
            <span className="text-2xl">🌳</span>
            <span className="text-sm">Plant Real Trees</span>
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Link href="/profile" className="btn-primary glow inline-flex items-center space-x-2">
            <span>🎡</span>
            <span>Spin The Wheel!</span>
          </Link>
          <Link href="/profile" className="btn-secondary inline-flex items-center space-x-2">
            <span>🎨</span>
            <span>Mint Your NFT</span>
          </Link>
          <Link href="#features" className="btn-secondary">
            Explore Features
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
        >
          <div className="glass-strong rounded-2xl p-6 hover:scale-105 transition-transform">
            <div className="flex items-center justify-center mb-3">
              <Shield className="w-8 h-8 text-sui-blue" />
            </div>
            <div className="text-3xl font-bold gradient-text mb-2">1,234</div>
            <div className="text-gray-400">Verified Profiles</div>
          </div>

          <div className="glass-strong rounded-2xl p-6 hover:scale-105 transition-transform">
            <div className="flex items-center justify-center mb-3">
              <Zap className="w-8 h-8 text-sui-blue" />
            </div>
            <div className="text-3xl font-bold gradient-text mb-2">50K+</div>
            <div className="text-gray-400">Sui Points Earned</div>
          </div>

          <div className="glass-strong rounded-2xl p-6 hover:scale-105 transition-transform">
            <div className="flex items-center justify-center mb-3">
              <Sparkles className="w-8 h-8 text-sui-blue" />
            </div>
            <div className="text-3xl font-bold gradient-text mb-2">10K+</div>
            <div className="text-gray-400">Total Clicks</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

