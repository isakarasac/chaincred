/**
 * ChainCred Constants
 * Smart contract addresses and configuration
 */

// Sui Network Configuration
export const NETWORK = "testnet"; // or "mainnet"

// Smart Contract Package ID (Replace after deployment)
export const PACKAGE_ID = "0x..."; // TODO: Replace with deployed package ID

// Shared Object IDs (Replace after deployment)
export const TREASURY_ID = "0x..."; // TODO: Replace with Treasury object ID
export const STATS_ID = "0x..."; // TODO: Replace with GlobalStats object ID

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

// Donation Configuration
export const SUI_TO_TREE_RATIO = 1; // 1 SUI = 1 tree
export const MIST_PER_SUI = 1_000_000_000;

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

