"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { useCurrentAccount, useSignAndExecuteTransaction, useSuiClient } from "@mysten/dapp-kit";
import Navbar from "../components/Navbar";
import ParticleBackground from "../components/ParticleBackground";
import ProfileCardSimple from "../components/ProfileCardSimple";
import LinksManager from "../components/LinksManager";
import QRCodeDisplay from "../components/QRCodeDisplay";
import WheelOfFortune from "../components/WheelOfFortune";
import NFTMintSection from "../components/NFTMintSection";
import NFTGallery from "../components/NFTGallery";
import DonationBadges from "../components/DonationBadges";
import WinningAnimation from "../components/WinningAnimation";
import CreateProfileModal from "../components/CreateProfileModal";
import AISummaryCard from "../components/AISummaryCard";
import { Award, ExternalLink, Settings } from "lucide-react";
import { spinWheelTx } from "../utils/contract-calls";

export default function ProfilePage() {
  const currentAccount = useCurrentAccount();
  const [hasProfile, setHasProfile] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSpinning, setIsSpinning] = useState(false);
  const [showWinning, setShowWinning] = useState(false);
  const [wonReward, setWonReward] = useState("");
  // Initialize with a temporary URL, will be updated in useEffect
  const [publicProfileUrl, setPublicProfileUrl] = useState("/p/web3user");
  // Profile data state
  const [profileData, setProfileData] = useState({
    handle: "web3user",
    bio: "Building the future of decentralized identity",
    avatarUrl: "🎯",
    suiPoints: 0,
    trustScore: 0,
    totalClicks: 0,
    verified: false,
    createdAt: Date.now(),
  });

  const { mutate: signAndExecute } = useSignAndExecuteTransaction();
  const suiClient = useSuiClient();
  const [modalLocked, setModalLocked] = useState(false);

  // Fetch profile data from blockchain
  const fetchProfileData = useCallback(async (profileId: string) => {
    try {
      console.log("[profile] fetchProfileData start", { profileId });
      
      const profileObject = await suiClient.getObject({
        id: profileId,
        options: { showContent: true }
      });
      
      console.log("[profile] raw profile object", profileObject);
      
      if (profileObject.data?.content && 'fields' in profileObject.data.content) {
        const fields = profileObject.data.content.fields as any;
        console.log("[profile] parsed profile fields", fields);
        
        // Update profile data state with blockchain data
        setProfileData({
          handle: fields.handle || "web3user",
          bio: fields.bio || "Building the future of decentralized identity",
          avatarUrl: fields.avatar_url || "🎯",
          suiPoints: parseInt(fields.sui_points) || 0,
          trustScore: parseInt(fields.trust_score) || 0,
          totalClicks: parseInt(fields.total_clicks) || 0,
          verified: fields.verified || false,
          createdAt: parseInt(fields.created_at) || Date.now(),
        });
        
         console.log("[profile] profile data state updated");

         // Ensure modal is closed and unlocked after successful data fetch
         setShowCreateModal(false);
         setModalLocked(false);
      } else {
        console.warn("[profile] profile object missing expected fields", profileObject);
      }
    } catch (error) {
      console.error("[profile] failed to fetch profile data", error);
    } finally {
      setIsLoading(false);
      setHasProfile(true);
      console.log("[profile] fetchProfileData finished");
    }
  }, [suiClient]);

  // Search for profile by user address (fallback method)
  const searchProfileByAddress = useCallback(async (userAddress: string) => {
    try {
      console.log("[profile] searchProfileByAddress start", { userAddress });
      
      // Get all objects owned by the user
      const ownedObjects = await suiClient.getOwnedObjects({
        owner: userAddress,
        options: { showContent: true }
      });
      
      console.log("[profile] owned objects", ownedObjects);
      
      // Look for Profile objects
      const profileObjects = ownedObjects.data.filter(obj => 
        obj.data?.type && obj.data.type.includes('Profile')
      );
      
      console.log("[profile] filtered profile objects", profileObjects);
      
      if (profileObjects.length > 0) {
        const profileId = profileObjects[0].data?.objectId;
        if (profileId) {
           console.log("[profile] found profile id via address", { profileId });
           localStorage.setItem('userProfileId', profileId);
           localStorage.removeItem('profileCreationPending');
           localStorage.removeItem('pendingProfileAddress');
           
           setHasProfile(true);
           setShowCreateModal(false);
           setModalLocked(false);
           fetchProfileData(profileId);
           return;
        }
      }
      
      // If no profile found, clear pending flags and show create modal
      console.warn("[profile] no profile found for address", { userAddress });
      localStorage.removeItem('profileCreationPending');
      localStorage.removeItem('pendingProfileAddress');
      setHasProfile(false);
      setShowCreateModal(true);
      setIsLoading(false);
      
    } catch (error) {
      console.error("[profile] failed to search profile by address", error);
      localStorage.removeItem('profileCreationPending');
      localStorage.removeItem('pendingProfileAddress');
      setHasProfile(false);
      setShowCreateModal(true);
      setIsLoading(false);
    }
  }, [fetchProfileData, suiClient]);

  const handleProfileCreated = (profileIdFromModal: string) => {
    console.log("[profile] handleProfileCreated fired", {
      profileIdFromModal,
      currentRoute: typeof window !== "undefined" ? window.location.pathname : "server",
    });

    // Immediately close modal and lock it
    setShowCreateModal(false);
    setModalLocked(true);
    setHasProfile(true);
    setIsLoading(true);

    const storedProfileId = localStorage.getItem('userProfileId') || "";
    const effectiveProfileId = profileIdFromModal?.trim() || storedProfileId;

    console.log("[profile] effective profile id resolved", {
      profileIdFromModal,
      storedProfileId,
      effectiveProfileId,
    });

    if (effectiveProfileId) {
      // Profile ID is known, clear pending markers
      localStorage.removeItem('profileCreationPending');
      localStorage.removeItem('pendingProfileAddress');
      
      // Store the profile ID if not already stored
      if (!storedProfileId) {
        localStorage.setItem('userProfileId', effectiveProfileId);
      }
      
      fetchProfileData(effectiveProfileId);
    } else {
      console.warn("[profile] No profile id available after creation");
      setIsLoading(false);
    }
  };

  // Check if user has a profile and set public profile URL
  useEffect(() => {
    if (typeof window !== 'undefined') {
      console.log("[profile] initialisation effect triggered", {
        accountAddress: currentAccount?.address,
        showCreateModal,
        modalLocked,
        hasProfile,
      });

      // Debug localStorage
      console.log("[profile] localStorage keys", Object.keys(localStorage));
      const profileId = localStorage.getItem('userProfileId');
      const profileCreationPending = localStorage.getItem('profileCreationPending');
      const pendingProfileAddress = localStorage.getItem('pendingProfileAddress');
      let startedAsyncCheck = false;
      
      console.log("[profile] stored identifiers", {
        profileId,
        profileCreationPending,
        pendingProfileAddress,
      });
      
      // Check if user has a profile
      if (profileId && profileId.trim() !== '') {
        setHasProfile(true);
        setIsLoading(true);
        startedAsyncCheck = true;
        console.log("[profile] profile id found in storage", { profileId });

        setShowCreateModal(false);
        setModalLocked(false);
        
        // Fetch profile data from blockchain
        fetchProfileData(profileId);
      } else if (profileCreationPending === 'true' && pendingProfileAddress && currentAccount?.address === pendingProfileAddress) {
        // Profile creation is pending, try to find it by address
        console.log("[profile] profile creation pending, searching by address", { pendingProfileAddress });
        setIsLoading(true);
        startedAsyncCheck = true;
        searchProfileByAddress(pendingProfileAddress);
       } else {
         // No profile found in storage
         if (modalLocked) {
           console.log("[profile] modal locked after creation; keeping modal closed");
           setShowCreateModal(false);
           setHasProfile(true); // Assume profile exists if modal is locked
         } else if (!hasProfile) {
           setHasProfile(false);
           console.log("[profile] no stored profile found, opening modal");
           // Only show create modal if we're not already showing it
           if (!showCreateModal) {
             setShowCreateModal(true);
           }
         } else {
           console.log("[profile] missing identifiers but hasProfile true - keeping modal closed");
           setShowCreateModal(false);
         }
       }
      
      // Set public profile URL
      const envUrl = process.env.NEXT_PUBLIC_APP_URL;
      const currentOrigin = window.location.origin;
      const isLocalhost = currentOrigin.includes('localhost') || currentOrigin.includes('127.0.0.1');
      
      if (isLocalhost && !envUrl) {
        const port = window.location.port || "3000";
        const localUrl = `http://localhost:${port}/p/web3user`;
        setPublicProfileUrl(localUrl);
        console.log("🔧 Dev QR URL set to:", localUrl);
      } else {
        const productionUrl = "https://chaincred.vercel.app/p/web3user";
        setPublicProfileUrl(productionUrl);
        console.log("[profile] public QR URL set", { productionUrl });
      }

      if (!startedAsyncCheck) {
        setIsLoading(false);
      }
    }
  }, [currentAccount, fetchProfileData, searchProfileByAddress, hasProfile, modalLocked, showCreateModal]);
  const handleSpinWheel = () => {
    if (!currentAccount) {
      alert("⚠️ Please connect your wallet first!");
      return;
    }

    const profileId = localStorage.getItem('userProfileId');
    if (!profileId) {
      alert("⚠️ No profile found! Please create a profile first.");
      return;
    }

    // Günlük limit kontrolü (local check for UX)
    const lastSpin = localStorage.getItem('lastWheelSpin');
    const today = new Date().toDateString();
    
    if (lastSpin === today) {
      alert("⏰ Bugün çark çevirdin! Yarın tekrar dene!");
      return;
    }
    
    console.log("🎡 Çark döndürülüyor!");
    setIsSpinning(true);
    
    // ✅ Blockchain call to spin wheel
    const txb = spinWheelTx(profileId);

    signAndExecute(
      { transaction: txb as any },
      {
        onSuccess: (result) => {
          console.log("✅ Wheel spun:", result.digest);
          
          // Parse reward from events (simplified - would need proper event parsing)
          const rewards = [
            "10 Points! 💰",
            "20 Points! 🎁",
            "30 Points! 🎉",
            "Trust +5! ⭐",
            "Trust +10! 🏆"
          ];
          
          const randomReward = rewards[Math.floor(Math.random() * rewards.length)];
          
          setWonReward(randomReward);
          setIsSpinning(false);
          setShowWinning(true);
          
          // Günlük limiti kaydet
          localStorage.setItem('lastWheelSpin', today);
        },
        onError: (error) => {
          console.error("❌ Failed to spin wheel:", error);
          
          if (error.message.includes("EAlreadySpunToday")) {
            alert("⏰ Bugün çark çevirdin! Yarın tekrar dene!");
          } else {
            alert("❌ Failed to spin wheel. Please try again.");
          }
          
          setIsSpinning(false);
        }
      }
    );
  };

  // Mock profile data - in production, fetch from blockchain
  const mockProfile = {
    handle: "@web3user",
    bio: "Building the future of Web3 🚀",
    avatarUrl: "🎯",
    suiPoints: 1250, // Realistic: 1.25 SUI worth
    trustScore: 72, // More realistic trust score (0-100)
    totalClicks: 89, // Realistic click count
    verified: true,
    createdAt: Date.now(),
  };

  const mockLinks = [
    { title: "My Website", url: "https://example.com", clicks: 32, active: true },
    { title: "Twitter", url: "https://twitter.com/user", clicks: 41, active: true },
    { title: "GitHub", url: "https://github.com/user", clicks: 16, active: true },
  ];

  // Show loading state
  if (isLoading) {
    return (
      <>
        <ParticleBackground />
        <Navbar />
        <main className="relative z-10 min-h-screen pt-28 pb-16 px-4 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sui-blue mx-auto mb-4"></div>
            <p className="text-gray-400">Loading profile...</p>
          </div>
        </main>
      </>
    );
  }

  // Show create profile modal if no profile exists
  if (!hasProfile) {
    return (
      <>
        <ParticleBackground />
        <Navbar />
        <main className="relative z-10 min-h-screen pt-28 pb-16 px-4 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Welcome to ChainCred!</h1>
            <p className="text-gray-400 mb-8">Create your on-chain profile to get started</p>
            <button
              onClick={() => setShowCreateModal(true)}
              className="btn-primary py-3 px-8 text-lg"
            >
              Create Profile
            </button>
          </div>
        </main>
        
        {showCreateModal && (
          <CreateProfileModal
            onClose={() => setShowCreateModal(false)}
            onSuccess={handleProfileCreated}
          />
        )}
      </>
    );
  }

  // Show profile page if user has a profile
  return (
    <>
      <ParticleBackground />
      <Navbar />
      <main className="relative z-10 min-h-screen pt-28 pb-16 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-2">
              My <span className="gradient-text">Profile</span>
            </h1>
            <p className="text-gray-400">
              Manage your on-chain identity and links
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column */}
            <div className="space-y-6">
              <ProfileCardSimple profile={profileData} />
              <QRCodeDisplay
                url={publicProfileUrl}
                handle={profileData.handle}
              />
            </div>
            
            {/* Right Column - Links Manager */}
            <div className="lg:col-span-2 space-y-6">
              <LinksManager links={mockLinks} profile={profileData} />
              
              {/* Wheel Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="glass-strong rounded-2xl p-8"
              >
                <h2 className="text-2xl font-bold mb-6 text-center">🎡 Daily Wheel of Fortune</h2>
                <WheelOfFortune
                  isSpinning={isSpinning}
                  onSpin={handleSpinWheel}
                  disabled={false}
                />
              </motion.div>

              {/* NFT Mint Section */}
              <NFTMintSection userAddress={mockProfile.handle} />

              {/* NFT Gallery */}
              <NFTGallery />

              {/* Donation Badges */}
              <DonationBadges />
            </div>
          </div>

          {/* Winning Animation */}
          <WinningAnimation 
            show={showWinning}
            reward={wonReward}
            onClose={() => setShowWinning(false)}
          />

        </div>
      </main>
      
      {/* Create Profile Modal */}
      {showCreateModal && !modalLocked && (
        <CreateProfileModal
          onClose={() => {
            console.log("[profile] modal close requested");
            setShowCreateModal(false);
            setModalLocked(false);
          }}
          onSuccess={handleProfileCreated}
        />
      )}
    </>
  );
}
