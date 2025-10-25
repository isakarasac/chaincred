"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Github, Twitter, MessageCircle, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-sui-blue to-sui-light rounded-xl flex items-center justify-center glow">
                <span className="text-2xl font-bold">C</span>
              </div>
              <span className="text-2xl font-bold gradient-text">
                ChainCred
              </span>
            </div>
            <p className="text-gray-400 mb-4">
              Your on-chain identity platform. Build your reputation,
              earn rewards, and connect with the Web3 world.
            </p>
            <div className="flex items-center space-x-2 text-sm">
              <span>Built with</span>
              <Heart className="w-4 h-4 text-red-400 fill-current" />
              <span>on the</span>
              <span className="text-sui-blue font-bold">Sui Network</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="#features" className="hover:text-sui-blue transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link href="#donate" className="hover:text-sui-blue transition-colors">
                  Donate
                </Link>
              </li>
              <li>
                <Link href="#leaderboard" className="hover:text-sui-blue transition-colors">
                  Leaderboard
                </Link>
              </li>
              <li>
                <Link href="/profile" className="hover:text-sui-blue transition-colors">
                  My Profile
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-bold text-lg mb-4">Resources</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a
                  href="https://sui.io"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-sui-blue transition-colors"
                >
                  Sui Docs
                </a>
              </li>
              <li>
                <a
                  href="https://walrus.site"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-sui-blue transition-colors"
                >
                  Walrus Storage
                </a>
              </li>
              <li>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-sui-blue transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-sui-blue transition-colors"
                >
                  Documentation
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Links & Copyright */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2025 ChainCred. All rights reserved.
          </p>

          <div className="flex items-center space-x-4">
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 glass hover:glass-strong rounded-lg flex items-center justify-center transition-all hover:scale-110"
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 glass hover:glass-strong rounded-lg flex items-center justify-center transition-all hover:scale-110"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://discord.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 glass hover:glass-strong rounded-lg flex items-center justify-center transition-all hover:scale-110"
            >
              <MessageCircle className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

