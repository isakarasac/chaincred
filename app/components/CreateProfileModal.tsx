"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { X, Upload, Loader } from "lucide-react";
import { useSignAndExecuteTransaction, useCurrentAccount } from "@mysten/dapp-kit";
import { useRouter } from "next/navigation";
import { uploadToWalrus } from "../utils/walrus";
import { createProfileTx } from "../utils/contract-calls";

interface CreateProfileModalProps {
  onClose: () => void;
  onSuccess: (profileId: string) => void;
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
  const router = useRouter();

  // Ensure modal closes when profile is successfully created
  useEffect(() => {
    const profileId = localStorage.getItem('userProfileId');
    if (profileId && profileId.trim() !== '') {
      console.log("[modal] Profile ID found in localStorage, closing modal");
      onClose();
    }
  }, [onClose]);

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

    console.log("🟡 Creating profile request received", {
      handle,
      bioLength: bio.length,
      hasAvatar: Boolean(avatarFile),
      address: currentAccount.address,
    });

    setLoading(true);
    localStorage.setItem("profileCreationPending", "true");
    localStorage.setItem("pendingProfileAddress", currentAccount.address);

    try {
      let avatarUrl = "🎯"; // Default emoji avatar

      // Upload avatar to Walrus if file is provided
      if (avatarFile) {
        console.log("🟡 Uploading avatar to Walrus");
        setUploadProgress("Uploading to Walrus...");
        const walrusResponse = await uploadToWalrus(avatarFile);
        
        if (walrusResponse.blobId) {
          console.log("✅ Walrus upload complete:", walrusResponse);
          avatarUrl = `https://aggregator.walrus-testnet.walrus.space/v1/${walrusResponse.blobId}`;
        } else {
          console.warn("⚠️ Walrus upload response missing blobId:", walrusResponse);
        }
      }

      setUploadProgress("Creating on-chain profile...");

      // Create transaction using clean wrapper function
      const txb = createProfileTx(handle, bio, avatarUrl);

      signAndExecute(
        { transaction: txb as any },
        {
          onSuccess: (result) => {
            console.log("✅ Profile created successfully:", result);
            
            // Try to get profile ID from events first (most reliable)
            const events = (result as any).effects?.events || [];
            console.log("📋 Events:", events);
            
            let profileId = null;
            
            // Look for ProfileCreated event
            const profileCreatedEvent = events.find((event: any) => 
              event.type && event.type.includes('ProfileCreated')
            );
            
            if (profileCreatedEvent && profileCreatedEvent.parsedJson) {
              profileId = profileCreatedEvent.parsedJson.profile_id;
              console.log("🎯 Found Profile ID from event:", profileId);
            } else {
              // Fallback: try to get from created objects
              const createdObjects = (result as any).effects?.created || [];
              console.log("📦 Created objects:", createdObjects);
              
              const profileObject = createdObjects.find((obj: any) => 
                obj.owner && typeof obj.owner === 'object' && 'AddressOwner' in obj.owner
              );
              
              if (profileObject) {
                profileId = profileObject.reference.objectId;
                console.log("🔍 Found Profile ID from created objects:", profileId);
              }
            }
            
            if (profileId) {
              localStorage.setItem('userProfileId', profileId);
              console.log("💾 Saved Profile ID to localStorage:", profileId);
              
              // Verify it was saved
              const savedId = localStorage.getItem('userProfileId');
              console.log("✅ Verification - Profile ID in localStorage:", savedId);
              
              console.log("🎉 Profile created on Sui blockchain!");

              localStorage.removeItem('profileCreationPending');
              localStorage.removeItem('pendingProfileAddress');
              
              // Close modal first
              onSuccess(profileId);
              
              // Small delay to ensure localStorage is updated, then redirect
              setTimeout(() => {
                if (typeof window !== "undefined" && window.location.pathname === "/profile") {
                  console.log("ℹ️ Already on /profile — skipping push and scrolling to top");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                } else {
                  console.log("➡️ Navigating to /profile after creation");
                  router.push('/profile');
                }
              }, 100);
            } else {
              console.error("❌ Could not find Profile ID in transaction result");
              console.log("Full result:", result);
              
              // Last resort: try to find profile by user address
              if (currentAccount?.address) {
                console.log("🔍 Attempting to find profile by user address:", currentAccount.address);
                
                // We'll set a temporary flag and let the profile page handle it
                localStorage.setItem('profileCreationPending', 'true');
                localStorage.setItem('pendingProfileAddress', currentAccount.address);
              }
              
              // Still call onSuccess and redirect - user can try again
              onSuccess("");
              setTimeout(() => {
                if (typeof window !== "undefined" && window.location.pathname === "/profile") {
                  console.log("ℹ️ Already on /profile — skipping push and scrolling to top");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                } else {
                  router.push('/profile');
                }
              }, 100);
            }
          },
          onError: (error) => {
            console.error("❌ Failed to create profile:", error);
            alert(`Failed to create profile: ${error.message || "Unknown error"}`);
            localStorage.removeItem('profileCreationPending');
            localStorage.removeItem('pendingProfileAddress');
          },
        }
      );
    } catch (error) {
      console.error("❌ Error creating profile:", error);
      alert("Failed to create profile");
      localStorage.removeItem('profileCreationPending');
      localStorage.removeItem('pendingProfileAddress');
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
