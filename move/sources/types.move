// Copyright (c) ChainCred Team
// SPDX-License-Identifier: MIT

/// # Core Type Definitions Module
/// 
/// This module contains all fundamental data structures and their accessors
/// for the ChainCred protocol. It serves as the foundation for:
/// - User profiles (Soulbound NFTs)
/// - Links (embedded in profiles)
/// - Treasury (rewards pool)
/// - Global statistics
/// 
/// ## Design Principles
/// - All struct fields are private for encapsulation
/// - Access via public/package-visible accessor functions
/// - Constants wrapped in getter functions (Move limitation)
/// - Clean separation of concerns
/// 
/// ## Mysten Labs Best Practices
/// - Minimal public surface area
/// - Package-private helpers for internal use
/// - Clear documentation for all public interfaces
module suilink::types;

use std::string::String;

// =============================================================================
// ERROR CODES (Module-Private)
// =============================================================================

/// Error: Caller is not the owner of the profile
const ENotOwner: u64 = 1;

/// Error: Not enough points to claim rewards (minimum: 100)
const EInsufficientPoints: u64 = 2;

/// Error: Treasury doesn't have enough balance for payout
const EInsufficientBalance: u64 = 3;

/// Error: Invalid link index (out of bounds)
const EInvalidIndex: u64 = 4;

/// Error: Wheel already spun today (one spin per epoch)
const EAlreadySpunToday: u64 = 5;

// =============================================================================
// PROTOCOL CONSTANTS (Module-Private)
// =============================================================================

/// Points awarded per link click
const POINTS_PER_CLICK: u64 = 1;

/// Conversion ratio: 1000 points = 1 SUI
const POINTS_TO_SUI: u64 = 1000;

/// Minimum points required to claim rewards
const MIN_CLAIM: u64 = 100;

/// MIST per SUI (1 SUI = 1,000,000,000 MIST)
const MIST_PER_SUI: u64 = 1_000_000_000;

// =============================================================================
// ERROR HELPER FUNCTIONS (Package-Accessible)
// =============================================================================
// Note: Move constants are module-private, so we expose them via functions

/// Get error code for "not owner"
public(package) fun error_not_owner(): u64 { ENotOwner }

/// Get error code for "insufficient points"
public(package) fun error_insufficient_points(): u64 { EInsufficientPoints }

/// Get error code for "insufficient balance"
public(package) fun error_insufficient_balance(): u64 { EInsufficientBalance }

/// Get error code for "invalid index"
public(package) fun error_invalid_index(): u64 { EInvalidIndex }

/// Get error code for "already spun today"
public(package) fun error_already_spun_today(): u64 { EAlreadySpunToday }

// =============================================================================
// CONSTANT GETTERS (Package-Accessible)
// =============================================================================

/// Get points awarded per click
public(package) fun points_per_click(): u64 { POINTS_PER_CLICK }

/// Get points-to-SUI conversion ratio
public(package) fun points_to_sui(): u64 { POINTS_TO_SUI }

/// Get minimum claim threshold
public(package) fun min_claim(): u64 { MIN_CLAIM }

/// Get MIST per SUI conversion
public(package) fun mist_per_sui(): u64 { MIST_PER_SUI }

// =============================================================================
// STRUCTS
// =============================================================================

/// # User Profile (Soulbound NFT)
/// 
/// Represents a user's on-chain identity in the ChainCred protocol.
/// 
/// ## Properties
/// - **Soulbound**: Cannot be transferred after creation (no `store` ability)
/// - **Unique**: Each user can have multiple profiles with different handles
/// - **Evolvable**: Stats and links can be updated over time
/// 
/// ## Fields
/// - `id`: Unique object identifier
/// - `owner`: Address of the profile owner (immutable)
/// - `handle`: User's chosen handle/username
/// - `bio`: Profile biography/description
/// - `avatar_url`: Avatar image (emoji or Walrus URL)
/// - `links`: Vector of user's links (LinkTree-style)
/// - `sui_points`: Accumulated points (convertible to SUI)
/// - `trust_score`: Reputation score (increases with activity)
/// - `total_clicks`: Lifetime click count
/// - `created_at`: Epoch when profile was created
/// - `last_spin_epoch`: Last epoch when wheel was spun
public struct Profile has key {
    id: UID,
    owner: address,
    handle: String,
    bio: String,
    avatar_url: String,
    links: vector<Link>,
    sui_points: u64,
    trust_score: u64,
    total_clicks: u64,
    created_at: u64,
    last_spin_epoch: u64,
}

