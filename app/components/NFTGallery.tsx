"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Image as ImageIcon, ExternalLink, Trash2, EyeOff } from "lucide-react";

interface NFT {
  id: string;
  image: string;
  name: string;
  mintedAt: string;
  hidden?: boolean;
}

export default function NFTGallery() {
  const [nfts, setNfts] = useState<NFT[]>([]);
  const [showHidden, setShowHidden] = useState(false);

  useEffect(() => {
    loadNFTs();
  }, []);

  const loadNFTs = () => {
    // LocalStorage'dan mintlenmiş NFT'leri yükle
    const savedNFTs = localStorage.getItem('mintedNFTs');
    if (savedNFTs) {
      setNfts(JSON.parse(savedNFTs));
    }
  };

  const handleDelete = (nftId: string) => {
    if (confirm("🗑️ Bu NFT'yi kalıcı olarak silmek istediğine emin misin?")) {
      const updatedNFTs = nfts.filter(nft => nft.id !== nftId);
      localStorage.setItem('mintedNFTs', JSON.stringify(updatedNFTs));
      setNfts(updatedNFTs);
      alert("✅ NFT silindi!");
    }
  };

  const handleHide = (nftId: string) => {
    const updatedNFTs = nfts.map(nft => 
      nft.id === nftId ? { ...nft, hidden: !nft.hidden } : nft
    );
    localStorage.setItem('mintedNFTs', JSON.stringify(updatedNFTs));
    setNfts(updatedNFTs);
    alert(updatedNFTs.find(n => n.id === nftId)?.hidden ? "👻 NFT gizlendi!" : "👀 NFT gösteriliyor!");
  };

  const displayedNFTs = showHidden ? nfts : nfts.filter(nft => !nft.hidden);
  const hiddenCount = nfts.filter(nft => nft.hidden).length;

  if (nfts.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-strong rounded-2xl p-8 text-center"
      >
        <ImageIcon className="w-16 h-16 mx-auto mb-4 text-gray-500" />
        <h3 className="text-xl font-bold mb-2">No NFTs Yet</h3>
        <p className="text-gray-400">Mint your first NFT to see it here!</p>
      </motion.div>
    );
  }

  if (displayedNFTs.length === 0 && hiddenCount > 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-strong rounded-2xl p-8 text-center"
      >
        <EyeOff className="w-16 h-16 mx-auto mb-4 text-gray-500" />
        <h3 className="text-xl font-bold mb-2">All NFTs Hidden</h3>
        <p className="text-gray-400 mb-4">You have {hiddenCount} hidden NFT(s)</p>
        <button 
          onClick={() => setShowHidden(true)}
          className="btn-secondary py-2 px-4"
        >
          Show Hidden NFTs
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-strong rounded-2xl p-8"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold">🎨 My NFT Collection</h3>
        {hiddenCount > 0 && (
          <button 
            onClick={() => setShowHidden(!showHidden)}
            className="text-sm glass px-3 py-1 rounded-lg hover:glass-strong transition-all"
          >
            {showHidden ? "Hide Hidden" : `Show Hidden (${hiddenCount})`}
          </button>
        )}
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {displayedNFTs.map((nft, index) => (
          <motion.div
            key={nft.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className={`glass hover:glass-strong rounded-xl overflow-hidden group cursor-pointer transition-all hover:scale-105 ${nft.hidden ? 'opacity-50' : ''}`}
          >
            {/* NFT Image */}
            <div className="relative aspect-square bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500">
              <img 
                src={nft.image} 
                alt={nft.name}
                className="w-full h-full object-cover"
              />
              
              {/* Hover Overlay with Actions */}
              <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-3">
                <button
                  onClick={() => handleHide(nft.id)}
                  className="flex items-center space-x-2 glass-strong px-4 py-2 rounded-lg hover:bg-white/20 transition-all"
                >
                  <EyeOff className="w-4 h-4" />
                  <span className="text-sm">{nft.hidden ? 'Unhide' : 'Hide'}</span>
                </button>
                <button
                  onClick={() => handleDelete(nft.id)}
                  className="flex items-center space-x-2 bg-red-500/20 hover:bg-red-500/40 px-4 py-2 rounded-lg transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                  <span className="text-sm">Delete</span>
                </button>
              </div>

              {/* Hidden Badge */}
              {nft.hidden && (
                <div className="absolute top-2 right-2 bg-black/70 px-2 py-1 rounded-md text-xs flex items-center space-x-1">
                  <EyeOff className="w-3 h-3" />
                  <span>Hidden</span>
                </div>
              )}
            </div>

            {/* NFT Info */}
            <div className="p-4">
              <h4 className="font-bold mb-1">{nft.name}</h4>
              <p className="text-xs text-gray-400">
                Minted: {new Date(nft.mintedAt).toLocaleDateString()}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Stats */}
      <div className="mt-6 pt-6 border-t border-white/10 flex items-center justify-between">
        <div className="flex gap-6">
          <div>
            <p className="text-sm text-gray-400">Total NFTs</p>
            <p className="text-2xl font-bold">{nfts.length}</p>
          </div>
          {hiddenCount > 0 && (
            <div>
              <p className="text-sm text-gray-400">Hidden</p>
              <p className="text-2xl font-bold text-gray-500">{hiddenCount}</p>
            </div>
          )}
        </div>
        <button className="btn-secondary py-2 px-4 text-sm">
          View on Explorer
        </button>
      </div>
    </motion.div>
  );
}

