/// ChainCred (SuiLink) - On-Chain Identity & LinkTree Platform
/// Built on Sui Blockchain
module suilink::main {
    use sui::object::{Self, UID, ID};
    use sui::tx_context::{Self, TxContext};
    use sui::transfer;
    use sui::coin::{Self, Coin};
    use sui::sui::SUI;
    use sui::event;
    use sui::table::{Self, Table};
    use std::string::{Self, String};
    use std::vector;
    use sui::balance::{Self, Balance};

    // ==================== Error Codes ====================
    const E_NOT_PROFILE_OWNER: u64 = 1;
    const E_PROFILE_ALREADY_EXISTS: u64 = 2;
    const E_INSUFFICIENT_DONATION: u64 = 3;
    const E_INVALID_LINK_INDEX: u64 = 4;

    // ==================== Structs ====================

    /// Main Profile NFT - Soulbound (non-transferable)
    public struct Profile has key {
        id: UID,
        owner: address,
        handle: String,
        bio: String,
        avatar_url: String, // Walrus hash or URL
        sui_points: u64,
        trust_score: u64,
        total_clicks: u64,
        verified: bool,
        created_at: u64,
    }

    /// Individual Link
    public struct Link has store {
        title: String,
        url: String,
        clicks: u64,
        active: bool,
    }

    /// Links Container for each profile
    public struct ProfileLinks has key {
        id: UID,
        profile_id: ID,
        links: vector<Link>,
    }

    /// Verified Badge NFT - Soulbound
    public struct VerifiedBadge has key {
        id: UID,
        profile_id: ID,
        issued_at: u64,
        badge_level: u8, // 1: Bronze, 2: Silver, 3: Gold
    }

    /// Global Treasury for donations
    public struct Treasury has key {
        id: UID,
        balance: Balance<SUI>,
        total_donated: u64,
        trees_planted: u64,
        donors: Table<address, u64>, // address -> total donated
    }

    /// Global Statistics
    public struct GlobalStats has key {
        id: UID,
        total_profiles: u64,
        total_clicks: u64,
        total_donations: u64,
    }

    // ==================== Events ====================

    public struct ProfileCreated has copy, drop {
        profile_id: ID,
        owner: address,
        handle: String,
        timestamp: u64,
    }

    public struct LinkAdded has copy, drop {
        profile_id: ID,
        link_title: String,
        timestamp: u64,
    }

    public struct ClickRecorded has copy, drop {
        profile_id: ID,
        link_index: u64,
        sui_points_earned: u64,
        timestamp: u64,
    }

    public struct DonationReceived has copy, drop {
        donor: address,
        amount: u64,
        trees_planted: u64,
        timestamp: u64,
    }

    public struct TrustScoreUpdated has copy, drop {
        profile_id: ID,
        old_score: u64,
        new_score: u64,
        timestamp: u64,
    }

    public struct BadgeIssued has copy, drop {
        profile_id: ID,
        badge_level: u8,
        timestamp: u64,
    }

    // ==================== Init Function ====================

    /// Initialize the module with Treasury and Stats
    fun init(ctx: &mut TxContext) {
        let treasury = Treasury {
            id: object::new(ctx),
            balance: balance::zero(),
            total_donated: 0,
            trees_planted: 0,
            donors: table::new(ctx),
        };

        let stats = GlobalStats {
            id: object::new(ctx),
            total_profiles: 0,
            total_clicks: 0,
            total_donations: 0,
        };

        transfer::share_object(treasury);
        transfer::share_object(stats);
    }

    // ==================== Entry Functions ====================

    /// Create a new profile (soulbound NFT)
    public entry fun create_profile(
        handle: vector<u8>,
        bio: vector<u8>,
        avatar_url: vector<u8>,
        stats: &mut GlobalStats,
        ctx: &mut TxContext
    ) {
        let sender = tx_context::sender(ctx);
        let timestamp = tx_context::epoch(ctx);

        let profile = Profile {
            id: object::new(ctx),
            owner: sender,
            handle: string::utf8(handle),
            bio: string::utf8(bio),
            avatar_url: string::utf8(avatar_url),
            sui_points: 0,
            trust_score: 100, // Starting trust score
            total_clicks: 0,
            verified: false,
            created_at: timestamp,
        };

        let profile_id = object::id(&profile);

        // Create empty links container
        let links_container = ProfileLinks {
            id: object::new(ctx),
            profile_id,
            links: vector::empty(),
        };

        // Update global stats
        stats.total_profiles = stats.total_profiles + 1;

        // Emit event
        event::emit(ProfileCreated {
            profile_id,
            owner: sender,
            handle: string::utf8(handle),
            timestamp,
        });

        // Transfer to owner (soulbound - only transfer once)
        transfer::transfer(profile, sender);
        transfer::transfer(links_container, sender);
    }

    /// Add a new link to profile
    public entry fun add_link(
        links: &mut ProfileLinks,
        title: vector<u8>,
        url: vector<u8>,
        ctx: &mut TxContext
    ) {
        let new_link = Link {
            title: string::utf8(title),
            url: string::utf8(url),
            clicks: 0,
            active: true,
        };

        vector::push_back(&mut links.links, new_link);

        let timestamp = tx_context::epoch(ctx);
        event::emit(LinkAdded {
            profile_id: links.profile_id,
            link_title: string::utf8(title),
            timestamp,
        });
    }