/// # Link Structure
/// 
/// Represents a single link in a user's profile.
/// 
/// ## Abilities
/// - `store`: Can be stored in other structs (Profile)
/// - `drop`: Can be safely dropped when no longer needed
/// 
/// ## Fields
/// - `title`: Display name for the link
/// - `url`: Destination URL
/// - `clicks`: Number of times this link was clicked
/// - `active`: Whether the link is currently visible
public struct Link has store, drop {
    title: String,
    url: String,
    clicks: u64,
    active: bool,
}

/// # Global Treasury
/// 
/// Shared object that holds the protocol's SUI balance for rewards.
/// 
/// ## Purpose
/// - Stores deposited SUI for user rewards
/// - Distributes SUI when users claim points
/// - Can be funded by anyone (donations/protocol revenue)
/// 
/// ## Fields
/// - `id`: Unique object identifier
/// - `balance`: SUI balance available for distribution
public struct Treasury has key {
    id: UID,
    balance: sui::balance::Balance<sui::sui::SUI>,
}

/// # Global Statistics
/// 
/// Shared object tracking protocol-wide metrics.
/// 
/// ## Purpose
/// - Track total number of profiles created
/// - Count all link clicks across platform
/// - Monitor donation activity
/// 
/// ## Fields
/// - `id`: Unique object identifier
/// - `total_profiles`: Number of profiles ever created
/// - `total_clicks`: Sum of all link clicks
/// - `total_donations`: Count of donation transactions
public struct GlobalStats has key {
    id: UID,
    total_profiles: u64,
    total_clicks: u64,
    total_donations: u64,
}

// =============================================================================
// PROFILE ACCESSORS (Public - Read-Only)
// =============================================================================

/// Get the owner address of a profile
public fun profile_owner(profile: &Profile): address {
    profile.owner
}

/// Get the handle of a profile
public fun profile_handle(profile: &Profile): String {
    profile.handle
}

/// Get the current points balance of a profile
public fun profile_points(profile: &Profile): u64 {
    profile.sui_points
}

/// Get the trust score of a profile
public fun profile_trust_score(profile: &Profile): u64 {
    profile.trust_score
}

/// Get immutable reference to profile's links
public fun profile_links(profile: &Profile): &vector<Link> {
    &profile.links
}

/// Get mutable reference to profile's links (public for flexibility)
public fun profile_links_mut(profile: &mut Profile): &mut vector<Link> {
    &mut profile.links
}

/// Get the last epoch when wheel was spun
public fun profile_last_spin_epoch(profile: &Profile): u64 {
    profile.last_spin_epoch
}

/// Get the total clicks count
public fun profile_total_clicks(profile: &Profile): u64 {
    profile.total_clicks
}

// =============================================================================
// LINK CREATION & MANIPULATION (Package-Only)
// =============================================================================

/// Create a new link with default values
/// 
/// ## Returns
/// A new Link with 0 clicks and active=true
public(package) fun new_link(
    title: String,
    url: String
): Link {
    Link {
        title,
        url,
        clicks: 0,
        active: true,
    }
}

/// Increment the click count of a link
public(package) fun link_increment_clicks(link: &mut Link) {
    link.clicks = link.clicks + 1;
}

/// Toggle the active state of a link
public(package) fun link_toggle_active(link: &mut Link) {
    link.active = !link.active;
}

// =============================================================================
// PROFILE MUTATORS (Package-Only)
// =============================================================================

/// Add points to a profile
public(package) fun add_points(profile: &mut Profile, amount: u64) {
    profile.sui_points = profile.sui_points + amount;
}

/// Deduct points from a profile (for claiming rewards)
public(package) fun deduct_points(profile: &mut Profile, amount: u64) {
    profile.sui_points = profile.sui_points - amount;
}

/// Increment trust score
public(package) fun increment_trust(profile: &mut Profile, amount: u64) {
    profile.trust_score = profile.trust_score + amount;
}

/// Increment total clicks counter
public(package) fun increment_clicks(profile: &mut Profile) {
    profile.total_clicks = profile.total_clicks + 1;
}

