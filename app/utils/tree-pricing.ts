/**
 * Tree Donation Pricing System
 * Kademeli fiyatlandırma - Daha fazla ağaç = Daha iyi fiyat
 */

export interface TreePackage {
  trees: number;
  sui: number;
  popular?: boolean;
  discount?: string;
}

/**
 * Fidan paketleri - Kademeli indirimli fiyatlandırma
 */
export const TREE_PACKAGES: TreePackage[] = [
  {
    trees: 1,
    sui: 2,
  },
  {
    trees: 3,
    sui: 5,
    discount: "17% indirim",
  },
  {
    trees: 5,
    sui: 8,
    popular: true,
    discount: "20% indirim",
  },
  {
    trees: 10,
    sui: 15,
    discount: "25% indirim",
  },
  {
    trees: 20,
    sui: 28,
    discount: "30% indirim",
  },
  {
    trees: 50,
    sui: 65,
    discount: "35% indirim",
  },
];

/**
 * Özel miktar için ağaç sayısını hesapla
 * Kademeli iskonto uygula
 */
export function calculateTrees(suiAmount: number): number {
  if (suiAmount <= 0) return 0;

  // Paketlerden birini seçtiyse direkt ağaç sayısını döndür
  const exactPackage = TREE_PACKAGES.find((pkg) => pkg.sui === suiAmount);
  if (exactPackage) {
    return exactPackage.trees;
  }

  // Özel miktar - kademeli hesaplama
  // 1-2 SUI: 1 ağaç = 2 SUI
  if (suiAmount < 5) {
    return Math.floor(suiAmount / 2);
  }

  // 5-8 SUI: 1 ağaç = 1.6 SUI (5 ağaç = 8 SUI)
  if (suiAmount < 15) {
    return Math.floor(suiAmount / 1.6);
  }

  // 15-28 SUI: 1 ağaç = 1.5 SUI (10 ağaç = 15 SUI)
  if (suiAmount < 65) {
    return Math.floor(suiAmount / 1.5);
  }

  // 65+ SUI: En iyi fiyat - 1 ağaç = 1.3 SUI
  return Math.floor(suiAmount / 1.3);
}

/**
 * Ağaç sayısı için gereken SUI miktarını hesapla
 */
export function calculateSuiNeeded(treeCount: number): number {
  if (treeCount <= 0) return 0;

  // Tam paket varsa onu kullan
  const exactPackage = TREE_PACKAGES.find((pkg) => pkg.trees === treeCount);
  if (exactPackage) {
    return exactPackage.sui;
  }

  // En yakın paketi bul ve oranını kullan
  if (treeCount >= 50) {
    return Math.ceil(treeCount * 1.3);
  } else if (treeCount >= 20) {
    return Math.ceil(treeCount * 1.4);
  } else if (treeCount >= 10) {
    return Math.ceil(treeCount * 1.5);
  } else if (treeCount >= 5) {
    return Math.ceil(treeCount * 1.6);
  } else if (treeCount >= 3) {
    return Math.ceil(treeCount * 1.67);
  } else {
    return treeCount * 2;
  }
}

/**
 * Paket için iskonto yüzdesini hesapla
 */
export function getDiscountPercentage(sui: number): number {
  const basePrice = 2; // 1 ağaç = 2 SUI (temel fiyat)
  const trees = calculateTrees(sui);
  const totalAtBasePrice = trees * basePrice;
  
  if (totalAtBasePrice === 0) return 0;
  
  const discount = ((totalAtBasePrice - sui) / totalAtBasePrice) * 100;
  return Math.round(discount);
}

/**
 * En iyi paketi öner (fiyat/performans)
 */
export function getBestValuePackage(): TreePackage {
  return TREE_PACKAGES.find((pkg) => pkg.popular) || TREE_PACKAGES[2];
}

/**
 * Bağış miktarına göre mesaj oluştur
 */
export function getDonationMessage(trees: number, sui: number): string {
  if (trees === 0) {
    return "Lütfen geçerli bir miktar girin";
  }

  if (trees === 1) {
    return `${sui} SUI ile 1 ağaç dikeceksiniz 🌱`;
  }

  const discount = getDiscountPercentage(sui);
  if (discount > 0) {
    return `${sui} SUI ile ${trees} ağaç dikeceksiniz 🌳 (${discount}% indirim!)`;
  }

  return `${sui} SUI ile ${trees} ağaç dikeceksiniz 🌳`;
}

