// Copyright (c) ChainCred Team
// SPDX-License-Identifier: MIT

/// # Profile Management Module
/// 
/// This module handles all profile-related operations:
/// - Profile creation (Soulbound NFTs)
/// - Profile updates (bio, avatar)
/// 
/// ## Soulbound Design
/// Profiles are non-transferable "Soulbound" NFTs that represent
/// a user's on-chain identity. Once created, they cannot be traded
/// or transferred, ensuring identity permanence.
/// 
/// ## Security
/// - All mutations require ownership verification
/// - Profile data immutable except through update functions
/// - Handle uniqueness not enforced (users can have duplicates)
/// 
/// ## Mysten Labs Best Practices
/// - Clear ownership checks with descriptive assertions
/// - Minimal public functions (create, update)
/// - Delegation to types module for data manipulation
module suilink::profile;

use std::string::String;
use suilink::types::{Self, Profile, GlobalStats};
use suilink::events;

// =============================================================================
// PUBLIC FUNCTIONS
// =============================================================================

/// Create a new user profile (Soulbound NFT)
/// 
/// ## Description
/// Creates a new Profile NFT and transfers it to the caller.
/// The profile is "soulbound" - it cannot be transferred after creation.
/// 
/// ## Parameters
/// - `handle`: User's chosen username/handle
/// - `bio`: Profile biography or description
/// - `avatar_url`: Avatar image (emoji or Walrus URL)
/// - `stats`: Mutable reference to GlobalStats (for incrementing)
/// - `ctx`: Transaction context
/// 
/// ## Effects
/// 1. Creates new Profile with 0 points, 100 trust score
/// 2. Increments global profile count
/// 3. Emits ProfileCreated event
/// 4. Transfers profile to sender (cannot be transferred again)
/// 
/// ## Example
/// ```move
/// profile::create_profile(
///     string::utf8(b"web3_user"),
///     string::utf8(b"Building the future of Web3"),
///     string::utf8(b"🚀"),
///     &mut stats,
///     ctx
/// );
/// ```
public fun create_profile(
    handle: String,
    bio: String,
    avatar_url: String,
    stats: &mut GlobalStats,
    ctx: &mut TxContext
) {
    let sender = ctx.sender();
    
    // Create new profile via types module
    let profile = types::new_profile(
        sender,
        handle,
        bio,
        avatar_url,
        ctx
    );

    // Update global statistics
    types::increment_profiles(stats);

    // Emit creation event for indexers
    events::emit_profile_created(
        object::id(&profile),
        sender,
        handle
    );

    // Transfer to owner (soulbound - non-transferable afterward)
    types::transfer_profile(profile, sender);
}

/// Update profile information (bio and avatar only)
/// 
/// ## Description
/// Allows profile owner to update their bio and avatar.
/// Handle cannot be changed after creation.
/// 
/// ## Parameters
/// - `profile`: Mutable reference to the profile to update
/// - `bio`: New biography text
/// - `avatar_url`: New avatar (emoji or Walrus URL)
/// - `ctx`: Transaction context (for ownership verification)
/// 
/// ## Abort Conditions
/// - Caller is not the profile owner (ENotOwner)
/// 
/// ## Example
/// ```move
/// profile::update_profile(
///     &mut my_profile,
///     string::utf8(b"Updated bio"),
///     string::utf8(b"🎯"),
///     ctx
/// );
/// ```
public fun update_profile(
    profile: &mut Profile,
    bio: String,
    avatar_url: String,
    ctx: &TxContext
) {
    // Verify ownership - only owner can update their profile
    assert!(types::profile_owner(profile) == ctx.sender(), types::error_not_owner());

    // Update profile fields via types module
    types::update_bio(profile, bio);
    types::update_avatar(profile, avatar_url);
}
