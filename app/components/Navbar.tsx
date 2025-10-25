"use client";

import { ConnectButton } from "@mysten/dapp-kit";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 w-full z-50 glass-strong"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-sui-blue to-sui-light rounded-xl flex items-center justify-center glow">
              <span className="text-2xl font-bold">C</span>
            </div>
            <span className="text-2xl font-bold gradient-text">ChainCred</span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <a 
              href="/#features" 
              className="hover:text-sui-blue transition-colors cursor-pointer"
              onClick={(e) => {
                if (window.location.pathname === '/') {
                  e.preventDefault();
                  document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              Features
            </a>
            <a 
              href="/#donate" 
              className="hover:text-sui-blue transition-colors cursor-pointer"
              onClick={(e) => {
                if (window.location.pathname === '/') {
                  e.preventDefault();
                  document.getElementById('donate')?.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              Donate
            </a>
            <a 
              href="/#leaderboard" 
              className="hover:text-sui-blue transition-colors cursor-pointer"
              onClick={(e) => {
                if (window.location.pathname === '/') {
                  e.preventDefault();
                  document.getElementById('leaderboard')?.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              Leaderboard
            </a>
            <Link href="/profile" className="hover:text-sui-blue transition-colors">
              My Profile
            </Link>
          </div>

          {/* Connect Wallet Button */}
          <div className="flex items-center">
            <ConnectButton />
          </div>
        </div>
      </div>
    </motion.nav>
  );
}

