// Copyright (c) ChainCred Team
// SPDX-License-Identifier: MIT

/// # Treasury Management Module
/// 
/// This module handles the protocol's SUI treasury operations:
/// - Depositing SUI into the rewards pool
/// - Reading treasury balance
/// 
/// ## Purpose
/// The Treasury is a shared object that holds SUI tokens used for:
/// - User reward payouts (points → SUI conversion)
/// - Protocol sustainability
/// - Community incentives
/// 
/// ## Funding Model
/// The treasury can be funded by:
/// - Protocol revenue (future feature)
/// - Community donations
/// - Hackathon/grant funding
/// - Anyone who wants to support the ecosystem
/// 
/// ## Design Philosophy
/// - **Open deposits**: Anyone can fund the treasury
/// - **Read-only balance**: Public visibility for transparency
/// - **Controlled withdrawals**: Only rewards module can withdraw
/// 
/// ## Security
/// Treasury is a shared object, so:
/// - Balance operations are package-private
/// - Public functions only allow deposits and reads
/// - Withdrawals handled exclusively by rewards module
/// 
/// ## Mysten Labs Best Practices
/// - Minimal public surface (deposit + read)
/// - Delegation to types module for balance operations
/// - Clear separation of concerns
module suilink::treasury;

use sui::coin::Coin;
use sui::sui::SUI;
use suilink::types::{Self, Treasury};

// =============================================================================
// PUBLIC FUNCTIONS
// =============================================================================

/// Deposit SUI into the protocol treasury
/// 
/// ## Description
/// Anyone can deposit SUI into the treasury to fund user rewards.
/// This creates a sustainable ecosystem where:
/// - Early supporters can fund the initial reward pool
/// - Protocol revenue (future) can be recycled
/// - Community can contribute to growth
/// 
/// ## Parameters
/// - `treasury`: Mutable reference to the Treasury shared object
/// - `payment`: Coin<SUI> to deposit
/// 
/// ## Effects
/// 1. Converts Coin<SUI> to Balance<SUI>
/// 2. Joins balance into treasury.balance
/// 3. Treasury balance increases by payment amount
/// 
/// ## Example
/// ```move
/// // Deposit 10 SUI into treasury
/// let payment = coin::mint_for_testing<SUI>(10_000_000_000, ctx);
/// treasury::deposit(&mut treasury, payment);
/// ```
/// 
/// ## Note
/// This is a one-way operation - deposited SUI can only exit
/// through the rewards::claim_rewards function.
public fun deposit(
    treasury: &mut Treasury,
    payment: Coin<SUI>
) {
    // Convert coin to balance and join into treasury
    types::treasury_balance_join(treasury, payment.into_balance());
}

/// Get the current treasury balance (read-only)
/// 
/// ## Description
/// Returns the total SUI balance in the treasury (in MIST).
/// This is useful for:
/// - Frontend display of available rewards pool
/// - Monitoring treasury health
/// - Analytics and dashboards
/// 
/// ## Parameters
/// - `treasury`: Immutable reference to Treasury
/// 
/// ## Returns
/// - `u64`: Balance in MIST (1 SUI = 1,000,000,000 MIST)
/// 
/// ## Example
/// ```move
/// let balance_mist = treasury::balance(&treasury);
/// let balance_sui = balance_mist / 1_000_000_000;
/// // balance_sui = number of whole SUI tokens
/// ```
/// 
/// ## Note
/// Balance is in MIST (smallest unit), so divide by 1,000,000,000
/// to convert to human-readable SUI amount.
public fun balance(treasury: &Treasury): u64 {
    types::treasury_balance_value(treasury)
}
