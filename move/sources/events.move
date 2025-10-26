// Copyright (c) ChainCred Team
// SPDX-License-Identifier: MIT

/// # Event Definitions Module
/// 
/// This module contains all blockchain events emitted by the ChainCred protocol.
/// Events are critical for off-chain indexing, analytics, and frontend updates.
/// 
/// ## Purpose
/// - Enable real-time monitoring of protocol activity
/// - Support indexers and explorers
/// - Provide audit trail for all significant actions
/// 
/// ## Design Principles
/// - All events have `copy` and `drop` abilities
/// - Events contain only essential data (gas optimization)
/// - Clear naming convention: `<Action><Past Tense>`
/// 
/// ## Mysten Labs Best Practices
/// - Package-private emit functions for controlled emission
/// - Structured event data for easy parsing
/// - Consistent ID references for cross-event tracking
module suilink::events;

use std::string::String;

// =============================================================================
// EVENT STRUCTS
// =============================================================================

/// Emitted when a new profile is created
/// 
/// ## Fields
/// - `profile_id`: Object ID of the created profile
/// - `owner`: Address of the profile owner
/// - `handle`: User's chosen handle
/// 
/// ## Use Cases
/// - Index new profiles for leaderboards
/// - Track user onboarding metrics
/// - Link profile ID to handle in database
public struct ProfileCreated has copy, drop {
    profile_id: ID,
    owner: address,
    handle: String,
}

/// Emitted when a link is added to a profile
/// 
/// ## Fields
/// - `profile_id`: ID of the profile that owns the link
/// - `title`: Title of the added link
/// 
/// ## Use Cases
/// - Track link creation activity
/// - Validate link count per profile
/// - Monitor content moderation needs
public struct LinkAdded has copy, drop {
    profile_id: ID,
    title: String,
}

/// Emitted when a link is clicked
/// 
/// ## Fields
/// - `profile_id`: ID of the profile whose link was clicked
/// - `points_earned`: Number of points awarded (usually 1)
/// 
/// ## Use Cases
/// - Calculate profile engagement metrics
/// - Track points distribution
/// - Analyze click patterns
public struct ClickRecorded has copy, drop {
    profile_id: ID,
    points_earned: u64,
}

/// Emitted when a user claims their accumulated rewards
/// 
/// ## Fields
/// - `profile_id`: ID of the claiming profile
/// - `points`: Number of points claimed
/// - `sui_amount`: Amount of SUI transferred (in MIST)
/// 
/// ## Use Cases
/// - Monitor treasury outflows
/// - Calculate conversion rates
/// - Track user reward patterns
public struct RewardsClaimed has copy, drop {
    profile_id: ID,
    points: u64,
    sui_amount: u64,
}

/// Emitted when a user spins the daily reward wheel
/// 
/// ## Fields
/// - `profile_id`: ID of the spinning profile
/// - `reward_type`: Type of reward (1=Points, 2=Trust)
/// - `reward_value`: Amount of reward received
/// 
/// ## Use Cases
/// - Track daily active users
/// - Analyze reward distribution
/// - Monitor wheel engagement
public struct WheelSpun has copy, drop {
    profile_id: ID,
    reward_type: u8, // 1=Points, 2=Trust
    reward_value: u64,
}

// =============================================================================
// EVENT EMITTERS (Package-Only)
// =============================================================================

/// Emit a ProfileCreated event
/// 
/// ## Called By
/// `profile::create_profile`
public(package) fun emit_profile_created(
    profile_id: ID,
    owner: address,
    handle: String
) {
    sui::event::emit(ProfileCreated {
        profile_id,
        owner,
        handle,
    });
}

/// Emit a LinkAdded event
/// 
/// ## Called By
/// `links::add_link`
public(package) fun emit_link_added(
    profile_id: ID,
    title: String
) {
    sui::event::emit(LinkAdded {
        profile_id,
        title,
    });
}

/// Emit a ClickRecorded event
/// 
/// ## Called By
/// `links::record_click`
public(package) fun emit_click_recorded(
    profile_id: ID,
    points_earned: u64
) {
    sui::event::emit(ClickRecorded {
        profile_id,
        points_earned,
    });
}

/// Emit a RewardsClaimed event
/// 
/// ## Called By
/// `rewards::claim_rewards`
public(package) fun emit_rewards_claimed(
    profile_id: ID,
    points: u64,
    sui_amount: u64
) {
    sui::event::emit(RewardsClaimed {
        profile_id,
        points,
        sui_amount,
    });
}

/// Emit a WheelSpun event
/// 
/// ## Called By
/// `rewards::spin_wheel`
public(package) fun emit_wheel_spun(
    profile_id: ID,
    reward_type: u8,
    reward_value: u64
) {
    sui::event::emit(WheelSpun {
        profile_id,
        reward_type,
        reward_value,
    });
}
