"use client";

import { motion } from "framer-motion";
import { Award, Zap, Link2 } from "lucide-react";

const features = [
  {
    icon: Award,
    title: "Verified NFTs 💎",
    description:
      "Get your unique soulbound NFT that proves your on-chain identity and reputation.",
  },
  {
    icon: Zap,
    title: "Earn Sui Points ⚡",
    description:
      "Every interaction earns you points. Build your reputation and unlock exclusive benefits.",
  },
  {
    icon: Link2,
    title: "Trust Score 🔗",
    description:
      "Your credibility score increases with activity, secured on the Sui blockchain.",
  },
];

export default function WhatIsSection() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            What is <span className="gradient-text">ChainCred?</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            The ultimate on-chain identity platform on Sui. Connect your wallet,
            create your profile, and start building your Web3 reputation today.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="card group"
            >
              <div className="flex items-center justify-center w-16 h-16 rounded-xl bg-sui-blue/20 mb-4 group-hover:bg-sui-blue/30 transition-colors">
                <feature.icon className="w-8 h-8 text-sui-blue" />
              </div>
              <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

