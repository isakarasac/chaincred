"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { X, Upload, Loader } from "lucide-react";
import { useSignAndExecuteTransaction, useCurrentAccount } from "@mysten/dapp-kit";
import { TransactionBlock } from "@mysten/sui.js/transactions";
import { uploadToWalrus } from "../utils/walrus";

interface CreateProfileModalProps {
  onClose: () => void;
  onSuccess: () => void;
}

export default function CreateProfileModal({
  onClose,
  onSuccess,
}: CreateProfileModalProps) {
  const [handle, setHandle] = useState("");
  const [bio, setBio] = useState("");
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState("");

  const currentAccount = useCurrentAccount();
  const { mutate: signAndExecute } = useSignAndExecuteTransaction();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAvatarFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCreateProfile = async () => {
    if (!handle || !bio) {
      alert("Please fill in all fields");
      return;
    }

    if (!currentAccount) {
      alert("Please connect your wallet");
      return;
    }

    setLoading(true);

    try {
      let avatarUrl = "🎯"; // Default emoji avatar

      // Upload avatar to Walrus if file is provided
      if (avatarFile) {
        setUploadProgress("Uploading to Walrus...");
        const walrusResponse = await uploadToWalrus(avatarFile);
        
        if (walrusResponse.blobId) {
          avatarUrl = `https://aggregator.walrus-testnet.walrus.space/v1/${walrusResponse.blobId}`;
        }
      }

      setUploadProgress("Creating on-chain profile...");

      // In production, call smart contract
      /*
      const txb = new TransactionBlock();
      
      txb.moveCall({
        target: `${PACKAGE_ID}::main::create_profile`,
        arguments: [
          txb.pure(handle),
          txb.pure(bio),
          txb.pure(avatarUrl),
          txb.object(STATS_OBJECT_ID),
        ],
      });

      signAndExecute(
        { transactionBlock: txb },
        {
          onSuccess: (result) => {
            console.log("Profile created:", result);
            onSuccess();
          },
          onError: (error) => {
            console.error("Failed to create profile:", error);
            alert("Failed to create profile");
          },
        }
      );
      */

      // For demo purposes
      setTimeout(() => {
        onSuccess();
      }, 1000);
    } catch (error) {
      console.error("Error creating profile:", error);
      alert("Failed to create profile");
    } finally {
      setLoading(false);
      setUploadProgress("");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-strong rounded-2xl p-8 max-w-lg w-full relative"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 glass hover:glass-strong p-2 rounded-lg transition-all"
          disabled={loading}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <h2 className="text-3xl font-bold mb-2">Create Your Profile</h2>
        <p className="text-gray-400 mb-6">
          Build your on-chain identity on Sui
        </p>

        {/* Form */}
        <div className="space-y-4">
          {/* Handle */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Handle <span className="text-red-400">*</span>
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                @
              </span>
              <input
                type="text"
                value={handle}
                onChange={(e) => setHandle(e.target.value.toLowerCase())}
                placeholder="yourhandle"
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-8 pr-4 py-3 focus:outline-none focus:border-sui-blue transition-colors"
                disabled={loading}
              />
            </div>
          </div>

          {/* Bio */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Bio <span className="text-red-400">*</span>
            </label>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Tell us about yourself..."
              rows={3}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-sui-blue transition-colors resize-none"
              disabled={loading}
            />
          </div>

          {/* Avatar Upload */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Profile Picture (Optional - Walrus Storage)
            </label>
            <div className="flex items-center space-x-4">
              {avatarPreview ? (
                <img
                  src={avatarPreview}
                  alt="Avatar preview"
                  className="w-20 h-20 rounded-full object-cover"
                />
              ) : (
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-sui-blue to-sui-light flex items-center justify-center text-3xl">
                  🎯
                </div>
              )}
              <label className="btn-secondary py-2 px-4 text-sm cursor-pointer inline-flex items-center space-x-2">
                <Upload className="w-4 h-4" />
                <span>Upload</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                  disabled={loading}
                />
              </label>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Images stored securely on Walrus decentralized storage
            </p>
          </div>
        </div>

        {/* Progress */}
        {uploadProgress && (
          <div className="mt-4 flex items-center justify-center space-x-2 text-sm text-sui-blue">
            <Loader className="w-4 h-4 animate-spin" />
            <span>{uploadProgress}</span>
          </div>
        )}

        {/* Actions */}
        <div className="flex space-x-3 mt-6">
          <button
            onClick={onClose}
            className="btn-secondary flex-1"
            disabled={loading}
          >
            Cancel
          </button>
          <button
            onClick={handleCreateProfile}
            className="btn-primary flex-1"
            disabled={loading}
          >
            {loading ? "Creating..." : "Create Profile"}
          </button>
        </div>

        {/* Info */}
        <p className="text-xs text-gray-500 text-center mt-4">
          Profile creation will be recorded on the Sui blockchain
        </p>
      </motion.div>
    </div>
  );
}

