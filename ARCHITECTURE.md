# 🏗️ ChainCred Architecture

This document describes the technical architecture of ChainCred.

## 📊 System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                         Frontend                            │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐            │
│  │  Next.js   │  │  React     │  │  Tailwind  │            │
│  │  App Router│  │  TypeScript│  │  CSS       │            │
│  └────────────┘  └────────────┘  └────────────┘            │
│         │                │                │                 │
│         └────────────────┴────────────────┘                 │
│                        │                                    │
│                        ▼                                    │
│         ┌──────────────────────────────┐                    │
│         │   @mysten/dapp-kit           │                    │
│         │   Sui Wallet Integration     │                    │
│         └──────────────────────────────┘                    │
└─────────────────────────┬───────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                    Sui Blockchain                           │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              suilink::main Module                    │   │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐     │   │
│  │  │  Profile   │  │  Links     │  │  Treasury  │     │   │
│  │  │  (NFT)     │  │  Container │  │  (Shared)  │     │   │
│  │  └────────────┘  └────────────┘  └────────────┘     │   │
│  │  ┌────────────┐  ┌────────────┐                     │   │
│  │  │   Badge    │  │   Stats    │                     │   │
│  │  │   (NFT)    │  │  (Shared)  │                     │   │
│  │  └────────────┘  └────────────┘                     │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                  Walrus Storage                             │
│  ┌──────────────────────────────────────────────────────┐   │
│  │           Decentralized File Storage                 │   │
│  │      (Profile Pictures, Avatars, Files)              │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

## 🎯 Components

### Frontend Layer

#### **Next.js App Router**
- Server and client components
- File-based routing
- API routes (future)
- Optimized builds

#### **Key Pages**
- `/` - Landing page
- `/profile` - User profile management
- `/p/[handle]` - Public profile view

#### **Core Components**
```
app/
├── components/
│   ├── Navbar.tsx              # Navigation with wallet connection
│   ├── HeroSection.tsx          # Landing hero
│   ├── WhatIsSection.tsx        # Feature showcase
│   ├── FeaturesSection.tsx      # On-chain features
│   ├── DonateSection.tsx        # Tree planting
│   ├── LeaderboardSection.tsx   # Top profiles
│   ├── ProfileCard.tsx          # Profile display
│   ├── LinksManager.tsx         # Link CRUD
│   ├── QRCodeDisplay.tsx        # QR generation
│   ├── CreateProfileModal.tsx   # Profile creation
│   ├── ParticleBackground.tsx   # Animated background
│   └── Footer.tsx               # Site footer
```

### Blockchain Layer (Move)

#### **Smart Contract Structure**

```move
module suilink::main {
    // Core Structs
    struct Profile has key { ... }         // User profile NFT
    struct ProfileLinks has key { ... }    // Links container
    struct VerifiedBadge has key { ... }   // Badge NFT
    struct Treasury has key { ... }        // Donation pool
    struct GlobalStats has key { ... }     // Platform stats
    
    // Entry Functions
    fun create_profile()
    fun add_link()
    fun record_click()
    fun donate()
    fun issue_verified_badge()
    fun update_profile()
    fun toggle_link()
    
    // Events
    struct ProfileCreated has copy, drop { ... }
    struct LinkAdded has copy, drop { ... }
    struct ClickRecorded has copy, drop { ... }
    struct DonationReceived has copy, drop { ... }
}
```

#### **Object Model**

**Owned Objects** (belong to user wallet):
- Profile NFT
- ProfileLinks
- VerifiedBadge

**Shared Objects** (accessible by all):
- Treasury
- GlobalStats

### Storage Layer

#### **Walrus Integration**

```typescript
// Upload flow
File → FormData → Walrus Publisher → BlobID
      → Walrus Aggregator → URL

// Retrieval
BlobID → https://aggregator.walrus-testnet.walrus.space/v1/{blobID}
```

## 🔄 Data Flow

### Profile Creation Flow

```
1. User clicks "Create Profile"
   ↓
2. Fill form (handle, bio, avatar)
   ↓
3. [Optional] Upload avatar to Walrus
   ↓
4. Get Walrus blobID
   ↓
5. Build transaction (create_profile)
   ↓
6. Sign with wallet
   ↓
7. Submit to Sui blockchain
   ↓
8. Wait for confirmation
   ↓
9. Profile NFT minted to user
   ↓
10. Update UI with new profile
```

### Link Click Flow

