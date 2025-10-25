/**
 * ChainCred Constants
 * Smart contract addresses and configuration
 */

// Sui Network Configuration
export const NETWORK = "testnet"; // or "mainnet"

// Smart Contract Package ID (Deployed on Testnet)
export const PACKAGE_ID = "0xd7de1fba6b3b1787d9ea89c2cf8df0c54476a2f35c2242790d88c3ca5bf76b41";

// Shared Object IDs (Deployed on Testnet)
export const TREASURY_ID = "0x5c72db6cf935282651ae93bcafc0a60f7d7f496dc96fdcc05e2aa177bf1dab7d";
export const STATS_ID = "0xff2ab93e62e925e39ee78f5d1e9d81af058cfc1010c7b81d7e67fbed4cb7238a";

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

