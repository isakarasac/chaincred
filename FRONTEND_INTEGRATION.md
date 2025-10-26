# 🔌 Frontend → Smart Contract Entegrasyon Rehberi

## 📋 Genel Bakış

Bu rehber, temizlenmiş SuiLink smart contract'ını frontend'e nasıl bağlayacağınızı gösterir.

---

## 🏗️ Yapı

```
app/
├── utils/
│   ├── constants.ts          # Contract IDs ve ayarlar
│   ├── contract-calls.ts     # ✨ Smart contract wrapper fonksiyonları
│   └── walrus.ts             # Walrus storage
├── components/
│   └── CreateProfileModal.tsx # Örnek kullanım
```

---

## 🎯 1. Contract Wrapper'ları Kullanma

### **Import:**
```typescript
import { createProfileTx, addLinkTx, claimRewardsTx } from "@/app/utils/contract-calls";
import { useSignAndExecuteTransaction } from "@mysten/dapp-kit";
```

### **Kullanım:**
```typescript
const { mutate: signAndExecute } = useSignAndExecuteTransaction();

// Transaction oluştur
const txb = createProfileTx("myhandle", "My bio", "https://avatar.url");

// İmzala ve gönder
signAndExecute(
  { transactionBlock: txb },
  {
    onSuccess: (result) => {
      console.log("✅ Success:", result);
      // Profile ID'yi kaydet
      const profileId = result.effects?.created?.[0]?.reference?.objectId;
      localStorage.setItem('userProfileId', profileId);
    },
    onError: (error) => {
      console.error("❌ Error:", error);
    }
  }
);
```

---

## 📚 Mevcut Fonksiyonlar

### **Profile Management**

#### 1. Create Profile
```typescript
import { createProfileTx } from "@/app/utils/contract-calls";

const txb = createProfileTx(
  "myhandle",           // Handle (username)
  "Building Web3 🚀",  // Bio
  "🎯"                  // Avatar URL or emoji
);
```

#### 2. Update Profile
```typescript
import { updateProfileTx } from "@/app/utils/contract-calls";

const profileId = localStorage.getItem('userProfileId');
const txb = updateProfileTx(
  profileId!,
  "New bio",
  "New avatar URL"
);
```

---

### **Link Management**

#### 3. Add Link
```typescript
import { addLinkTx } from "@/app/utils/contract-calls";

const profileId = localStorage.getItem('userProfileId');
const txb = addLinkTx(
  profileId!,
  "My Twitter",           // Link title
  "https://twitter.com/..." // Link URL
);
```

#### 4. Toggle Link (Active/Inactive)
```typescript
import { toggleLinkTx } from "@/app/utils/contract-calls";

const txb = toggleLinkTx(
  profileId!,
  0  // Link index (0-based)
);
```

#### 5. Record Click (Earn Points!)
```typescript
import { recordClickTx } from "@/app/utils/contract-calls";

const txb = recordClickTx(
  profileId!,
  0  // Link index
);
```

---

### **Rewards**

#### 6. Claim SUI Rewards
```typescript
import { claimRewardsTx } from "@/app/utils/contract-calls";

// 1000 points = 1 SUI
const txb = claimRewardsTx(profileId!);
```

#### 7. Spin Daily Wheel
```typescript
import { spinWheelTx } from "@/app/utils/contract-calls";

// Can only spin once per epoch (~24 hours)
const txb = spinWheelTx(profileId!);
```

---

## 🔍 Profile Data Okuma

### **Sui Client ile Profile Getirme:**

```typescript
import { useSuiClient } from "@mysten/dapp-kit";

const suiClient = useSuiClient();

// Profile object'i al
const profile = await suiClient.getObject({
  id: profileId,
  options: {
    showContent: true,
    showOwner: true,
  }
});

// Profile verilerine eriş
const profileData = profile.data?.content;
console.log("Handle:", profileData.fields.handle);
console.log("Bio:", profileData.fields.bio);
console.log("Points:", profileData.fields.sui_points);
console.log("Links:", profileData.fields.links);
```

---

## 💡 Best Practices

### **1. Profile ID'yi Sakla**
```typescript
// Profile oluşturduktan sonra
const profileId = result.effects?.created?.[0]?.reference?.objectId;
localStorage.setItem('userProfileId', profileId);

// Kullanırken
const savedProfileId = localStorage.getItem('userProfileId');
```

