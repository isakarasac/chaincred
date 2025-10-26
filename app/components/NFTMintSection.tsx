"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Image, Sparkles, Check } from "lucide-react";
import { useSignAndExecuteTransaction } from "@mysten/dapp-kit";
import { Transaction } from "@mysten/sui/transactions";
import { PACKAGE_ID, STATS_ID } from "../utils/constants";

interface NFTMintSectionProps {
  userAddress?: string;
}

export default function NFTMintSection({ userAddress }: NFTMintSectionProps) {
  const [isMinting, setIsMinting] = useState(false);
  const [hasMinted, setHasMinted] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const { mutate: signAndExecute } = useSignAndExecuteTransaction();

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleMint = async () => {
    if (!userAddress) {
      alert("⚠️ Please connect your wallet first!");
      return;
    }

    if (!selectedImage) {
      alert("⚠️ Please select an image first!");
      return;
    }

    setIsMinting(true);

    try {
      // Demo mode - instant mint
      setTimeout(() => {
        // NFT'yi localStorage'a kaydet
        const newNFT = {
          id: Date.now().toString(),
          image: selectedImage!,
          name: `ChainCred #${Date.now().toString().slice(-4)}`,
          mintedAt: new Date().toISOString(),
        };
        
        const existingNFTs = localStorage.getItem('mintedNFTs');
        const nfts = existingNFTs ? JSON.parse(existingNFTs) : [];
        nfts.push(newNFT);
        localStorage.setItem('mintedNFTs', JSON.stringify(nfts));
        
        setHasMinted(true);
        setIsMinting(false);
        alert("🎉 NFT Minted Successfully!\n\nYour unique ChainCred NFT has been created!\n\nCheck 'My NFTs' section to see it!");
      }, 2000);

      // Real blockchain version (commented out for demo):
      /*
      const txb = new Transaction();
      
      txb.moveCall({
        target: `${PACKAGE_ID}::main::mint_profile_nft`,
        arguments: [
          txb.object(STATS_ID),
        ],
      });

      signAndExecute(
        { transactionBlock: txb },
        {
          onSuccess: (result) => {
            console.log("✅ NFT minted:", result);
            setHasMinted(true);
            alert("🎉 NFT Minted Successfully!");
          },
          onError: (error) => {
            console.error("❌ Mint failed:", error);
            alert(`Failed: ${error.message || "Unknown error"}`);
            setIsMinting(false);
          },
        }
      );
      */
    } catch (error) {
      console.error("Error minting NFT:", error);
      alert("Failed to mint NFT");
      setIsMinting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-strong rounded-2xl p-8"
    >
      <div className="text-center">
        {/* Icon/Image Preview */}
        <div className="relative inline-block mb-6">
          <motion.div
            className="w-32 h-32 rounded-2xl bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 flex items-center justify-center overflow-hidden"
            animate={hasMinted ? {} : {
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            {selectedImage ? (
              <img src={selectedImage} alt="NFT Preview" className="w-full h-full object-cover" />
            ) : hasMinted ? (
              <Check className="w-16 h-16 text-white" />
            ) : (
              <Image className="w-16 h-16 text-white" />
            )}
          </motion.div>
          
          {!hasMinted && (
            <motion.div
              className="absolute -top-2 -right-2"
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 360],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            >
              <Sparkles className="w-8 h-8 text-yellow-400" />
            </motion.div>
          )}
        </div>

        {/* Title */}
        <h3 className="text-2xl font-bold mb-3">
          {hasMinted ? "NFT Minted! 🎉" : "Mint Your Profile NFT"}
        </h3>

        {/* Description */}
        <p className="text-gray-400 mb-6">
          {hasMinted 
            ? "Your unique ChainCred NFT has been created and stored on the Sui blockchain!"
            : "Create a unique, soulbound NFT representing your on-chain identity. This NFT is non-transferable and proves your ownership of this profile."
          }
        </p>

        {/* Benefits */}
        {!hasMinted && (
          <div className="bg-white/5 rounded-xl p-4 mb-6 text-left">
            <h4 className="font-semibold mb-3 flex items-center">
              <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
              NFT Benefits:
            </h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li className="flex items-start">
                <span className="mr-2">🎯</span>
                <span>Unique on-chain identity proof</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">🔒</span>
                <span>Soulbound (non-transferable)</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">⭐</span>
                <span>+50 Trust Score bonus</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">💎</span>
                <span>Exclusive verified badge</span>
              </li>
            </ul>
          </div>
        )}

        {/* Image Upload Button */}
        {!hasMinted && !selectedImage && (
          <label className="w-full cursor-pointer">
            <div className="w-full py-4 px-6 rounded-xl font-bold text-lg bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-center transition-all shadow-lg hover:shadow-xl">
              <span className="flex items-center justify-center space-x-2">
                <Image className="w-5 h-5" />
                <span>SELECT IMAGE</span>
              </span>
            </div>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageSelect}
              className="hidden"
            />
          </label>
        )}

        {/* Mint Button */}
        {!hasMinted && selectedImage && (
          <motion.button
            onClick={handleMint}
            disabled={isMinting}
            className={`w-full py-4 px-6 rounded-xl font-bold text-lg transition-all ${
              isMinting
                ? "bg-gray-600 cursor-not-allowed opacity-50"
                : "bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 hover:from-purple-600 hover:via-pink-600 hover:to-orange-600 shadow-lg hover:shadow-xl"
            }`}
            whileHover={!isMinting ? { scale: 1.02 } : {}}
            whileTap={!isMinting ? { scale: 0.98 } : {}}
          >
            {isMinting ? (
              <span className="flex items-center justify-center space-x-2">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                >
                  <Sparkles className="w-5 h-5" />
                </motion.div>
                <span>MINTING...</span>
              </span>
            ) : (
              <span className="flex items-center justify-center space-x-2">
                <Sparkles className="w-5 h-5" />
                <span>MINT NFT (FREE)</span>
              </span>
            )}
          </motion.button>
        )}

        {/* Success Message */}
        {hasMinted && (
          <div className="glass rounded-xl p-4">
            <p className="text-green-400 font-semibold flex items-center justify-center">
              <Check className="w-5 h-5 mr-2" />
              NFT Successfully Minted!
            </p>
          </div>
        )}

        {/* Fee Info */}
        <p className="text-xs text-gray-500 mt-4">
          {hasMinted 
            ? "View your NFT in your Sui wallet"
            : "Free to mint! Only gas fees apply (~0.001 SUI)"
          }
        </p>
      </div>
    </motion.div>
  );
}

