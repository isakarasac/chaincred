// Copyright (c) ChainCred Team
// SPDX-License-Identifier: MIT

/// # Rewards Management Module
/// 
/// This module handles the protocol's reward system:
/// - Claiming SUI rewards from accumulated points
/// - Daily reward wheel (gamification)
/// 
/// ## Points-to-SUI Conversion
/// Users earn Sui Points through link clicks and other activities.
/// Conversion rate: **1000 points = 1 SUI**
/// Minimum claim: **100 points**
/// 
/// ## Daily Wheel Mechanic
/// Users can spin a reward wheel once per epoch (~24 hours):
/// - 60% chance: 10-20 bonus points
/// - 30% chance: 20-50 bonus points
/// - 10% chance: +1-5 trust score
/// 
/// ## Security
/// - Treasury balance checked before payouts
/// - Epoch-based cooldown prevents spam
/// - Self-transfer lint suppressed (intentional design)
/// 
/// ## Mysten Labs Best Practices
/// - Clear economic parameters
/// - Pseudo-random generation (VRF recommended for production)
/// - Atomic state updates
module suilink::rewards;

use sui::coin;
use suilink::types::{Self, Profile, Treasury};
use suilink::events;

// =============================================================================
// PUBLIC FUNCTIONS
// =============================================================================

/// Claim SUI rewards from accumulated Sui Points
/// 
/// ## Description
/// Converts accumulated Sui Points to SUI tokens and transfers them
/// to the profile owner. The conversion rate is 1000 points = 1 SUI.
/// 
/// ## Conversion Formula
/// ```
/// SUI_MIST = (points * 1_000_000_000) / 1000
/// ```
/// Example: 2500 points = 2.5 SUI = 2,500,000,000 MIST
/// 
/// ## Parameters
/// - `profile`: Mutable reference to claiming profile
/// - `treasury`: Mutable reference to protocol treasury
/// - `ctx`: Transaction context
/// 
/// ## Effects
/// 1. Verifies caller owns the profile
/// 2. Checks minimum claim threshold (100 points)
/// 3. Calculates SUI amount in MIST
/// 4. Verifies treasury has sufficient balance
/// 5. Splits reward from treasury
/// 6. Transfers SUI to profile owner
/// 7. Resets profile points to 0
/// 8. Emits RewardsClaimed event
/// 
/// ## Abort Conditions
/// - Caller is not profile owner (ENotOwner)
/// - Points below 100 (EInsufficientPoints)
/// - Treasury balance insufficient (EInsufficientBalance)
/// 
/// ## Example
/// ```move
/// // User has 2000 points
/// rewards::claim_rewards(&mut profile, &mut treasury, ctx);
/// // User receives 2 SUI, points reset to 0
/// ```
/// 
/// ## Note
/// The #[allow(lint(self_transfer))] attribute suppresses the warning
/// about transferring to sender, which is the intended behavior here.
#[allow(lint(self_transfer))]
public fun claim_rewards(
    profile: &mut Profile,
    treasury: &mut Treasury,
    ctx: &mut TxContext
) {
    let sender = ctx.sender();
    
    // Verify ownership
    assert!(types::profile_owner(profile) == sender, types::error_not_owner());
    
    // Check minimum claim threshold (100 points)
    assert!(types::profile_points(profile) >= types::min_claim(), types::error_insufficient_points());

    // Calculate SUI amount in MIST
    // Formula: (points * MIST_PER_SUI) / POINTS_TO_SUI
    let points = types::profile_points(profile);
    let sui_mist = (points * types::mist_per_sui()) / types::points_to_sui();

    // Verify treasury has enough balance
    assert!(types::treasury_balance_value(treasury) >= sui_mist, types::error_insufficient_balance());

    // Split reward from treasury balance
    let reward = types::treasury_balance_split(treasury, sui_mist);
    
    // Transfer SUI to profile owner
    transfer::public_transfer(coin::from_balance(reward, ctx), sender);

    // Reset points to 0 (claimed)
    types::deduct_points(profile, points);

    // Emit event for tracking
    events::emit_rewards_claimed(
        object::id(profile),
        points,
        sui_mist
    );
}

/// Spin the daily reward wheel (gamification!)
/// 
/// ## Description
/// Users can spin a reward wheel once per epoch (~24 hours) for bonus rewards.
/// This adds a fun, gamified element to encourage daily engagement.
/// 
/// ## Reward Distribution
/// Pseudo-random roll (0-99):
/// - 0-59 (60%): Award 10-20 Sui Points
/// - 60-89 (30%): Award 20-50 Sui Points  
/// - 90-99 (10%): Award +1-5 Trust Score
/// 
/// ## Randomness
/// Current implementation uses pseudo-random generation based on:
/// - Current epoch number
/// - User's address (first byte)
/// 
/// **⚠️ PRODUCTION NOTE:**  
/// For production, use Sui's VRF (Verifiable Random Function) for
/// true randomness and prevent manipulation.
/// 
/// ## Parameters
/// - `profile`: Mutable reference to the profile
/// - `ctx`: Transaction context
/// 
/// ## Effects
/// 1. Verifies caller owns the profile
/// 2. Checks cooldown (must be different epoch from last spin)
/// 3. Updates last_spin_epoch to current epoch
/// 4. Generates pseudo-random number
/// 5. Determines reward type and value
/// 6. Applies reward (points or trust)
/// 7. Emits WheelSpun event
/// 
/// ## Abort Conditions
/// - Caller is not profile owner (ENotOwner)
/// - Already spun this epoch (EAlreadySpunToday)
/// 
/// ## Cooldown Mechanism
/// Sui epochs are approximately 24 hours. By checking
/// `last_spin_epoch < current_epoch`, we ensure one spin per day.
/// 
/// ## Example
/// ```move
/// // First spin of the day
/// rewards::spin_wheel(&mut profile, ctx);
/// // → Receives 15 points (60% case)
/// 
/// // Try again in same epoch
/// rewards::spin_wheel(&mut profile, ctx);
/// // → Aborts with EAlreadySpunToday
/// ```
public fun spin_wheel(
    profile: &mut Profile,
    ctx: &mut TxContext
) {
    let sender = ctx.sender();
    let current_epoch = ctx.epoch();
    
    // Verify ownership
    assert!(types::profile_owner(profile) == sender, types::error_not_owner());
    
    // Check cooldown: can only spin once per epoch
    assert!(
        types::profile_last_spin_epoch(profile) < current_epoch,
        types::error_already_spun_today()
    );

    // Update spin tracking to current epoch
    types::update_last_spin(profile, current_epoch);

    // Generate pseudo-random seed
    // Note: This is NOT cryptographically secure!
    // Production should use Sui VRF for fairness
    let owner_addr = types::profile_owner(profile);
    let seed = current_epoch + (owner_addr.to_id().to_bytes()[0] as u64);
    let roll = seed % 100;

    // Determine reward based on roll
    let (reward_type, reward_value) = if (roll < 60) {
        // 60% chance: 10-20 points
        (1, 10 + (roll % 10))
    } else if (roll < 90) {
        // 30% chance: 20-50 points  
        (1, 20 + (roll % 30))
    } else {
        // 10% chance: +1-5 trust score (rare!)
        (2, 1 + (roll % 5))
    };

    // Apply the reward
    if (reward_type == 1) {
        // Points reward
        types::add_points(profile, reward_value);
    } else {
        // Trust score reward
        types::increment_trust(profile, reward_value);
    };

    // Emit event with reward details
    events::emit_wheel_spun(
        object::id(profile),
        reward_type,
        reward_value
    );
}
