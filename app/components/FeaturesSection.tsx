"use client";

import { motion } from "framer-motion";
import { Coins, Shield, Trophy, Sparkles } from "lucide-react";

const features = [
  {
    icon: Coins,
    title: "Sui Points System",
    description: "Earn reputation by being active.",
    detail: "Every click, every interaction earns you Sui Points. Build your on-chain reputation and unlock exclusive features.",
  },
  {
    icon: Shield,
    title: "Trust Score",
    description: "Your credibility, secured on Sui blockchain.",
    detail: "Your trust score increases with activity and positive interactions, permanently recorded on-chain.",
  },
  {
    icon: Trophy,
    title: "Leaderboard",
    description: "Top 5 verified profiles on-chain.",
    detail: "Compete with others and showcase your Web3 reputation. Top profiles get special recognition and rewards.",
  },
  {
    icon: Sparkles,
    title: "AI Summary",
    description: "Smart bios generated from your links.",
    detail: "AI analyzes your links and creates a compelling bio that represents your digital identity.",
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 px-4">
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
            On-Chain <span className="gradient-text">Features</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Everything you need to build and showcase your Web3 identity
          </p>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-strong rounded-2xl p-8 hover:scale-105 transition-all duration-300 group"
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 rounded-xl bg-sui-blue/20 flex items-center justify-center group-hover:bg-sui-blue/30 transition-colors">
                    <feature.icon className="w-7 h-7 text-sui-blue" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-sui-blue font-medium mb-3">
                    {feature.description}
                  </p>
                  <p className="text-gray-400">{feature.detail}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

