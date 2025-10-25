"use client";

import { motion } from "framer-motion";
import { Award, TrendingUp, Zap, Calendar, Edit } from "lucide-react";
import { useState } from "react";

interface ProfileCardProps {
  profile: {
    handle: string;
    bio: string;
    avatarUrl: string;
    suiPoints: number;
    trustScore: number;
    totalClicks: number;
    verified: boolean;
    createdAt: number;
  };
}

export default function ProfileCard({ profile }: ProfileCardProps) {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-strong rounded-2xl p-6"
    >
      {/* Profile Header */}
      <div className="text-center mb-6">
        <div className="relative inline-block mb-4">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-sui-blue to-sui-light flex items-center justify-center text-5xl glow">
            {profile.avatarUrl}
          </div>
          {profile.verified && (
            <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-sui-blue rounded-full flex items-center justify-center border-4 border-sui-darker">
              <Award className="w-4 h-4" />
            </div>
          )}
        </div>

        <div className="flex items-center justify-center space-x-2 mb-2">
          <h2 className="text-2xl font-bold">{profile.handle}</h2>
          {profile.verified && <Award className="w-5 h-5 text-sui-blue" />}
        </div>

        <p className="text-gray-400 text-sm mb-4">{profile.bio}</p>

        <button
          onClick={() => setIsEditing(!isEditing)}
          className="glass hover:glass-strong px-4 py-2 rounded-lg text-sm transition-all hover:scale-105 inline-flex items-center space-x-2"
        >
          <Edit className="w-4 h-4" />
          <span>Edit Profile</span>
        </button>
      </div>

      {/* Stats */}
      <div className="space-y-4 border-t border-white/10 pt-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-gray-400">
            <Zap className="w-5 h-5 text-yellow-400" />
            <span>Sui Points</span>
          </div>
          <div className="font-bold text-yellow-400">
            {profile.suiPoints.toLocaleString()}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-gray-400">
            <TrendingUp className="w-5 h-5 text-green-400" />
            <span>Trust Score</span>
          </div>
          <div className="font-bold text-green-400">
            {profile.trustScore}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-gray-400">
            <Award className="w-5 h-5 text-sui-blue" />
            <span>Total Clicks</span>
          </div>
          <div className="font-bold">{profile.totalClicks}</div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-gray-400">
            <Calendar className="w-5 h-5" />
            <span>Member Since</span>
          </div>
          <div className="text-sm">
            {new Date(profile.createdAt).toLocaleDateString()}
          </div>
        </div>
      </div>

      {/* Badges */}
      <div className="border-t border-white/10 pt-6 mt-6">
        <h3 className="text-sm font-medium text-gray-400 mb-3">Badges</h3>
        <div className="flex flex-wrap gap-2">
          <div className="glass px-3 py-1 rounded-lg text-sm">🥇 Top 10</div>
          <div className="glass px-3 py-1 rounded-lg text-sm">⚡ Active</div>
          {profile.verified && (
            <div className="glass px-3 py-1 rounded-lg text-sm">✓ Verified</div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

