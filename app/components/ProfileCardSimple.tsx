"use client";

import { motion } from "framer-motion";
import { Award, TrendingUp, Zap, Coins } from "lucide-react";
import { useState } from "react";
import { useSignAndExecuteTransaction, useCurrentAccount } from "@mysten/dapp-kit";
import { claimRewardsTx, updateProfileTx } from "../utils/contract-calls";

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

export default function ProfileCardSimple({ profile }: ProfileCardProps) {
  const [showEditModal, setShowEditModal] = useState(false);
  const [editedBio, setEditedBio] = useState(profile.bio);
  const [editedAvatar, setEditedAvatar] = useState(profile.avatarUrl);
  const [isClaimingRewards, setIsClaimingRewards] = useState(false);

  const account = useCurrentAccount();
  const { mutate: signAndExecute } = useSignAndExecuteTransaction();

  const handleClaimRewards = () => {
    console.log("🎯 Claim rewards clicked!");
    console.log("🔍 Current account:", account);
    
    if (!account) {
      alert("⚠️ Please connect your wallet first!");
      return;
    }

    // Debug localStorage
    console.log("🔍 All localStorage keys:", Object.keys(localStorage));
    console.log("🔍 All localStorage values:", Object.values(localStorage));
    
    const profileId = localStorage.getItem('userProfileId');
    console.log("📋 Profile ID from localStorage:", profileId);
    
    if (!profileId) {
      console.error("❌ No profileId found in localStorage!");
      console.log("💡 Available keys:", Object.keys(localStorage));
      console.log("💡 Available values:", Object.values(localStorage));
      
      // Check if there's any profile-related data
      const allKeys = Object.keys(localStorage);
      const profileKeys = allKeys.filter(key => key.toLowerCase().includes('profile'));
      console.log("🔍 Profile-related keys:", profileKeys);
      
      alert(`⚠️ No profile found! Please create a profile first.\n\nDebug Info:\n- Keys: ${allKeys.join(', ')}\n- Profile Keys: ${profileKeys.join(', ')}\n\nCheck console for more details.`);
      return;
    }

    if (profile.suiPoints < 100) {
      alert("⚠️ Minimum 100 points required to claim!");
      return;
    }

    console.log("💰 Claiming rewards for", profile.suiPoints, "points");
    setIsClaimingRewards(true);

    try {
      // ✅ Blockchain call to claim rewards
      const txb = claimRewardsTx(profileId);
      console.log("📦 Transaction built:", txb);

      signAndExecute(
        { transaction: txb as any },
        {
          onSuccess: (result) => {
            console.log("✅ Rewards claimed successfully:", result.digest);
            const suiAmount = (profile.suiPoints / 1000).toFixed(3);
            alert(`✅ Success!\n\n${profile.suiPoints} points converted to ${suiAmount} SUI!\n\nCheck your wallet 💰`);
            setIsClaimingRewards(false);
          },
          onError: (error) => {
            console.error("❌ Failed to claim rewards:", error);
            
            if (error.message.includes("EInsufficientPoints")) {
              alert("❌ Not enough points!");
            } else if (error.message.includes("EInsufficientBalance")) {
              alert("❌ Treasury has insufficient balance. Please try again later.");
            } else {
              alert(`❌ Failed to claim rewards: ${error.message}`);
            }
            
            setIsClaimingRewards(false);
          }
        }
      );
    } catch (error) {
      console.error("❌ Error building transaction:", error);
      alert("❌ Error building transaction. Please try again.");
      setIsClaimingRewards(false);
    }
  };

  const handleSaveProfile = () => {
    if (!account) {
      alert("⚠️ Please connect your wallet first!");
      return;
    }

    const profileId = localStorage.getItem('userProfileId');
    if (!profileId) {
      alert("⚠️ No profile found!");
      return;
    }

    // ✅ Blockchain call to update profile
    const txb = updateProfileTx(profileId, editedBio, editedAvatar);

      signAndExecute(
        { transaction: txb as any },
      {
        onSuccess: (result) => {
          console.log("✅ Profile updated:", result.digest);
          alert(`✅ Profile Updated on Blockchain!\n\nNew Bio: ${editedBio}\nNew Avatar: ${editedAvatar}`);
          setShowEditModal(false);
        },
        onError: (error) => {
          console.error("❌ Failed to update profile:", error);
          alert("❌ Failed to update profile. Please try again.");
        }
      }
    );
  };

  return (
    <>
      {/* Profile Info Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-strong rounded-2xl p-6"
      >
        {/* Avatar & Name */}
        <div className="text-center mb-6">
          <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-sui-blue to-sui-light flex items-center justify-center text-5xl mb-4">
            {profile.avatarUrl}
          </div>
          <h2 className="text-2xl font-bold mb-2">{profile.handle}</h2>
          <p className="text-gray-400 text-sm">{profile.bio}</p>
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
        </div>

        {/* Action Buttons */}
        <div className="border-t border-white/10 pt-6 mt-6 space-y-3">
          <button
            onClick={handleClaimRewards}
            disabled={isClaimingRewards || profile.suiPoints < 100}
            className="w-full py-3 px-4 rounded-xl font-bold bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105 flex items-center justify-center space-x-2"
          >
            <Coins className="w-5 h-5" />
            <span>
              {isClaimingRewards ? "Claiming..." : `Claim Rewards (${(profile.suiPoints / 1000).toFixed(3)} SUI)`}
            </span>
          </button>
          <button
            onClick={() => setShowEditModal(true)}
            className="w-full py-2 px-4 rounded-xl font-medium glass hover:glass-strong transition-all flex items-center justify-center space-x-2"
          >
            <span>✏️</span>
            <span>Edit Profile</span>
          </button>
          <p className="text-xs text-gray-500 text-center">
            💰 1000 points = 1 SUI token
          </p>
        </div>
      </motion.div>

      {/* Edit Profile Modal */}
      {showEditModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-strong rounded-2xl p-8 max-w-md w-full mx-4"
          >
            <h2 className="text-2xl font-bold mb-6 text-center">✏️ Edit Profile</h2>
            
            <div className="space-y-4">
              {/* Avatar Selector */}
              <div>
                <label className="block text-sm font-medium mb-2">Avatar Emoji</label>
                <input
                  type="text"
                  value={editedAvatar}
                  onChange={(e) => setEditedAvatar(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-center text-3xl focus:outline-none focus:border-sui-blue transition-colors"
                  placeholder="🎯"
                  maxLength={2}
                />
              </div>

              {/* Bio */}
              <div>
                <label className="block text-sm font-medium mb-2">Bio</label>
                <textarea
                  value={editedBio}
                  onChange={(e) => setEditedBio(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-sui-blue transition-colors resize-none"
                  placeholder="Building the future of Web3 🚀"
                  rows={3}
                  maxLength={100}
                />
                <p className="text-xs text-gray-500 mt-1">{editedBio.length}/100</p>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowEditModal(false)}
                className="flex-1 py-3 px-4 rounded-xl font-medium glass hover:glass-strong transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveProfile}
                className="flex-1 py-3 px-4 rounded-xl font-bold bg-gradient-to-r from-sui-blue to-sui-light hover:opacity-90 transition-all"
              >
                Save Changes
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
}

