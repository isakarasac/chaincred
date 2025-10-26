"use client";

import { motion } from "framer-motion";
import { Award, TrendingUp, Zap, Calendar, Edit, Coins } from "lucide-react";
import { useState } from "react";
import { useSignAndExecuteTransaction } from "@mysten/dapp-kit";
import { Transaction } from "@mysten/sui/transactions";
import { PACKAGE_ID, TREASURY_ID } from "../utils/constants";
import WheelOfFortune from "./WheelOfFortune";
import WinningAnimation from "./WinningAnimation";
import NFTMintSection from "./NFTMintSection";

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
  const [isClaimingRewards, setIsClaimingRewards] = useState(false);
  const [isSpinning, setIsSpinning] = useState(false);
  const [showWinning, setShowWinning] = useState(false);
  const [wonReward, setWonReward] = useState("");
  const { mutate: signAndExecute } = useSignAndExecuteTransaction();

  const handleClaimRewards = async () => {
    if (profile.suiPoints < 100) {
      alert("❌ You need at least 100 points to claim rewards!");
      return;
    }

    setIsClaimingRewards(true);
    
    try {
      // Get Profile ID from localStorage
      const PROFILE_ID = localStorage.getItem('userProfileId');
      
      if (!PROFILE_ID) {
        alert("⚠️ Profile ID not found! Please create a profile first.");
        setIsClaimingRewards(false);
        return;
      }
      
      const txb = new Transaction();
      
      txb.moveCall({
        target: `${PACKAGE_ID}::main::claim_rewards`,
        arguments: [
          txb.object(PROFILE_ID),
          txb.object(TREASURY_ID),
        ],
      });

      signAndExecute(
        { transaction: txb as any },
        {
          onSuccess: (result) => {
            console.log("✅ Rewards claimed:", result);
            alert(`🎉 Claimed ${profile.suiPoints / 1000} SUI! Check your wallet!`);
            // Refresh profile data
          },
          onError: (error) => {
            console.error("❌ Failed to claim:", error);
            alert(`Failed: ${error.message || "Unknown error"}`);
          },
        }
      );
    } catch (error) {
      console.error("Error:", error);
      alert("Failed to claim rewards");
    } finally {
      setIsClaimingRewards(false);
    }
  };

  const handleSpinWheel = async () => {
    console.log("🎡 Spin Wheel clicked!");
    setIsSpinning(true);
    
    // Demo mode - instant spinning with animation (3 seconds)
    setTimeout(() => {
      const rewards = [
        "50 Points! 💰",
        "100 Points! 🎁",
        "200 Points! 🌟",
        "Trust +5! ⭐",
        "Trust +10! 🏆",
        "0.1 SUI! 💎",
        "0.3 SUI! 💰",
        "500 Points! 🎉"
      ];
      
      const randomReward = rewards[Math.floor(Math.random() * rewards.length)];
      
      console.log("🎉 You won:", randomReward);
      setWonReward(randomReward);
      setIsSpinning(false);
      setShowWinning(true);
    }, 3000);
  };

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

      {/* Action Buttons */}
      <div className="border-t border-white/10 pt-6 mt-6 space-y-3">
        <button
          onClick={handleClaimRewards}
          disabled={isClaimingRewards || profile.suiPoints < 100}
          className={`w-full py-3 px-4 rounded-xl font-bold transition-all transform hover:scale-105 flex items-center justify-center space-x-2 ${
            profile.suiPoints >= 100
              ? 'bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600'
              : 'bg-gray-600 cursor-not-allowed opacity-50'
          }`}
        >
          <Coins className="w-5 h-5" />
          <span>
            {isClaimingRewards ? "Claiming..." : `Claim Rewards (${(profile.suiPoints / 1000).toFixed(2)} SUI)`}
          </span>
        </button>

        <p className="text-xs text-gray-500 text-center">
          {profile.suiPoints < 100 
            ? `Need ${100 - profile.suiPoints} more points to claim`
            : `💰 1000 points = 1 SUI token`
          }
        </p>
      </div>

      {/* Daily Wheel Section */}
      <div className="border-t border-white/10 pt-6 mt-6">
        <WheelOfFortune
          isSpinning={isSpinning}
          onSpin={handleSpinWheel}
          disabled={false}
        />
      </div>

      {/* NFT Mint Section */}
      <div className="border-t border-white/10 pt-6 mt-6">
        <NFTMintSection userAddress={profile.handle} />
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

      {/* Winning Animation */}
      <WinningAnimation 
        show={showWinning}
        reward={wonReward}
        onClose={() => setShowWinning(false)}
      />
    </motion.div>
  );
}

