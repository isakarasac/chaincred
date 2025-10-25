"use client";

import { motion } from "framer-motion";
import { Sparkles, TrendingUp, Target } from "lucide-react";
import { useState, useEffect } from "react";
import {
  generateAISummary,
  generateProfileInsights,
  calculateCompletenessScore,
} from "../utils/ai-summary";

interface Link {
  title: string;
  url: string;
  clicks: number;
  active: boolean;
}

interface Profile {
  handle: string;
  bio: string;
  avatarUrl: string;
  suiPoints: number;
  trustScore: number;
  totalClicks: number;
}

interface AISummaryCardProps {
  profile: Profile;
  links: Link[];
}

export default function AISummaryCard({
  profile,
  links,
}: AISummaryCardProps) {
  const [summary, setSummary] = useState("");
  const [insights, setInsights] = useState<string[]>([]);
  const [completeness, setCompleteness] = useState({ score: 0, suggestions: [] as string[] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate AI processing
    setTimeout(() => {
      const generatedSummary = generateAISummary(links, profile.handle);
      const generatedInsights = generateProfileInsights(
        links,
        profile.suiPoints,
        profile.trustScore,
        profile.totalClicks
      );
      const completenessScore = calculateCompletenessScore(
        profile.avatarUrl !== "🎯",
        profile.bio.length > 20,
        links.length,
        profile.totalClicks
      );

      setSummary(generatedSummary);
      setInsights(generatedInsights);
      setCompleteness(completenessScore);
      setLoading(false);
    }, 1000);
  }, [links, profile]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      className="glass-strong rounded-2xl p-6"
    >
      {/* Header */}
      <div className="flex items-center space-x-2 mb-4">
        <Sparkles className="w-5 h-5 text-sui-blue" />
        <h3 className="text-xl font-bold">AI Insights</h3>
        {loading && (
          <div className="ml-auto">
            <div className="spinner w-4 h-4 border-2" />
          </div>
        )}
      </div>

      {loading ? (
        <div className="space-y-3">
          <div className="h-4 bg-white/5 rounded animate-pulse" />
          <div className="h-4 bg-white/5 rounded animate-pulse w-3/4" />
        </div>
      ) : (
        <>
          {/* AI Summary */}
          <div className="mb-6">
            <p className="text-gray-300 leading-relaxed">{summary}</p>
          </div>

          {/* Profile Completeness */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-400">Profile Completeness</span>
              <span className="text-sm font-bold text-sui-blue">
                {completeness.score}%
              </span>
            </div>
            <div className="w-full bg-white/5 rounded-full h-2 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${completeness.score}%` }}
                transition={{ duration: 1, delay: 0.5 }}
                className="h-full bg-gradient-to-r from-sui-blue to-sui-light"
              />
            </div>
            {completeness.suggestions.length > 0 && (
              <div className="mt-3 space-y-1">
                {completeness.suggestions.map((suggestion, index) => (
                  <div
                    key={index}
                    className="text-xs text-gray-400 flex items-center space-x-2"
                  >
                    <Target className="w-3 h-3" />
                    <span>{suggestion}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Insights */}
          {insights.length > 0 && (
            <div className="border-t border-white/10 pt-4">
              <div className="flex items-center space-x-2 mb-3">
                <TrendingUp className="w-4 h-4 text-green-400" />
                <span className="text-sm font-medium">Key Insights</span>
              </div>
              <div className="space-y-2">
                {insights.map((insight, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 + index * 0.1 }}
                    className="text-sm text-gray-300 glass px-3 py-2 rounded-lg"
                  >
                    {insight}
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </motion.div>
  );
}