    /// Record a click on a link (earn Sui Points)
    public entry fun record_click(
        profile: &mut Profile,
        links: &mut ProfileLinks,
        link_index: u64,
        stats: &mut GlobalStats,
        ctx: &mut TxContext
    ) {
        let sender = tx_context::sender(ctx);
        assert!(profile.owner == sender, E_NOT_PROFILE_OWNER);
        assert!(link_index < vector::length(&links.links), E_INVALID_LINK_INDEX);

        let link = vector::borrow_mut(&mut links.links, link_index);
        link.clicks = link.clicks + 1;

        // Award Sui Points (1 point per click)
        profile.sui_points = profile.sui_points + 1;
        profile.total_clicks = profile.total_clicks + 1;

        // Update trust score (every 10 clicks = +1 trust)
        if (profile.total_clicks % 10 == 0) {
            let old_score = profile.trust_score;
            profile.trust_score = profile.trust_score + 1;
            
            event::emit(TrustScoreUpdated {
                profile_id: object::id(profile),
                old_score,
                new_score: profile.trust_score,
                timestamp: tx_context::epoch(ctx),
            });
        };

        // Update global stats
        stats.total_clicks = stats.total_clicks + 1;

        let timestamp = tx_context::epoch(ctx);
        event::emit(ClickRecorded {
            profile_id: object::id(profile),
            link_index,
            sui_points_earned: 1,
            timestamp,
        });
    }

    /// Donate SUI to plant trees (Tiered pricing system)
    /// 1 tree = 2 SUI base price with discounts for bulk donations
    public entry fun donate(
        treasury: &mut Treasury,
        payment: Coin<SUI>,
        stats: &mut GlobalStats,
        ctx: &mut TxContext
    ) {
        let amount = coin::value(&payment);
        assert!(amount > 0, E_INSUFFICIENT_DONATION);

        let sender = tx_context::sender(ctx);
        let balance_to_add = coin::into_balance(payment);
        
        // Add to treasury
        balance::join(&mut treasury.balance, balance_to_add);
        treasury.total_donated = treasury.total_donated + amount;
        
        // Calculate trees with tiered pricing (amount in MIST)
        // 1 SUI = 1_000_000_000 MIST
        let sui_amount = amount / 1_000_000_000;
        let trees = calculate_trees(sui_amount);
        
        treasury.trees_planted = treasury.trees_planted + trees;

        // Track donor
        if (table::contains(&treasury.donors, sender)) {
            let current = table::remove(&mut treasury.donors, sender);
            table::add(&mut treasury.donors, sender, current + amount);
        } else {
            table::add(&mut treasury.donors, sender, amount);
        };

        // Update global stats
        stats.total_donations = stats.total_donations + 1;

        let timestamp = tx_context::epoch(ctx);
        event::emit(DonationReceived {
            donor: sender,
            amount,
            trees_planted: trees,
            timestamp,
        });
    }

    /// Issue verified badge (admin function - in production would have access control)
    public entry fun issue_verified_badge(
        profile: &mut Profile,
        badge_level: u8,
        ctx: &mut TxContext
    ) {
        let sender = tx_context::sender(ctx);
        assert!(profile.owner == sender, E_NOT_PROFILE_OWNER);

        profile.verified = true;

        let badge = VerifiedBadge {
            id: object::new(ctx),
            profile_id: object::id(profile),
            issued_at: tx_context::epoch(ctx),
            badge_level,
        };

        let timestamp = tx_context::epoch(ctx);
        event::emit(BadgeIssued {
            profile_id: object::id(profile),
            badge_level,
            timestamp,
        });

        transfer::transfer(badge, sender);
    }

    /// Update profile info
    public entry fun update_profile(
        profile: &mut Profile,
        bio: vector<u8>,
        avatar_url: vector<u8>,
        ctx: &mut TxContext
    ) {
        let sender = tx_context::sender(ctx);
        assert!(profile.owner == sender, E_NOT_PROFILE_OWNER);

        profile.bio = string::utf8(bio);
        profile.avatar_url = string::utf8(avatar_url);
    }

    /// Update link status (enable/disable)
    public entry fun toggle_link(
        profile: &Profile,
        links: &mut ProfileLinks,
        link_index: u64,
        ctx: &mut TxContext
    ) {
        let sender = tx_context::sender(ctx);
        assert!(profile.owner == sender, E_NOT_PROFILE_OWNER);
        assert!(link_index < vector::length(&links.links), E_INVALID_LINK_INDEX);

        let link = vector::borrow_mut(&mut links.links, link_index);
        link.active = !link.active;
    }

    // ==================== Helper Functions ====================
    
    /// Calculate trees based on tiered pricing
    /// Tiered system: more SUI = better price per tree
    /// 1 tree = 2 SUI (base)
    /// 3 trees = 5 SUI (1.67 SUI/tree)
    /// 5 trees = 8 SUI (1.6 SUI/tree)
    /// 10 trees = 15 SUI (1.5 SUI/tree)
    /// 20 trees = 28 SUI (1.4 SUI/tree)
    /// 50 trees = 65 SUI (1.3 SUI/tree)
    fun calculate_trees(sui_amount: u64): u64 {
        if (sui_amount == 0) {
            return 0
        };
        
        // Exact package matches
        if (sui_amount == 2) { return 1 };
        if (sui_amount == 5) { return 3 };
        if (sui_amount == 8) { return 5 };
        if (sui_amount == 15) { return 10 };
        if (sui_amount == 28) { return 20 };
        if (sui_amount >= 65) { return 50 };
        
        // Tiered calculation for custom amounts
        if (sui_amount < 5) {
            return sui_amount / 2  // Base price: 2 SUI per tree
        } else if (sui_amount < 15) {
            return (sui_amount * 10) / 16  // ~1.6 SUI per tree
        } else if (sui_amount < 65) {
            return (sui_amount * 2) / 3  // ~1.5 SUI per tree
        } else {
            return (sui_amount * 10) / 13  // ~1.3 SUI per tree (best rate)
        }
    }

    // ==================== View Functions ====================
    // Note: In practice, these would be public functions that return values
    // For simplicity in this demo, frontend will read object fields directly
}

