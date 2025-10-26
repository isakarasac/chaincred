"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
  Plus,
  ExternalLink,
  Eye,
  EyeOff,
  Trash2,
  Link as LinkIcon,
} from "lucide-react";
import { useSignAndExecuteTransaction, useCurrentAccount } from "@mysten/dapp-kit";
import { addLinkTx, recordClickTx, toggleLinkTx } from "../utils/contract-calls";

interface Link {
  title: string;
  url: string;
  clicks: number;
  active: boolean;
}

interface LinksManagerProps {
  links: Link[];
  profile: any;
}

export default function LinksManager({ links, profile }: LinksManagerProps) {
  const [linksList, setLinksList] = useState(links);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newLinkTitle, setNewLinkTitle] = useState("");
  const [newLinkUrl, setNewLinkUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const account = useCurrentAccount();
  const { mutate: signAndExecute } = useSignAndExecuteTransaction();

  const handleAddLink = async () => {
    if (!newLinkTitle || !newLinkUrl) {
      alert("⚠️ Please fill all fields");
      return;
    }

    if (!account) {
      alert("⚠️ Please connect your wallet first!");
      return;
    }

    const profileId = localStorage.getItem('userProfileId');
    if (!profileId) {
      alert("⚠️ No profile found! Please create a profile first.");
      return;
    }

    setLoading(true);

    try {
      // ✅ Blockchain call using clean wrapper
      const txb = addLinkTx(profileId, newLinkTitle, newLinkUrl);

      signAndExecute(
        { transaction: txb as any },
        {
          onSuccess: (result) => {
            console.log("✅ Link added:", result.digest);
            
            // Update local state
            setLinksList([
              ...linksList,
              {
                title: newLinkTitle,
                url: newLinkUrl,
                clicks: 0,
                active: true,
              },
            ]);

            setNewLinkTitle("");
            setNewLinkUrl("");
            setShowAddModal(false);
            setLoading(false);
            
            alert("✅ Link added to blockchain!");
          },
          onError: (error) => {
            console.error("❌ Failed to add link:", error);
            alert("❌ Failed to add link. Please try again.");
            setLoading(false);
          }
        }
      );
    } catch (error) {
      console.error("Failed to add link:", error);
      alert("Failed to add link");
      setLoading(false);
    }
  };

  const handleToggleLink = (index: number) => {
    const updated = [...linksList];
    updated[index].active = !updated[index].active;
    setLinksList(updated);
  };

  const handleDeleteLink = (index: number) => {
    const updated = linksList.filter((_, i) => i !== index);
    setLinksList(updated);
  };

  const handleRecordClick = (index: number) => {
    if (!account) {
      alert("⚠️ Please connect your wallet to earn rewards!");
      return;
    }

    const profileId = localStorage.getItem('userProfileId');
    if (!profileId) {
      alert("⚠️ No profile found!");
      return;
    }

    // ✅ Blockchain call to record click and earn points
    const txb = recordClickTx(profileId, index);

    signAndExecute(
      { transaction: txb },
      {
        onSuccess: (result) => {
          console.log("✅ Click recorded:", result.digest);
          
          // Update local state
          const updated = [...linksList];
          updated[index].clicks += 1;
          setLinksList(updated);
          
          // Show reward notification (+1 Sui Point)
          const notification = document.createElement('div');
          notification.className = 'fixed top-24 right-4 z-50 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-3 rounded-xl shadow-2xl animate-bounce';
          notification.innerHTML = `
            <div class="flex items-center space-x-2">
              <span class="text-2xl">💰</span>
              <div>
                <div class="font-bold">+1 Sui Point Earned!</div>
                <div class="text-xs opacity-90">Recorded on blockchain</div>
              </div>
            </div>
          `;
          document.body.appendChild(notification);
          
          setTimeout(() => {
            notification.remove();
          }, 3000);
        },
        onError: (error) => {
          console.error("❌ Failed to record click:", error);
          // Silently fail for better UX (don't block navigation)
        }
      }
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="glass-strong rounded-2xl p-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">My Links</h2>
        <button
          onClick={() => setShowAddModal(true)}
          className="btn-primary py-2 px-4 text-sm inline-flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add Link</span>
        </button>
      </div>

      {/* Links List */}
      <div className="space-y-3">
        {linksList.map((link, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`glass hover:glass-strong rounded-xl p-4 transition-all ${
              !link.active ? "opacity-50" : ""
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <LinkIcon className="w-4 h-4 text-sui-blue" />
                  <h3 className="font-bold">{link.title}</h3>
                </div>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleRecordClick(index)}
                  className="text-sm text-gray-400 hover:text-sui-blue transition-colors inline-flex items-center space-x-1"
                >
                  <span>{link.url}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <div className="text-sm mt-2 flex items-center justify-between">
                  <span className="text-gray-500">{link.clicks} clicks</span>
                  <span className="text-green-400 font-semibold text-xs">
                    💰 +0.001 SUI per click
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleToggleLink(index)}
                  className="glass hover:glass-strong p-2 rounded-lg transition-all"
                  title={link.active ? "Hide" : "Show"}
                >
                  {link.active ? (
                    <Eye className="w-4 h-4" />
                  ) : (
                    <EyeOff className="w-4 h-4" />
                  )}
                </button>
                <button
                  onClick={() => handleDeleteLink(index)}
                  className="glass hover:glass-strong p-2 rounded-lg transition-all text-red-400"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}

        {linksList.length === 0 && (
          <div className="text-center py-12 text-gray-400">
            <LinkIcon className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No links yet. Add your first link!</p>
          </div>
        )}
      </div>

      {/* Add Link Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-strong rounded-2xl p-8 max-w-md w-full"
          >
            <h3 className="text-2xl font-bold mb-6">Add New Link</h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Link Title
                </label>
                <input
                  type="text"
                  value={newLinkTitle}
                  onChange={(e) => setNewLinkTitle(e.target.value)}
                  placeholder="My Website"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-sui-blue transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">URL</label>
                <input
                  type="url"
                  value={newLinkUrl}
                  onChange={(e) => setNewLinkUrl(e.target.value)}
                  placeholder="https://example.com"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-sui-blue transition-colors"
                />
              </div>
            </div>

            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => setShowAddModal(false)}
                className="btn-secondary flex-1"
                disabled={loading}
              >
                Cancel
              </button>
              <button
                onClick={handleAddLink}
                className="btn-primary flex-1"
                disabled={loading}
              >
                {loading ? "Adding..." : "Add Link"}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
}