/// Update the last spin epoch (for daily wheel cooldown)
public(package) fun update_last_spin(profile: &mut Profile, epoch: u64) {
    profile.last_spin_epoch = epoch;
}

/// Update profile bio
public(package) fun update_bio(profile: &mut Profile, bio: String) {
    profile.bio = bio;
}

/// Update profile avatar URL
public(package) fun update_avatar(profile: &mut Profile, avatar_url: String) {
    profile.avatar_url = avatar_url;
}

// =============================================================================
// GLOBAL STATS ACCESSORS & MUTATORS
// =============================================================================

/// Get total number of profiles created
public fun stats_total_profiles(stats: &GlobalStats): u64 {
    stats.total_profiles
}

/// Increment profile count (called on profile creation)
public(package) fun increment_profiles(stats: &mut GlobalStats) {
    stats.total_profiles = stats.total_profiles + 1;
}

/// Increment global click count
public(package) fun increment_clicks_global(stats: &mut GlobalStats) {
    stats.total_clicks = stats.total_clicks + 1;
}

// =============================================================================
// OBJECT CREATION (Package-Only)
// =============================================================================

/// Create a new Profile instance
/// 
/// ## Parameters
/// - `owner`: Address of the profile owner
/// - `handle`: User's chosen handle
/// - `bio`: Profile biography
/// - `avatar_url`: Avatar image URL
/// - `ctx`: Transaction context (for generating UID)
/// 
/// ## Returns
/// A new Profile with:
/// - 0 points
/// - 100 trust score (starting value)
/// - Empty links vector
/// - Current epoch as created_at
public(package) fun new_profile(
    owner: address,
    handle: String,
    bio: String,
    avatar_url: String,
    ctx: &mut TxContext
): Profile {
    Profile {
        id: object::new(ctx),
        owner,
        handle,
        bio,
        avatar_url,
        links: vector::empty(),
        sui_points: 0,
        trust_score: 100,
        total_clicks: 0,
        created_at: ctx.epoch(),
        last_spin_epoch: 0,
    }
}

/// Create a new Treasury instance
public(package) fun new_treasury(ctx: &mut TxContext): Treasury {
    Treasury {
        id: object::new(ctx),
        balance: sui::balance::zero(),
    }
}

/// Create a new GlobalStats instance
public(package) fun new_stats(ctx: &mut TxContext): GlobalStats {
    GlobalStats {
        id: object::new(ctx),
        total_profiles: 0,
        total_clicks: 0,
        total_donations: 0,
    }
}

// =============================================================================
// TREASURY ACCESSORS (Package-Only)
// =============================================================================

/// Get the current balance value of the treasury
public(package) fun treasury_balance_value(treasury: &Treasury): u64 {
    treasury.balance.value()
}

/// Split a specified amount from treasury balance
/// 
/// ## Parameters
/// - `treasury`: Mutable reference to Treasury
/// - `amount`: Amount in MIST to split
/// 
/// ## Returns
/// Balance object with the requested amount
public(package) fun treasury_balance_split(treasury: &mut Treasury, amount: u64): sui::balance::Balance<sui::sui::SUI> {
    treasury.balance.split(amount)
}

/// Join a balance into the treasury
/// 
/// ## Parameters
/// - `treasury`: Mutable reference to Treasury
/// - `balance`: Balance to add to treasury
public(package) fun treasury_balance_join(treasury: &mut Treasury, balance: sui::balance::Balance<sui::sui::SUI>) {
    treasury.balance.join(balance);
}

// =============================================================================
// SHARED OBJECT SHARING (Package-Only)
// =============================================================================

/// Share the treasury object (called during init)
public(package) fun share_treasury(treasury: Treasury) {
    transfer::share_object(treasury);
}

/// Share the stats object (called during init)
public(package) fun share_stats(stats: GlobalStats) {
    transfer::share_object(stats);
}

// =============================================================================
// PROFILE TRANSFER (Package-Only)
// =============================================================================

/// Transfer profile to recipient (Soulbound - one-time only)
/// 
/// ## Note
/// Profiles don't have `store` ability, so they cannot be traded.
/// This function is only called once during creation.
public(package) fun transfer_profile(profile: Profile, recipient: address) {
    transfer::transfer(profile, recipient);
}
