"use client";

import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { ExternalLink, Award, TrendingUp, Zap, Home } from "lucide-react";
import { Trees } from "lucide-react";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import ParticleBackground from "../../components/ParticleBackground";
import PublicProfileFooter from "../../components/PublicProfileFooter";

// Mock profile data - Will be replaced with blockchain data
const getMockProfile = (handle: string) => ({
  handle: `@${handle}`,
  bio: "Building the future of Web3 🚀 | Blockchain enthusiast | Open source contributor",
  avatarUrl: "🎯",
  suiPoints: 1250,
  trustScore: 72,
  totalClicks: 89,
  verified: true,
  // Personal donation statistics
  donationStats: {
    totalDonated: 15.5,        // This person's total donations
    treesPlanted: 31,          // Trees planted by this person
    donationCount: 3,          // Number of donations made
    lastDonation: "2 days ago", // Last donation date
    badges: ["Bronze", "Silver"] // Earned badges
  },
  links: [
    { title: "My Website", url: "https://example.com", clicks: 32, active: true },
    { title: "Twitter", url: "https://twitter.com/user", clicks: 41, active: true },
    { title: "GitHub", url: "https://github.com/user", clicks: 16, active: true },
  ],
});

export default function PublicProfilePage() {
  const params = useParams();
  const handle = (params?.handle as string) || "web3user";
  const profile = getMockProfile(handle);

  const handleLinkClick = (url: string, index: number) => {
    // TODO: Call recordClickTx to award +1 point on blockchain
    console.log(`🔗 Link clicked: ${url} (index: ${index})`);
    window.open(url, "_blank");
  };

  return (
    <>
      <ParticleBackground />
      <Navbar />
      
      <main className="relative z-10 min-h-screen pt-28 pb-16 px-4">
        <div className="max-w-2xl mx-auto">
          
          {/* Back to Home */}
          <Link
            href="/"
            className="inline-flex items-center space-x-2 text-gray-400 hover:text-sui-blue transition-colors mb-8"
          >
            <Home className="w-4 h-4" />
            <span className="text-sm">Back to Home</span>
          </Link>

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

            {/* Handle & Verification Badge */}
            <div className="flex items-center justify-center space-x-2 mb-3">
              <h1 className="text-4xl font-bold gradient-text">
                {profile.handle}
              </h1>
              {profile.verified && (
                <div className="relative group">
                  <Award className="w-6 h-6 text-sui-blue" />
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1 bg-sui-blue text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    Verified Profile
                  </div>
                </div>
              )}
            </div>

            {/* Bio */}
            <p className="text-lg text-gray-300 mb-8 max-w-lg mx-auto leading-relaxed">
              {profile.bio}
            </p>

            {/* Stats Card */}
            <div className="glass-strong rounded-2xl p-6 max-w-md mx-auto">
              <div className="flex items-center justify-center divide-x divide-white/10">
                <div className="px-6 text-center">
                  <div className="flex items-center justify-center mb-1">
                    <Zap className="w-5 h-5 text-yellow-400 mr-1" />
                    <span className="text-2xl font-bold text-yellow-400">
                      {profile.suiPoints.toLocaleString()}
                    </span>
                  </div>
                  <span className="text-sm text-gray-400">Sui Points</span>
                </div>
                
                <div className="px-6 text-center">
                  <div className="flex items-center justify-center mb-1">
                    <TrendingUp className="w-5 h-5 text-green-400 mr-1" />
                    <span className="text-2xl font-bold text-green-400">
                      {profile.trustScore}
                    </span>
                  </div>
                  <span className="text-sm text-gray-400">Trust Score</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Kişiye Özel Bağış İstatistikleri */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-6"
          >
            <div className="glass-strong rounded-2xl p-4">
              <div className="flex items-center justify-center space-x-2 mb-3">
                <Trees className="w-5 h-5 text-green-400" />
                <span className="text-sm font-medium text-gray-300">
                  {profile.handle}&apos;s Donation Impact
                </span>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-xl font-bold text-sui-blue mb-1">
                    {profile.donationStats.totalDonated} SUI
                  </div>
                  <div className="text-xs text-gray-400">Donated</div>
                </div>
                <div>
                  <div className="text-xl font-bold text-green-400 mb-1">
                    {profile.donationStats.treesPlanted}
                  </div>
                  <div className="text-xs text-gray-400">Trees Planted</div>
                </div>
              </div>
              
              <div className="text-center mt-3 pt-3 border-t border-white/5">
                <div className="flex items-center justify-center space-x-2 text-xs text-gray-500">
                  <span>{profile.donationStats.donationCount} donations</span>
                  <span>•</span>
                  <span>Last: {profile.donationStats.lastDonation}</span>
                </div>
                {profile.donationStats.badges.length > 0 && (
                  <div className="flex items-center justify-center space-x-1 mt-2">
                    {profile.donationStats.badges.map((badge, index) => (
                      <span key={index} className="px-2 py-1 bg-yellow-500/20 text-yellow-400 text-xs rounded-full">
                        {badge}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Links Section - Compact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-2"
          >
            <h2 className="text-xl font-bold text-center mb-4">🔗 Links</h2>
            
            {profile.links
              .filter((link) => link.active)
              .map((link, index) => (
                <motion.button
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.05 }}
                  onClick={() => handleLinkClick(link.url, index)}
                  className="w-full glass-strong hover:glass rounded-xl p-4 transition-all hover:scale-[1.01] group"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1 text-left">
                      <h3 className="text-lg font-bold mb-1 group-hover:text-sui-blue transition-colors">
                        {link.title}
                      </h3>
                      <div className="flex items-center space-x-2 text-sm text-gray-400">
                        <span className="inline-flex items-center">
                          <TrendingUp className="w-3 h-3 mr-1" />
                          {link.clicks} clicks
                        </span>
                        <span className="text-gray-600">•</span>
                        <span className="text-xs">Click to earn owner +1 point!</span>
                      </div>
                    </div>
                    <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-sui-blue transition-colors flex-shrink-0 ml-3" />
                  </div>
                </motion.button>
              ))}

            {profile.links.filter(l => l.active).length === 0 && (
              <div className="text-center py-8 glass-strong rounded-xl">
                <p className="text-gray-400">No links yet</p>
              </div>
            )}
          </motion.div>

        </div>
      </main>
      
      <PublicProfileFooter />
    </>
  );
}
