/**
 * ChainCred Constants
 * Smart contract addresses and configuration
 */

// Sui Network Configuration
export const NETWORK = "testnet"; // or "mainnet"

// Smart Contract Package ID (Deployed on Testnet - CLEANED & OPTIMIZED -50% Code!)
export const PACKAGE_ID = "0x799818ee58121f2da08df76df4d50b134449b833aaf9bfcd918448deeb06a013";

// Shared Object IDs (Deployed on Testnet)
export const TREASURY_ID = "0x2254a51edd20ad15014b634a6fdc54ca20844556640e6371298a473fc42cc8f9";
export const STATS_ID = "0xfc11bf56d0d1245aebb3ac5caab7abb93ffcf769ebcf154cd097dd831d4975fc";

// ⚠️ IMPORTANT: TÜM BAĞIŞLAR BU CÜZDANA GİDER!
// 🎯 HACKATHON DEMO: Şimdilik test cüzdanı, production'da Tema Vakfı'nın adresi olacak
// 🌳 Tema Vakfı ile anlaşma yapınca onların Sui cüzdan adresini buraya koy
// 💡 Şu an için: Kendi Sui cüzdan adresini buraya yapıştır
export const DONATION_WALLET = "0x0b319a04dc6c2eccdc5ea6f16d99afbb8d2e8a9d53e3b5c4b8f3c2a1d4e5f696"; // 👈 KENDİ ADRESİNİ KOY

// Walrus Configuration
export const WALRUS_PUBLISHER_URL = "https://publisher.walrus-testnet.walrus.space";
export const WALRUS_AGGREGATOR_URL = "https://aggregator.walrus-testnet.walrus.space";

// Application Configuration
export const APP_NAME = "ChainCred";
export const APP_URL = "https://chaincred.io";
export const APP_DESCRIPTION = "Your On-Chain Identity, Powered by Sui";

// Points & Rewards Configuration
export const POINTS_PER_CLICK = 1;
export const TRUST_SCORE_INCREMENT = 10; // Every 10 clicks = +1 trust score
export const INITIAL_TRUST_SCORE = 100;

// Donation Configuration (Tiered Pricing)
export const BASE_TREE_PRICE = 2; // 1 tree = 2 SUI (base price)
export const MIST_PER_SUI = 1_000_000_000;
// Discounts apply for bulk donations (see tree-pricing.ts)

// Badge Levels
export enum BadgeLevel {
  BRONZE = 1,
  SILVER = 2,
  GOLD = 3,
}

// Feature Flags
export const FEATURES = {
  AI_SUMMARY: true,
  WALRUS_STORAGE: true,
  QR_CODE: true,
  LEADERBOARD: true,
  DONATIONS: true,
};

