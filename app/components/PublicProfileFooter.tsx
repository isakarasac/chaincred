"use client";

import Link from "next/link";
import { Heart, Trees, Users, Sprout } from "lucide-react";

/**
 * Minimal footer for public profile pages
 * Shows donation statistics instead of donate button
 * Clean, non-intrusive design following Mysten Labs principles
 */
export default function PublicProfileFooter() {
  // TODO: Fetch real data from blockchain
  // For now, using realistic mock data
  const donationStats = {
    totalSui: 847.5,        // Total SUI donated
    treesPlanted: 1695,     // Trees planted (2 trees per SUI)
    totalDonors: 156,       // Number of unique donors
  };

  return (
    <footer className="relative z-10 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        
        {/* Minimal Info - No Donation Button */}
        <div className="glass rounded-xl p-4 mb-6 text-center">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <Trees className="w-4 h-4 text-green-400" />
            <span className="text-sm font-medium text-gray-300">
              Tema Foundation Partnership
            </span>
          </div>
          <p className="text-xs text-gray-400">
            Every donation plants real trees
          </p>
        </div>

        {/* Divider */}
        <div className="border-t border-white/5 mb-6"></div>

        {/* Minimal Branding */}
        <div className="text-center space-y-3">
          <Link
            href="/"
            className="inline-flex flex-col items-center group"
          >
            <span className="text-xs text-gray-500 mb-1">Create your own on-chain identity</span>
            <span className="font-bold gradient-text text-xl group-hover:scale-110 transition-transform">
              ChainCred
            </span>
          </Link>

          {/* Blockchain Badge */}
          <div className="flex items-center justify-center space-x-2 text-xs text-gray-500">
            <span>⛓️ Secured on</span>
            <span className="text-sui-blue font-medium">Sui Blockchain</span>
          </div>

          {/* Copyright - Ultra Minimal */}
          <p className="text-xs text-gray-600">
            © 2025 ChainCred
          </p>
        </div>
      </div>
    </footer>
  );
}

