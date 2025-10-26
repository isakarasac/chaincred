/**
 * Smart Contract Function Wrappers
 * Clean interfaces for calling SuiLink smart contract functions
 */

import { Transaction } from "@mysten/sui/transactions";
import { PACKAGE_ID, STATS_ID, TREASURY_ID } from "./constants";

// ==================== Profile Functions ====================

/**
 * Create a new profile on-chain
 */
export function createProfileTx(
  handle: string,
  bio: string,
  avatarUrl: string
): Transaction {
  const txb = new Transaction();

  txb.moveCall({
    target: `${PACKAGE_ID}::main::create_profile`,
    arguments: [
      txb.pure.string(handle),
      txb.pure.string(bio),
      txb.pure.string(avatarUrl),
      txb.object(STATS_ID),
    ],
  });

  return txb;
}

/**
 * Update profile bio and avatar
 */
export function updateProfileTx(
  profileId: string,
  bio: string,
  avatarUrl: string
): Transaction {
  const txb = new Transaction();

  txb.moveCall({
    target: `${PACKAGE_ID}::main::update_profile`,
    arguments: [
      txb.object(profileId),
      txb.pure.string(bio),
      txb.pure.string(avatarUrl),
    ],
  });

  return txb;
}

// ==================== Link Functions ====================

/**
 * Add a new link to profile
 */
export function addLinkTx(
  profileId: string,
  title: string,
  url: string
): Transaction {
  const txb = new Transaction();

  txb.moveCall({
    target: `${PACKAGE_ID}::main::add_link`,
    arguments: [
      txb.object(profileId),
      txb.pure.string(title),
      txb.pure.string(url),
    ],
  });

  return txb;
}

/**
 * Toggle link active/inactive state
 */
export function toggleLinkTx(
  profileId: string,
  linkIndex: number
): Transaction {
  const txb = new Transaction();

  txb.moveCall({
    target: `${PACKAGE_ID}::main::toggle_link`,
    arguments: [
      txb.object(profileId),
      txb.pure.u64(linkIndex),
    ],
  });

  return txb;
}

/**
 * Record a click on a link (earn points!)
 */
export function recordClickTx(
  profileId: string,
  linkIndex: number
): Transaction {
  const txb = new Transaction();

  txb.moveCall({
    target: `${PACKAGE_ID}::main::record_click`,
    arguments: [
      txb.object(profileId),
      txb.pure.u64(linkIndex),
      txb.object(STATS_ID),
    ],
  });

  return txb;
}

// ==================== Rewards Functions ====================

/**
 * Claim SUI rewards from accumulated points
 * Ratio: 1000 points = 1 SUI
 */
export function claimRewardsTx(profileId: string): Transaction {
  const txb = new Transaction();

  txb.moveCall({
    target: `${PACKAGE_ID}::main::claim_rewards`,
    arguments: [
      txb.object(profileId),
      txb.object(TREASURY_ID),
    ],
  });

  return txb;
}

/**
 * Spin the daily reward wheel
 * Can only spin once per epoch (~24 hours)
 */
export function spinWheelTx(profileId: string): Transaction {
  const txb = new Transaction();

  txb.moveCall({
    target: `${PACKAGE_ID}::main::spin_wheel`,
    arguments: [
      txb.object(profileId),
    ],
  });

  return txb;
}

// ==================== Helper Functions ====================

/**
 * Calculate claimable SUI from points
 */
export function calculateClaimableSui(points: number): number {
  const POINTS_TO_SUI = 1000;
  return points / POINTS_TO_SUI;
}

/**
 * Calculate points from SUI amount
 */
export function calculatePointsFromSui(sui: number): number {
  const POINTS_TO_SUI = 1000;
  return sui * POINTS_TO_SUI;
}

/**
 * Format SUI amount to MIST (1 SUI = 1_000_000_000 MIST)
 */
export function suiToMist(sui: number): number {
  return Math.floor(sui * 1_000_000_000);
}

/**
 * Format MIST to SUI
 */
export function mistToSui(mist: number): number {
  return mist / 1_000_000_000;
}