### **2. Hata Yönetimi**
```typescript
signAndExecute(
  { transactionBlock: txb },
  {
    onSuccess: (result) => {
      console.log("✅ Transaction successful:", result.digest);
    },
    onError: (error) => {
      console.error("❌ Transaction failed:", error);
      
      // Kullanıcı dostu hata mesajı
      if (error.message.includes("ENotOwner")) {
        alert("You don't own this profile!");
      } else if (error.message.includes("EInsufficientPoints")) {
        alert("Not enough points to claim!");
      } else {
        alert("Transaction failed. Please try again.");
      }
    }
  }
);
```

### **3. Loading States**
```typescript
const [isLoading, setIsLoading] = useState(false);

const handleCreateProfile = () => {
  setIsLoading(true);
  
  const txb = createProfileTx(handle, bio, avatar);
  
  signAndExecute(
    { transactionBlock: txb },
    {
      onSuccess: () => {
        setIsLoading(false);
        alert("Profile created!");
      },
      onError: () => {
        setIsLoading(false);
        alert("Failed to create profile");
      }
    }
  );
};
```

---

## 🎨 Örnek Component

```typescript
"use client";

import { useState } from "react";
import { useSignAndExecuteTransaction, useCurrentAccount } from "@mysten/dapp-kit";
import { createProfileTx } from "@/app/utils/contract-calls";

export function CreateProfile() {
  const [handle, setHandle] = useState("");
  const [bio, setBio] = useState("");
  const [loading, setLoading] = useState(false);
  
  const account = useCurrentAccount();
  const { mutate: signAndExecute } = useSignAndExecuteTransaction();

  const handleSubmit = () => {
    if (!account) {
      alert("Please connect your wallet first!");
      return;
    }

    setLoading(true);

    const txb = createProfileTx(handle, bio, "🎯");

    signAndExecute(
      { transactionBlock: txb },
      {
        onSuccess: (result) => {
          console.log("✅ Profile created:", result);
          
          // Save Profile ID
          const profileId = result.effects?.created?.[0]?.reference?.objectId;
          if (profileId) {
            localStorage.setItem('userProfileId', profileId);
            alert("Profile created successfully!");
          }
          
          setLoading(false);
        },
        onError: (error) => {
          console.error("❌ Error:", error);
          alert("Failed to create profile");
          setLoading(false);
        }
      }
    );
  };

  return (
    <div className="space-y-4">
      <input
        type="text"
        placeholder="Handle"
        value={handle}
        onChange={(e) => setHandle(e.target.value)}
        className="w-full p-2 rounded"
      />
      
      <textarea
        placeholder="Bio"
        value={bio}
        onChange={(e) => setBio(e.target.value)}
        className="w-full p-2 rounded"
      />
      
      <button
        onClick={handleSubmit}
        disabled={loading}
        className="w-full py-2 px-4 rounded bg-blue-500 text-white"
      >
        {loading ? "Creating..." : "Create Profile"}
      </button>
    </div>
  );
}
```

---

## 🚀 Deploy Edilen Contract Bilgileri

```typescript
// app/utils/constants.ts içinde:

export const PACKAGE_ID = "0x799818ee58121f2da08df76df4d50b134449b833aaf9bfcd918448deeb06a013";
export const TREASURY_ID = "0x2254a51edd20ad15014b634a6fdc54ca20844556640e6371298a473fc42cc8f9";
export const STATS_ID = "0xfc11bf56d0d1245aebb3ac5caab7abb93ffcf769ebcf154cd097dd831d4975fc";
```

---

## 📊 Smart Contract Fonksiyonları

| Fonksiyon | Amaç | Argümanlar |
|-----------|------|------------|
| `create_profile` | Yeni profil oluştur | handle, bio, avatar_url, stats |
| `update_profile` | Profil güncelle | profile, bio, avatar_url |
| `add_link` | Link ekle | profile, title, url |
| `toggle_link` | Link aktif/pasif | profile, link_index |
| `record_click` | Click kaydet (+1 point) | profile, link_index, stats |
| `claim_rewards` | SUI claim et | profile, treasury |
| `spin_wheel` | Günlük çark çevir | profile |

---

## ✅ Checklist

- [ ] `app/utils/contract-calls.ts` oluşturuldu
- [ ] `constants.ts` güncel contract ID'leri içeriyor
- [ ] Wallet bağlantısı çalışıyor
- [ ] Profile creation test edildi
- [ ] Link management test edildi
- [ ] Rewards sistemi test edildi
- [ ] Error handling eklendi
- [ ] Loading states eklendi

---

## 🎯 Next Steps

1. **Test Et:** Sui Wallet ile profil oluştur
2. **Link Ekle:** `addLinkTx` kullanarak link ekle
3. **Click Kaydet:** `recordClickTx` ile point kazan
4. **Rewards Claim Et:** `claimRewardsTx` ile SUI kazan!

---

**🚀 Happy Building on Sui!**

