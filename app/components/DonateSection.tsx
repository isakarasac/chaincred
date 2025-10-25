"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Trees, Heart, TrendingUp, Sparkles } from "lucide-react";
import { useSignAndExecuteTransaction, useSuiClient } from "@mysten/dapp-kit";
import { TransactionBlock } from "@mysten/sui.js/transactions";
import {
  TREE_PACKAGES,
  calculateTrees,
  getDonationMessage,
  getDiscountPercentage,
} from "../utils/tree-pricing";

export default function DonateSection() {
  const [amount, setAmount] = useState("");
  const [treesPlanted, setTreesPlanted] = useState(1547); // Mock data
  const [loading, setLoading] = useState(false);
  
  const { mutate: signAndExecute } = useSignAndExecuteTransaction();
  const suiClient = useSuiClient();

  const handleDonate = async () => {
    if (!amount || parseFloat(amount) <= 0) {
      alert("Please enter a valid amount");
      return;
    }

    setLoading(true);

    try {
      const txb = new TransactionBlock();
      
      // In production, you would:
      // 1. Get the treasury object ID
      // 2. Split coin for donation amount
      // 3. Call the donate function
      
      // Example transaction (uncomment when smart contract is deployed):
      /*
      const [coin] = txb.splitCoins(txb.gas, [
        txb.pure(Math.floor(parseFloat(amount) * 1_000_000_000)),
      ]);
      
      txb.moveCall({
        target: `${PACKAGE_ID}::main::donate`,
        arguments: [
          txb.object(TREASURY_ID),
          coin,
          txb.object(STATS_ID),
        ],
      });
      */

      // Calculate trees based on new pricing
      const trees = calculateTrees(parseFloat(amount));
      const message = getDonationMessage(trees, parseFloat(amount));
      
      // For demo purposes, show success message
      alert(`Teşekkürler! ${message}`);
      setTreesPlanted(prev => prev + trees);
      setAmount("");
      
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
            <span className="text-sm">Environmental Impact</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Plant Trees with <span className="gradient-text">SUI</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Daha fazla ağaç = Daha iyi fiyat! 🌱
            <br />
            1 ağaç 2 SUI'den başlayan fiyatlarla doğaya katkı sağlayın!
          </p>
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
                  = {calculateTrees(parseFloat(amount))} ağaç 🌳
                </div>
                {getDiscountPercentage(parseFloat(amount)) > 0 && (
                  <div className="text-xs text-sui-blue flex items-center justify-center">
                    <Sparkles className="w-3 h-3 mr-1" />
                    {getDiscountPercentage(parseFloat(amount))}% indirim!
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Tree Packages */}
          <div className="mb-8">
            <div className="text-sm text-center text-gray-400 mb-4">
              📦 Hazır Paketler (İndirimli)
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
                      Popüler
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
              <div className="text-2xl font-bold">324</div>
              <div className="text-sm text-gray-400">Total Donors</div>
            </div>
            <div className="text-center">
              <Heart className="w-6 h-6 text-red-400 mx-auto mb-2" />
              <div className="text-2xl font-bold">1,547 SUI</div>
              <div className="text-sm text-gray-400">Total Donated</div>
            </div>
          </div>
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
          Your contribution makes a real difference! 🌍
        </motion.p>
      </div>
    </section>
  );
}

