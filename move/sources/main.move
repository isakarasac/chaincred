// Copyright (c) ChainCred Team
// SPDX-License-Identifier: MIT

/// # ChainCred Main Module
/// 
/// **Decentralized Identity & LinkTree Platform on Sui Blockchain**
/// 
/// Built for Walrus Hackathon - Showcasing Sui's capabilities for:
/// - Soulbound NFTs (non-transferable identity)
/// - On-chain reputation systems
/// - Gamified engagement (Click-to-Earn)
/// - Shared object patterns
/// - Event-driven architecture
/// 
/// ---
/// 
/// ## 🎯 What is ChainCred?
/// 
/// ChainCred is a decentralized identity platform where users can:
/// 1. **Create Profiles**: Soulbound NFT representing on-chain identity
/// 2. **Share Links**: Like LinkTree, but on-chain
/// 3. **Earn Rewards**: Get paid in SUI for link clicks
/// 4. **Build Reputation**: Trust score increases with activity
/// 5. **Spin Daily Wheel**: Gamified bonus rewards
/// 
/// ---
/// 
/// ## 🏗️ Architecture Overview
/// 
/// ### Module Structure (Clean & Modular)
/// ```
/// main.move        ← Entry point (you are here)
/// ├── types.move   ← Core data structures & accessors
/// ├── events.move  ← Blockchain events for indexing
/// ├── profile.move ← Profile creation & updates
/// ├── links.move   ← Link management & click tracking
/// ├── rewards.move ← Points claiming & wheel spinning
/// └── treasury.move ← SUI rewards pool management
/// ```
/// 
/// ### Shared Objects
/// - **Treasury**: Holds SUI for user rewards
/// - **GlobalStats**: Protocol-wide metrics
/// 
/// ### Owned Objects
/// - **Profile**: User's soulbound identity NFT
/// 
/// ---
/// 
/// ## 💡 Key Features
/// 
/// ### 1. Click-to-Earn Economy
/// ```
/// User shares link → Someone clicks → User earns 1 Sui Point
/// 1000 Sui Points = 1 SUI (can be claimed anytime)
/// ```
/// 
/// ### 2. Trust Score System
/// ```
/// Every 10 clicks → +1 Trust Score
/// Higher trust = Better reputation = More credibility
/// ```
/// 
/// ### 3. Daily Reward Wheel
/// ```
/// Once per epoch (~24h) → Spin wheel → Get bonus rewards
/// 60% chance: 10-20 points
/// 30% chance: 20-50 points
/// 10% chance: +1-5 trust
/// ```
/// 
/// ### 4. Soulbound Profiles
/// ```
/// Profile = NFT with NO 'store' ability
/// → Cannot be transferred/sold
/// → Permanent on-chain identity
/// → True reputation system
/// ```
/// 
/// ---
/// 
/// ## 🔐 Security Model
/// 
/// - **Ownership Verification**: All mutations require owner check
/// - **Index Validation**: Prevent out-of-bounds access
/// - **Shared Object Safety**: Treasury & stats use proper locking
/// - **Cooldown Mechanisms**: Prevent spam (wheel spins)
/// - **Balance Checks**: Treasury verified before payouts
/// 
/// ---
/// 
/// ## 🎨 Mysten Labs Best Practices
/// 
/// ✅ **Modular Architecture**: Each module has single responsibility  
/// ✅ **Clean Interfaces**: Minimal public surface area  
/// ✅ **Event-Driven**: All actions emit events for indexing  
/// ✅ **Type Safety**: Strong typing via structs  
/// ✅ **Gas Efficiency**: Optimized operations  
/// ✅ **Documentation**: Comprehensive inline comments  
/// 
/// ---
/// 
/// ## 📊 Economic Parameters
/// 
/// ```move
/// POINTS_PER_CLICK: 1 point
/// POINTS_TO_SUI: 1000 points = 1 SUI
/// MIN_CLAIM: 100 points minimum
/// STARTING_TRUST: 100 (new profiles)
/// WHEEL_COOLDOWN: 1 epoch (~24 hours)
/// ```
/// 
/// ---
/// 
/// ## 🚀 Usage Flow
/// 
/// ### User Onboarding
/// ```move
/// 1. create_profile("@alice", "Web3 Builder", "🚀")
///    → Receives Profile NFT
///    → Starts with 0 points, 100 trust
/// ```
/// 
/// ### Adding Content
/// ```move
/// 2. add_link(profile, "My Blog", "https://alice.blog")
///    → Link stored on-chain
///    → Visible on public profile
/// ```
/// 
/// ### Earning Rewards
/// ```move
/// 3. record_click(profile, 0) // Someone clicked link 0
///    → +1 Sui Point
///    → Click counter increments
///    → Global stats update
/// ```
/// 
/// ### Claiming Rewards
/// ```move
/// 4. claim_rewards(profile, treasury)
///    → Convert points to SUI
///    → Receive payout
///    → Points reset to 0
/// ```
/// 
/// ### Daily Engagement
/// ```move
/// 5. spin_wheel(profile)
///    → Random bonus reward
///    → Can spin once per epoch
/// ```
/// 
/// ---
/// 
/// This main module serves as the **orchestration layer**, delegating
/// to specialized modules while providing a clean public API.
module suilink::main;