```
1. User clicks link on public profile
   ↓
2. Frontend calls record_click()
   ↓
3. Smart contract:
   - Increments link click count
   - Awards +1 Sui Point
   - Updates total clicks
   - Checks trust score update (every 10 clicks)
   ↓
4. Emits ClickRecorded event
   ↓
5. Redirect to link URL
   ↓
6. Update UI with new stats
```

### Donation Flow

```
1. User enters SUI amount
   ↓
2. Calculate trees (1 SUI = 1 tree)
   ↓
3. Build transaction (donate)
   ↓
4. Split coin from gas
   ↓
5. Call donate() with coin
   ↓
6. Smart contract:
   - Add to treasury balance
   - Increment trees_planted
   - Track donor
   - Update stats
   ↓
7. Emit DonationReceived event
   ↓
8. Update UI with new tree count
```

## 🔐 Security Architecture

### Smart Contract Security

- **Soulbound NFTs**: Profiles cannot be transferred
- **Access Control**: Only owners can modify their profile
- **Immutable Code**: Contracts cannot be changed after deployment
- **Event Logging**: All actions recorded on-chain

### Frontend Security

- **Wallet Integration**: All transactions require user approval
- **No Private Keys**: Keys never leave wallet
- **Input Validation**: All user input validated
- **XSS Protection**: React automatic escaping

## 📈 State Management

### Frontend State

```typescript
// Wallet State (via @mysten/dapp-kit)
- currentAccount: SuiAddress | null
- connected: boolean
- signAndExecuteTransaction()

// Profile State
- profile: Profile | null
- links: Link[]
- loading: boolean

// Global State
- stats: GlobalStats
- leaderboard: Profile[]
- treesPlanted: number
```

### Blockchain State

```move
// Per User (Owned)
Profile {
    owner: address,
    handle: String,
    sui_points: u64,
    trust_score: u64,
    ...
}

// Global (Shared)
Treasury {
    balance: Balance<SUI>,
    trees_planted: u64,
    ...
}

GlobalStats {
    total_profiles: u64,
    total_clicks: u64,
    ...
}
```

## 🚀 Performance Optimizations

### Frontend

- **Code Splitting**: Route-based lazy loading
- **Image Optimization**: Next.js Image component
- **CSS**: Tailwind purging unused styles
- **Caching**: React Query for blockchain data
- **Lazy Loading**: Components loaded on demand

### Blockchain

- **Gas Optimization**: Efficient Move code
- **Batch Operations**: Multiple actions in one transaction
- **Shared Objects**: Minimize object creation
- **Event Emissions**: Lightweight event structs

## 🌐 Network Communication

### Frontend ↔ Wallet

```
React Component
  ↓ (useSignAndExecuteTransaction)
@mysten/dapp-kit
  ↓ (Browser Extension API)
Sui Wallet Extension
  ↓ (JSON-RPC)
Sui Network
```

### Frontend ↔ Walrus

```
File Upload
  ↓ (PUT /v1/store)
Walrus Publisher
  ↓ (Store & Certify)
Walrus Network
  ↓ (Return BlobID)
Frontend
```

### Reading Blockchain Data

```
Frontend
  ↓ (getSuiClient)
@mysten/sui.js
  ↓ (JSON-RPC)
Sui Full Node
  ↓ (Query)
Blockchain State
```

## 📦 Deployment Architecture

### Development
```
localhost:3000 → Local Dev Server
          ↓
    Sui Testnet
          ↓
  Walrus Testnet
```

### Production
```
Vercel CDN → Next.js App
      ↓
  Sui Mainnet
      ↓
Walrus Mainnet
```

## 🔄 Upgrade Strategy

### Smart Contract
- Deploy new version
- Migrate data (if needed)
- Update frontend package ID
- Deprecate old version

### Frontend
- Git push to main
- Vercel auto-deploys
- Zero downtime
- Rollback available

## 📊 Monitoring & Analytics

### Blockchain Events
- ProfileCreated
- LinkAdded
- ClickRecorded
- DonationReceived

### Frontend Metrics
- Page views
- Wallet connections
- Profile creations
- Link clicks

### Performance
- Transaction success rate
- Average gas costs
- Page load times
- Error rates

## 🎯 Future Architecture Enhancements

- [ ] GraphQL API for data querying
- [ ] Redis caching layer
- [ ] WebSocket for real-time updates
- [ ] IPFS backup for Walrus data
- [ ] Multi-sig treasury
- [ ] Oracle integration
- [ ] L2 scaling solution
- [ ] Mobile native apps

---

**Last Updated**: 2025-01-XX
**Version**: 1.0.0

