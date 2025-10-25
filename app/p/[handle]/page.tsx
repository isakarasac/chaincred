"use client";

import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { ExternalLink, Award, TrendingUp, Zap } from "lucide-react";
import Navbar from "../../components/Navbar";
import ParticleBackground from "../../components/ParticleBackground";
import Footer from "../../components/Footer";

// Mock data - in production, fetch from blockchain
const getMockProfile = (handle: string) => ({
  handle: `@${handle}`,
  bio: "Building the future of Web3 🚀 | Blockchain enthusiast | Open source contributor",
  avatarUrl: "🎯",
  suiPoints: 2450,
  trustScore: 850,
  totalClicks: 124,
  verified: true,
  links: [
    { title: "My Website", url: "https://example.com", clicks: 45, active: true },
    { title: "Twitter", url: "https://twitter.com/user", clicks: 67, active: true },
    { title: "GitHub", url: "https://github.com/user", clicks: 32, active: true },
    { title: "LinkedIn", url: "https://linkedin.com/in/user", clicks: 28, active: true },
  ],
});

export default function PublicProfilePage() {
  const params = useParams();
  const handle = params.handle as string;
  const profile = getMockProfile(handle);

  const handleLinkClick = (url: string, index: number) => {
    // In production, call record_click on smart contract
    window.open(url, "_blank");
  };

  return (
    <>
      <ParticleBackground />
      <Navbar />
      <main className="relative z-10 min-h-screen pt-28 pb-16 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Profile Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            {/* Avatar */}
            <div className="relative inline-block mb-6">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-sui-blue to-sui-light flex items-center justify-center text-6xl glow-strong">
                {profile.avatarUrl}
              </div>
              {profile.verified && (
                <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-sui-blue rounded-full flex items-center justify-center border-4 border-sui-darker glow">
                  <Award className="w-6 h-6" />
                </div>
              )}
            </div>

            {/* Handle */}
            <div className="flex items-center justify-center space-x-2 mb-3">
              <h1 className="text-4xl font-bold gradient-text">
                {profile.handle}
              </h1>
              {profile.verified && <Award className="w-6 h-6 text-sui-blue" />}
            </div>

            {/* Bio */}
            <p className="text-lg text-gray-300 mb-8 max-w-lg mx-auto">
              {profile.bio}
            </p>

            {/* Stats */}
            <div className="flex items-center justify-center space-x-8 glass-strong rounded-2xl p-6 max-w-md mx-auto">
              <div className="text-center">
                <div className="flex items-center justify-center mb-1">
                  <Zap className="w-5 h-5 text-yellow-400 mr-1" />
                  <span className="text-2xl font-bold text-yellow-400">
                    {profile.suiPoints}
                  </span>
                </div>
                <span className="text-sm text-gray-400">Points</span>
              </div>
              <div className="w-px h-12 bg-white/10"></div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-1">
                  <TrendingUp className="w-5 h-5 text-green-400 mr-1" />
                  <span className="text-2xl font-bold text-green-400">
                    {profile.trustScore}
                  </span>
                </div>
                <span className="text-sm text-gray-400">Trust</span>
              </div>
            </div>
          </motion.div>

          {/* Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            {profile.links
              .filter((link) => link.active)
              .map((link, index) => (
                <motion.button
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  onClick={() => handleLinkClick(link.url, index)}
                  className="w-full glass-strong hover:glass rounded-2xl p-6 transition-all hover:scale-[1.02] group"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1 text-left">
                      <h3 className="text-xl font-bold mb-1 group-hover:text-sui-blue transition-colors">
                        {link.title}
                      </h3>
                      <div className="flex items-center space-x-2 text-sm text-gray-400">
                        <span>{link.clicks} clicks</span>
                      </div>
                    </div>
                    <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-sui-blue transition-colors" />
                  </div>
                </motion.button>
              ))}
          </motion.div>

          {/* Powered by ChainCred */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-center mt-12"
          >
            <a
              href="/"
              className="inline-flex items-center space-x-2 text-gray-400 hover:text-sui-blue transition-colors"
            >
              <span className="text-sm">Powered by</span>
              <span className="font-bold gradient-text text-lg">ChainCred</span>
            </a>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  );
}