use std::string::String;
use sui::coin::Coin;
use sui::sui::SUI;
use suilink::types::{Self, Profile, Treasury, GlobalStats};
use suilink::profile;
use suilink::links;
use suilink::rewards;
use suilink::treasury;

// =============================================================================
// INITIALIZATION
// =============================================================================

/// Initialize the ChainCred protocol
/// 
/// ## Description
/// Called automatically when the package is published.
/// Creates and shares the protocol's global objects:
/// - Treasury (for reward distribution)
/// - GlobalStats (for metrics tracking)
/// 
/// ## Effects
/// 1. Creates new Treasury with 0 balance
/// 2. Shares Treasury as shared object
/// 3. Creates new GlobalStats with 0 counts
/// 4. Shares GlobalStats as shared object
/// 
/// ## Note
/// This function is called exactly once during deployment.
/// Shared objects persist and can be accessed by all users.
fun init(ctx: &mut TxContext) {
    // Create treasury for rewards distribution
    let treasury = types::new_treasury(ctx);
    types::share_treasury(treasury);

    // Create global statistics tracker
    let stats = types::new_stats(ctx);
    types::share_stats(stats);
}

// =============================================================================
// PROFILE OPERATIONS
// =============================================================================

/// Create a new user profile (Soulbound NFT)
/// 
/// Delegates to: `profile::create_profile`
public fun create_profile(
    handle: String,
    bio: String,
    avatar_url: String,
    stats: &mut GlobalStats,
    ctx: &mut TxContext
) {
    profile::create_profile(handle, bio, avatar_url, stats, ctx);
}

/// Update profile information (bio & avatar)
/// 
/// Delegates to: `profile::update_profile`
public fun update_profile(
    profile_obj: &mut Profile,
    bio: String,
    avatar_url: String,
    ctx: &TxContext
) {
    profile::update_profile(profile_obj, bio, avatar_url, ctx);
}

// =============================================================================
// LINK OPERATIONS
// =============================================================================

/// Add a new link to profile
/// 
/// Delegates to: `links::add_link`
public fun add_link(
    profile_obj: &mut Profile,
    title: String,
    url: String,
    ctx: &TxContext
) {
    links::add_link(profile_obj, title, url, ctx);
}

/// Record a link click (earn points!)
/// 
/// Delegates to: `links::record_click`
public fun record_click(
    profile_obj: &mut Profile,
    link_index: u64,
    stats: &mut GlobalStats,
    ctx: &TxContext
) {
    links::record_click(profile_obj, link_index, stats, ctx);
}

/// Toggle link visibility (show/hide)
/// 
/// Delegates to: `links::toggle_link`
public fun toggle_link(
    profile_obj: &mut Profile,
    link_index: u64,
    ctx: &TxContext
) {
    links::toggle_link(profile_obj, link_index, ctx);
}

// =============================================================================
// REWARD OPERATIONS
// =============================================================================

/// Claim accumulated rewards (points → SUI)
/// 
/// Delegates to: `rewards::claim_rewards`
public fun claim_rewards(
    profile_obj: &mut Profile,
    treasury_obj: &mut Treasury,
    ctx: &mut TxContext
) {
    rewards::claim_rewards(profile_obj, treasury_obj, ctx);
}

/// Spin the daily reward wheel
/// 
/// Delegates to: `rewards::spin_wheel`
public fun spin_wheel(
    profile_obj: &mut Profile,
    ctx: &mut TxContext
) {
    rewards::spin_wheel(profile_obj, ctx);
}

// =============================================================================
// TREASURY OPERATIONS
// =============================================================================

/// Deposit SUI into the rewards treasury
/// 
/// Delegates to: `treasury::deposit`
public fun deposit_to_treasury(
    treasury_obj: &mut Treasury,
    payment: Coin<SUI>
) {
    treasury::deposit(treasury_obj, payment);
}

/// Get current treasury balance (in MIST)
/// 
/// Delegates to: `treasury::balance`
public fun treasury_balance(treasury_obj: &Treasury): u64 {
    treasury::balance(treasury_obj)
}
