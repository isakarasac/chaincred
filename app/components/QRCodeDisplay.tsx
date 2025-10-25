"use client";

import { motion } from "framer-motion";
import QRCode from "react-qr-code";
import { Download, Share2 } from "lucide-react";

interface QRCodeDisplayProps {
  url: string;
  handle: string;
}

export default function QRCodeDisplay({ url, handle }: QRCodeDisplayProps) {
  const handleDownload = () => {
    const svg = document.getElementById("qr-code");
    if (!svg) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();

    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx?.drawImage(img, 0, 0);
      const pngFile = canvas.toDataURL("image/png");

      const downloadLink = document.createElement("a");
      downloadLink.download = `${handle}-qr-code.png`;
      downloadLink.href = pngFile;
      downloadLink.click();
    };

    img.src = "data:image/svg+xml;base64," + btoa(svgData);
  };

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
      <div className="bg-white p-4 rounded-xl mb-4">
        <QRCode
          id="qr-code"
          value={url}
          size={256}
          style={{ height: "auto", maxWidth: "100%", width: "100%" }}
          viewBox={`0 0 256 256`}
        />
      </div>

      {/* Profile URL */}
      <div className="bg-white/5 rounded-lg p-3 mb-4">
        <p className="text-sm text-gray-400 mb-1">Your Profile URL</p>
        <p className="text-sm font-mono break-all">{url}</p>
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-3">
        <button
          onClick={handleDownload}
          className="btn-secondary flex-1 py-2 text-sm inline-flex items-center justify-center space-x-2"
        >
          <Download className="w-4 h-4" />
          <span>Download</span>
        </button>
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

