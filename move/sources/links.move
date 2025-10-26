// Copyright (c) ChainCred Team
// SPDX-License-Identifier: MIT

/// # Link Management Module
/// 
/// This module handles all link-related operations for user profiles:
/// - Adding new links (LinkTree-style)
/// - Recording clicks (earning points!)
/// - Toggling link visibility
/// 
/// ## Click-to-Earn Mechanism
/// Every time a link is clicked, the profile owner earns 1 Sui Point.
/// This creates a direct incentive for content sharing and engagement.
/// 
/// ## Trust Score System
/// Every 10 clicks awards +1 trust score, building on-chain reputation.
/// 
/// ## Security
/// - All operations require profile ownership
/// - Link index validation prevents out-of-bounds access
/// - Global stats updated atomically with local changes
/// 
/// ## Mysten Labs Best Practices
/// - Batch updates (local + global state) in single transaction
/// - Clear error messages for validation failures
/// - Efficient vector operations
module suilink::links;

use std::string::String;
use suilink::types::{Self, Profile, GlobalStats};
use suilink::events;

// =============================================================================
// PUBLIC FUNCTIONS
// =============================================================================

/// Add a new link to a user's profile
/// 
/// ## Description
/// Creates a new link and appends it to the profile's links vector.
/// New links are created as active by default with 0 clicks.
/// 
/// ## Parameters
/// - `profile`: Mutable reference to the profile
/// - `title`: Display title for the link (e.g., "My Website")
/// - `url`: Destination URL (e.g., "https://example.com")
/// - `ctx`: Transaction context (for ownership verification)
/// 
/// ## Effects
/// 1. Verifies caller owns the profile
/// 2. Creates new Link with title, url, clicks=0, active=true
/// 3. Appends link to profile's links vector
/// 4. Emits LinkAdded event
/// 
/// ## Abort Conditions
/// - Caller is not the profile owner (ENotOwner)
/// 
/// ## Example
/// ```move
/// links::add_link(
///     &mut my_profile,
///     string::utf8(b"My Blog"),
///     string::utf8(b"https://myblog.com"),
///     ctx
/// );
/// ```
public fun add_link(
    profile: &mut Profile,
    title: String,
    url: String,
    ctx: &TxContext
) {
    // Verify ownership - only owner can add links
    assert!(types::profile_owner(profile) == ctx.sender(), types::error_not_owner());

    // Create new link with default values (0 clicks, active)
    let new_link = types::new_link(title, url);

    // Add to profile's links vector
    types::profile_links_mut(profile).push_back(new_link);

    // Emit event for indexers and frontend
    events::emit_link_added(
        object::id(profile),
        title
    );
}

/// Record a click on a link (EARN POINTS!)
/// 
/// ## Description
/// This is the core "Click-to-Earn" function. When a link is clicked:
/// 1. Link's click counter increments
/// 2. Profile earns 1 Sui Point
/// 3. Total clicks counter increments
/// 4. Trust score increases every 10 clicks
/// 5. Global stats are updated
/// 
/// ## Parameters
/// - `profile`: Mutable reference to the profile
/// - `link_index`: Index of the clicked link (0-based)
/// - `stats`: Mutable reference to GlobalStats
/// - `ctx`: Transaction context (for ownership verification)
/// 
/// ## Effects
/// 1. Increments link.clicks by 1
/// 2. Awards 1 Sui Point to profile
/// 3. Increments profile.total_clicks
/// 4. Awards +1 trust score if total_clicks % 10 == 0
/// 5. Increments global click counter
/// 6. Emits ClickRecorded event
/// 
/// ## Abort Conditions
/// - Caller is not the profile owner (ENotOwner)
/// - link_index is out of bounds (EInvalidIndex)
/// 
/// ## Example
/// ```move
/// links::record_click(
///     &mut my_profile,
///     0, // first link
///     &mut stats,
///     ctx
/// );
/// ```
/// 
/// ## Note
/// In production, consider adding cooldown or verification to prevent
/// spam/bot clicks. Current implementation trusts the caller.
public fun record_click(
    profile: &mut Profile,
    link_index: u64,
    stats: &mut GlobalStats,
    ctx: &TxContext
) {
    // Verify ownership - only owner can record clicks on their links
    assert!(types::profile_owner(profile) == ctx.sender(), types::error_not_owner());
    
    // Get mutable access to links vector
    let links = types::profile_links_mut(profile);
    
    // Validate link index
    assert!(link_index < links.length(), types::error_invalid_index());

    // Increment the specific link's click counter
    let link = &mut links[link_index];
    types::link_increment_clicks(link);

    // Award Sui Points (1 point per click)
    types::add_points(profile, types::points_per_click());
    
    // Increment profile's total clicks
    types::increment_clicks(profile);

    // Trust score boost: +1 trust every 10 clicks
    if (types::profile_total_clicks(profile) % 10 == 0) {
        types::increment_trust(profile, 1);
    };

    // Update global statistics
    types::increment_clicks_global(stats);

    // Emit event with points earned
    events::emit_click_recorded(
        object::id(profile),
        types::points_per_click()
    );
}

/// Toggle a link's active state (show/hide)
/// 
/// ## Description
/// Allows profile owner to enable/disable links without deleting them.
/// Inactive links are hidden from the public profile view.
/// 
/// ## Parameters
/// - `profile`: Mutable reference to the profile
/// - `link_index`: Index of the link to toggle (0-based)
/// - `ctx`: Transaction context (for ownership verification)
/// 
/// ## Effects
/// 1. Verifies caller owns the profile
/// 2. Toggles link.active (true→false or false→true)
/// 
/// ## Abort Conditions
/// - Caller is not the profile owner (ENotOwner)
/// - link_index is out of bounds (EInvalidIndex)
/// 
/// ## Use Cases
/// - Temporarily hide outdated links
/// - A/B testing different link sets
/// - Seasonal content management
/// 
/// ## Example
/// ```move
/// links::toggle_link(
///     &mut my_profile,
///     2, // third link
///     ctx
/// );
/// ```
public fun toggle_link(
    profile: &mut Profile,
    link_index: u64,
    ctx: &TxContext
) {
    // Verify ownership
    assert!(types::profile_owner(profile) == ctx.sender(), types::error_not_owner());
    
    // Get mutable access to links
    let links = types::profile_links_mut(profile);
    
    // Validate index
    assert!(link_index < links.length(), types::error_invalid_index());

    // Toggle the link's active state
    let link = &mut links[link_index];
    types::link_toggle_active(link);
}
