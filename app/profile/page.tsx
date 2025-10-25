"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useCurrentAccount } from "@mysten/dapp-kit";
import Navbar from "../components/Navbar";
import ParticleBackground from "../components/ParticleBackground";
import ProfileCard from "../components/ProfileCard";
import LinksManager from "../components/LinksManager";
import QRCodeDisplay from "../components/QRCodeDisplay";
import CreateProfileModal from "../components/CreateProfileModal";
import AISummaryCard from "../components/AISummaryCard";
import { Award, ExternalLink, Settings } from "lucide-react";

export default function ProfilePage() {
  const currentAccount = useCurrentAccount();
  const [hasProfile, setHasProfile] = useState(false); // In production, check on-chain
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Mock profile data - in production, fetch from blockchain
  const mockProfile = {
    handle: "@web3user",
    bio: "Building the future of Web3 🚀",
    avatarUrl: "🎯",
    suiPoints: 2450,
    trustScore: 850,
    totalClicks: 124,
    verified: true,
    createdAt: Date.now(),
  };

  const mockLinks = [
    { title: "My Website", url: "https://example.com", clicks: 45, active: true },
    { title: "Twitter", url: "https://twitter.com/user", clicks: 67, active: true },
    { title: "GitHub", url: "https://github.com/user", clicks: 32, active: true },
  ];

  if (!currentAccount) {
    return (
      <>
        <ParticleBackground />
        <Navbar />
        <main className="relative z-10 min-h-screen flex items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center glass-strong rounded-3xl p-12 max-w-md"
          >
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-sui-blue/20 flex items-center justify-center">
              <Award className="w-10 h-10 text-sui-blue" />
            </div>
            <h2 className="text-3xl font-bold mb-4">Connect Your Wallet</h2>
            <p className="text-gray-400 mb-6">
              Please connect your Sui wallet to view your profile
            </p>
          </motion.div>
        </main>
      </>
    );
  }

  if (!hasProfile && !showCreateModal) {
    return (
      <>
        <ParticleBackground />
        <Navbar />
        <main className="relative z-10 min-h-screen flex items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center glass-strong rounded-3xl p-12 max-w-md"
          >
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-sui-blue to-sui-light flex items-center justify-center text-4xl">
              🎨
            </div>
            <h2 className="text-3xl font-bold mb-4">Create Your Profile</h2>
            <p className="text-gray-400 mb-8">
              Get started by creating your on-chain identity
            </p>
            <button
              onClick={() => setShowCreateModal(true)}
              className="btn-primary w-full"
            >
              Create Profile
            </button>
          </motion.div>
        </main>
        {showCreateModal && (
          <CreateProfileModal
            onClose={() => setShowCreateModal(false)}
            onSuccess={() => {
              setHasProfile(true);
              setShowCreateModal(false);
            }}
          />
        )}
      </>
    );
  }

  return (
    <>
      <ParticleBackground />
      <Navbar />
      <main className="relative z-10 min-h-screen pt-28 pb-16 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-2">
              My <span className="gradient-text">Profile</span>
            </h1>
            <p className="text-gray-400">
              Manage your on-chain identity and links
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Profile, QR & AI Summary */}
            <div className="lg:col-span-1 space-y-6">
              <ProfileCard profile={mockProfile} />
              <QRCodeDisplay
                url={`https://chaincred.io/${mockProfile.handle}`}
                handle={mockProfile.handle}
              />
              <AISummaryCard profile={mockProfile} links={mockLinks} />
            </div>

            {/* Right Column - Links Manager */}
            <div className="lg:col-span-2">
              <LinksManager links={mockLinks} profile={mockProfile} />
            </div>
          </div>

          {/* Public Profile Link */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-8 text-center"
          >
            <a
              href={`/p/${mockProfile.handle.substring(1)}`}
              target="_blank"
              className="inline-flex items-center space-x-2 text-sui-blue hover:text-sui-light transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              <span>View Public Profile</span>
            </a>
          </motion.div>
        </div>
      </main>
      {showCreateModal && (
        <CreateProfileModal
          onClose={() => setShowCreateModal(false)}
          onSuccess={() => {
            setHasProfile(true);
            setShowCreateModal(false);
          }}
        />
      )}
    </>
  );
}

