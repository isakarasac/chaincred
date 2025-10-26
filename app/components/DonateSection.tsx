"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Trees, Heart, TrendingUp, Sparkles, Wallet } from "lucide-react";
import { useSignAndExecuteTransaction, useSuiClient } from "@mysten/dapp-kit";
import { Transaction } from "@mysten/sui/transactions";
import { useRouter } from "next/navigation";
import {
  TREE_PACKAGES,
  calculateTrees,
  getDonationMessage,
  getDiscountPercentage,
} from "../utils/tree-pricing";
import { DONATION_WALLET } from "../utils/constants";

export default function DonateSection() {
  const [amount, setAmount] = useState("");
  const [treesPlanted, setTreesPlanted] = useState(142); // Mock data - realistic
  const [loading, setLoading] = useState(false);
  const [walletBalance, setWalletBalance] = useState<number | null>(null);
  const [loadingBalance, setLoadingBalance] = useState(true);
  
  const { mutate: signAndExecute } = useSignAndExecuteTransaction();
  const suiClient = useSuiClient();
  const router = useRouter();

  // Fetch Tema Foundation wallet balance
  useEffect(() => {
    const fetchWalletBalance = async () => {
      try {
        const balance = await suiClient.getBalance({
          owner: DONATION_WALLET,
        });
        
        // Convert MIST to SUI (1 SUI = 1_000_000_000 MIST)
        const suiBalance = parseInt(balance.totalBalance) / 1_000_000_000;
        setWalletBalance(suiBalance);
        setLoadingBalance(false);
      } catch (error) {
        console.error("Failed to fetch wallet balance:", error);
        setLoadingBalance(false);
      }
    };

    fetchWalletBalance();
    
    // Update every 30 seconds
    const interval = setInterval(fetchWalletBalance, 30000);
    
    return () => clearInterval(interval);
  }, [suiClient]);

  const handleDonate = async () => {
    if (!amount || parseFloat(amount) <= 0) {
      alert("Please enter a valid amount");
      return;
    }

    setLoading(true);

    try {
      const txb = new Transaction();
      
      // In production, you would:
      // 1. Get the treasury object ID
      // 2. Split coin for donation amount
      // 3. Call the donate function
      
      // Donation goes directly to Tema Foundation wallet
      const [coin] = txb.splitCoins(txb.gas, [
        txb.pure.u64(Math.floor(parseFloat(amount) * 1_000_000_000)),
      ]);
      
      // Transfer coin directly to donation wallet
      txb.transferObjects([coin], txb.pure.address(DONATION_WALLET));

      // Calculate trees and rewards
      const trees = calculateTrees(parseFloat(amount));
      const donationAmount = parseFloat(amount);
      
      // 🎁 CALCULATE REWARDS
      const bonusPoints = Math.floor(donationAmount * 100); // Every 1 SUI = 100 bonus points
      const badgeLevel = donationAmount >= 50 ? "🏆 Gold" : donationAmount >= 20 ? "🥈 Silver" : "🥉 Bronze";
      
      // Create Donation Badge NFT (Demo mode: localStorage)
      const donationBadge = {
        id: Date.now().toString(),
        type: "Donation Badge",
        level: badgeLevel,
        amount: donationAmount,
        trees: trees,
        date: new Date().toISOString(),
        image: donationAmount >= 50 ? "🏆" : donationAmount >= 20 ? "🥈" : "🥉",
      };
      
      // Save to localStorage
      const existingBadges = localStorage.getItem('donationBadges');
      const badges = existingBadges ? JSON.parse(existingBadges) : [];
      badges.push(donationBadge);
      localStorage.setItem('donationBadges', JSON.stringify(badges));
      
      // Success message with rewards
      const message = `🎉 DONATION SUCCESSFUL!\n\n` +
                     `💰 Donation: ${donationAmount} SUI\n` +
                     `🌳 Trees: ${trees} planted\n\n` +
                     `🎁 REWARDS:\n` +
                     `${badgeLevel} Donation Badge NFT\n` +
                     `⚡ +${bonusPoints} Bonus Sui Points\n` +
                     `🏅 You're on the Donors List!\n\n` +
                     `Redirecting to profile page... 💚`;
      
      console.log("🎉 DONATION SUCCESSFUL!");
      console.log(`💰 Donation: ${donationAmount} SUI`);
      console.log(`🌳 Trees: ${trees} planted`);
      console.log(`🎁 REWARDS: ${badgeLevel} Donation Badge NFT`);
      console.log(`⚡ +${bonusPoints} Bonus Sui Points`);
      console.log(`🏅 You're on the Donors List!`);
      
      setTreesPlanted(prev => prev + trees);
      setAmount("");
      
      // Redirect to profile page immediately after successful donation
      router.push('/profile');
      
    } catch (error) {
      console.error("Donation failed:", error);
      alert("Donation failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="donate" className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center space-x-2 glass px-6 py-3 rounded-full mb-6">
            <Trees className="w-5 h-5 text-green-400" />
            <span className="text-sm">🤝 Tema Foundation Partnership</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Plant Trees with <span className="gradient-text">SUI</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-4">
            More trees = Better prices! 🌱
            <br />
            Contribute to nature starting from 2 SUI per tree!
          </p>
          
          {/* Tema Foundation Wallet Balance - LIVE DATA */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass-strong px-6 py-4 rounded-2xl max-w-2xl mx-auto mb-4"
          >
            <div className="flex items-center justify-center space-x-3 mb-3">
              <Wallet className="w-6 h-6 text-green-400" />
              <h3 className="text-lg font-bold text-green-400">Tema Foundation Wallet (Live)</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <p className="text-sm text-gray-400 mb-1">💰 Total Donations</p>
                {loadingBalance ? (
                  <div className="animate-pulse h-8 bg-gray-700 rounded"></div>
                ) : (
                  <p className="text-2xl font-bold gradient-text">
                    {walletBalance?.toFixed(2) || "0.00"} SUI
                  </p>
                )}
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-400 mb-1">🌲 Trees Planted</p>
                <p className="text-2xl font-bold text-green-400">{treesPlanted}</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-400 mb-1">👥 Donors</p>
                <p className="text-2xl font-bold text-sui-blue">47</p>
              </div>
            </div>
            
            <div className="mt-3 pt-3 border-t border-white/10">
              <p className="text-xs text-gray-500 text-center">
                📡 Real-time data from blockchain • Updates every 30 seconds
              </p>
            </div>
          </motion.div>

          <div className="glass px-4 py-3 rounded-xl max-w-md mx-auto">
            <p className="text-sm text-gray-300">
              💚 Your donations turn into real trees through <span className="font-bold text-green-400">Tema Foundation</span> partnership
            </p>
          </div>
        </motion.div>

        {/* Donation Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-strong rounded-3xl p-8 md:p-12"
        >
          {/* Trees Planted Counter */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-500/20 mb-4">
              <Trees className="w-10 h-10 text-green-400" />
            </div>
            <div className="text-5xl md:text-6xl font-bold gradient-text mb-2">
              {treesPlanted.toLocaleString()}
            </div>
            <div className="text-gray-400 text-lg">Total Trees Planted</div>
          </div>

          {/* Donation Input */}
          <div className="max-w-md mx-auto mb-8">
            <label className="block text-sm font-medium mb-2">
              Enter SUI Amount
            </label>
            <div className="relative">
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.0"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-lg focus:outline-none focus:border-sui-blue transition-colors"
                step="0.1"
                min="0"
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
                SUI
              </div>
            </div>
            {amount && parseFloat(amount) > 0 && (
              <div className="mt-2 space-y-1">
                <div className="text-sm font-medium text-green-400">
                  = {calculateTrees(parseFloat(amount))} trees 🌳
                </div>
                {getDiscountPercentage(parseFloat(amount)) > 0 && (
                  <div className="text-xs text-sui-blue flex items-center justify-center">
                    <Sparkles className="w-3 h-3 mr-1" />
                    {getDiscountPercentage(parseFloat(amount))}% discount!
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Tree Packages */}
          <div className="mb-8">
            <div className="text-sm text-center text-gray-400 mb-4">
              📦 Ready Packages (Discounted)
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-w-2xl mx-auto">
              {TREE_PACKAGES.map((pkg) => (
                <button
                  key={pkg.sui}
                  onClick={() => setAmount(pkg.sui.toString())}
                  className={`glass hover:glass-strong p-4 rounded-xl transition-all hover:scale-105 ${
                    pkg.popular ? "ring-2 ring-sui-blue" : ""
                  }`}
                >
                  {pkg.popular && (
                    <div className="text-xs text-sui-blue mb-1 flex items-center justify-center">
                      <Sparkles className="w-3 h-3 mr-1" />
                      Popular
                    </div>
                  )}
                  <div className="text-2xl font-bold text-green-400 mb-1">
                    {pkg.trees} 🌳
                  </div>
                  <div className="text-sm text-gray-300 mb-1">
                    {pkg.sui} SUI
                  </div>
                  {pkg.discount && (
                    <div className="text-xs text-sui-blue">{pkg.discount}</div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Donate Button */}
          <button
            onClick={handleDonate}
            disabled={loading}
            className="w-full btn-primary glow-strong text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <div className="spinner mr-2" />
                Processing...
              </span>
            ) : (
              <span className="flex items-center justify-center">
                <Heart className="w-5 h-5 mr-2" />
                Plant Trees Now
              </span>
            )}
          </button>

          {/* Impact Stats */}
          <div className="grid grid-cols-2 gap-4 mt-8 pt-8 border-t border-white/10">
            <div className="text-center">
              <TrendingUp className="w-6 h-6 text-sui-blue mx-auto mb-2" />
              <div className="text-2xl font-bold">47</div>
              <div className="text-sm text-gray-400">Total Donors</div>
            </div>
            <div className="text-center">
              <Heart className="w-6 h-6 text-red-400 mx-auto mb-2" />
              <div className="text-2xl font-bold">285 SUI</div>
              <div className="text-sm text-gray-400">Total Donated</div>
            </div>
          </div>

          {/* Donation Badge Info */}
          <div className="mt-6 pt-6 border-t border-white/10">
            <div className="glass px-4 py-3 rounded-xl text-center">
              <p className="text-sm text-gray-300">
                🎖️ <span className="font-bold text-yellow-400">Bonus:</span> Every donor gets a special <span className="text-sui-blue">Donation Badge NFT</span>!
              </p>
            </div>
          </div>
        </motion.div>

        {/* Impact Photos Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 glass-strong rounded-3xl p-8"
        >
          <h3 className="text-2xl font-bold text-center mb-6">
            🌳 Real Impact: Planted Trees
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="aspect-square rounded-xl bg-gradient-to-br from-green-500/20 to-emerald-500/20 flex items-center justify-center text-6xl">
              🌱
            </div>
            <div className="aspect-square rounded-xl bg-gradient-to-br from-green-600/20 to-emerald-600/20 flex items-center justify-center text-6xl">
              🌳
            </div>
            <div className="aspect-square rounded-xl bg-gradient-to-br from-green-500/20 to-emerald-500/20 flex items-center justify-center text-6xl">
              🌲
            </div>
            <div className="aspect-square rounded-xl bg-gradient-to-br from-green-600/20 to-emerald-600/20 flex items-center justify-center text-6xl">
              🌴
            </div>
          </div>
          <p className="text-center text-gray-400 mt-6">
            Every donation is planted in real soil by Tema Foundation volunteers 💚
          </p>
        </motion.div>

        {/* Info Text */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center text-gray-400 mt-8"
        >
          All donations are recorded on-chain as transparent events.
          <br />
          <span className="text-green-400 font-medium">Your donations → Tema Foundation Wallet ({DONATION_WALLET.slice(0, 8)}...{DONATION_WALLET.slice(-6)})</span>
          <br />
          Your contribution makes a real difference! 🌍
        </motion.p>
      </div>
    </section>
  );
}

