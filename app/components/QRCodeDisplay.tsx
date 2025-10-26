"use client";

import { motion } from "framer-motion";
import QRCode from "react-qr-code";
import { Share2 } from "lucide-react";

interface QRCodeDisplayProps {
  url: string;
  handle: string;
}

export default function QRCodeDisplay({ url, handle }: QRCodeDisplayProps) {

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${handle}'s ChainCred Profile`,
          text: "Check out my on-chain identity!",
          url: url,
        });
      } catch (error) {
        console.error("Error sharing:", error);
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(url);
      alert("Link copied to clipboard!");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="glass-strong rounded-2xl p-6"
    >
      <h3 className="text-xl font-bold mb-4">Share Your Profile</h3>

      {/* QR Code */}
      <div className="bg-white/5 rounded-lg p-3 mb-4">
        <p className="text-sm text-gray-400 mb-1">Your Public Profile</p>
        <a 
          href={url} 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-sm font-mono break-all text-sui-blue hover:text-blue-300 underline cursor-pointer"
        >
          {url}
        </a>
        <p className="text-xs text-gray-500 mt-1">📱 Scan QR or click link to open</p>
      </div>

      {/* QR Code Display */}
      <div className="flex justify-center mb-4">
        <div className="bg-white p-4 rounded-xl">
          <QRCode
            value={url}
            size={200}
            style={{ height: "auto", maxWidth: "100%", width: "100%" }}
          />
        </div>
      </div>

      {/* Profile URL - Direct Link (No Click) */}
      

      {/* Action Buttons */}
      <div className="flex space-x-3">
      
        <button
          onClick={handleShare}
          className="btn-primary flex-1 py-2 text-sm inline-flex items-center justify-center space-x-2"
        >
          <Share2 className="w-4 h-4" />
          <span>Share</span>
        </button>
      </div>
    </motion.div>
  );
}

