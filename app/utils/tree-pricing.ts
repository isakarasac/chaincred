/**
 * Tree Donation Pricing System
 * Tiered pricing - More trees = Better prices
 */

export interface TreePackage {
  trees: number;
  sui: number;
  popular?: boolean;
  discount?: string;
}

/**
 * Tree packages - Tiered discounted pricing
 */
export const TREE_PACKAGES: TreePackage[] = [
  {
    trees: 1,
    sui: 2,
  },
  {
    trees: 3,
    sui: 5,
    discount: "17% discount",
  },
  {
    trees: 5,
    sui: 8,
    popular: true,
    discount: "20% discount",
  },
  {
    trees: 10,
    sui: 15,
    discount: "25% discount",
  },
  {
    trees: 20,
    sui: 28,
    discount: "30% discount",
  },
  {
    trees: 50,
    sui: 65,
    discount: "35% discount",
  },
];

/**
 * Calculate number of trees for custom amount
 * Apply tiered discount
 */
export function calculateTrees(suiAmount: number): number {
  if (suiAmount <= 0) return 0;

  // If exact package selected, return tree count directly
  const exactPackage = TREE_PACKAGES.find((pkg) => pkg.sui === suiAmount);
  if (exactPackage) {
    return exactPackage.trees;
  }

  // Custom amount - tiered calculation
  // 1-2 SUI: 1 tree = 2 SUI
  if (suiAmount < 5) {
    return Math.floor(suiAmount / 2);
  }

  // 5-8 SUI: 1 tree = 1.6 SUI (5 trees = 8 SUI)
  if (suiAmount < 15) {
    return Math.floor(suiAmount / 1.6);
  }

  // 15-28 SUI: 1 tree = 1.5 SUI (10 trees = 15 SUI)
  if (suiAmount < 65) {
    return Math.floor(suiAmount / 1.5);
  }

  // 65+ SUI: Best price - 1 tree = 1.3 SUI
  return Math.floor(suiAmount / 1.3);
}

/**
 * Calculate SUI amount needed for tree count
 */
export function calculateSuiNeeded(treeCount: number): number {
  if (treeCount <= 0) return 0;

  // If exact package exists, use it
  const exactPackage = TREE_PACKAGES.find((pkg) => pkg.trees === treeCount);
  if (exactPackage) {
    return exactPackage.sui;
  }

  // Find closest package and use its ratio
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
 * Calculate discount percentage for package
 */
export function getDiscountPercentage(sui: number): number {
  const basePrice = 2; // 1 tree = 2 SUI (base price)
  const trees = calculateTrees(sui);
  const totalAtBasePrice = trees * basePrice;
  
  if (totalAtBasePrice === 0) return 0;
  
  const discount = ((totalAtBasePrice - sui) / totalAtBasePrice) * 100;
  return Math.round(discount);
}

/**
 * Suggest best package (price/performance)
 */
export function getBestValuePackage(): TreePackage {
  return TREE_PACKAGES.find((pkg) => pkg.popular) || TREE_PACKAGES[2];
}

/**
 * Create message based on donation amount
 */
export function getDonationMessage(trees: number, sui: number): string {
  if (trees === 0) {
    return "Please enter a valid amount";
  }

  if (trees === 1) {
    return `You will plant 1 tree with ${sui} SUI 🌱`;
  }

  const discount = getDiscountPercentage(sui);
  if (discount > 0) {
    return `You will plant ${trees} trees with ${sui} SUI 🌳 (${discount}% discount!)`;
  }

  return `You will plant ${trees} trees with ${sui} SUI 🌳`;
}

