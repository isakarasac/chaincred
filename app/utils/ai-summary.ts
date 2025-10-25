/**
 * AI Summary Generator
 * Generates a smart bio from user links
 */

interface Link {
  title: string;
  url: string;
  clicks: number;
  active: boolean;
}

/**
 * Generate a smart bio/summary from user's links
 * In production, this would call an AI API (OpenAI, etc.)
 * For now, uses simple heuristics
 */
export function generateAISummary(links: Link[], handle: string): string {
  if (!links || links.length === 0) {
    return `${handle} is building their Web3 presence on ChainCred.`;
  }

  // Extract keywords from link titles
  const keywords = links
    .map((link) => link.title.toLowerCase())
    .join(" ");

  // Detect common patterns
  const patterns = {
    developer: /github|code|dev|repo|project|api/i,
    creator: /youtube|instagram|tiktok|content|video/i,
    business: /company|business|shop|store|product/i,
    crypto: /crypto|blockchain|nft|defi|web3/i,
    social: /twitter|linkedin|facebook|discord|telegram/i,
    portfolio: /portfolio|work|resume|cv|about/i,
  };

  const detectedTypes: string[] = [];
  Object.entries(patterns).forEach(([type, pattern]) => {
    if (pattern.test(keywords)) {
      detectedTypes.push(type);
    }
  });

  // Generate summary based on detected types
  if (detectedTypes.length === 0) {
    return `${handle} is an active member of the Web3 community, sharing ${links.length} important links on ChainCred.`;
  }

  const typeDescriptions: { [key: string]: string } = {
    developer:
      "a blockchain developer building on Sui",
    creator: "a content creator in the Web3 space",
    business: "a Web3 entrepreneur and business owner",
    crypto: "a crypto enthusiast and blockchain advocate",
    social: "an active community builder",
    portfolio: "a professional showcasing their work",
  };

  const primaryType = detectedTypes[0];
  const description = typeDescriptions[primaryType] || "an active Web3 user";

  // Add activity level
  const totalClicks = links.reduce((sum, link) => sum + link.clicks, 0);
  let activityLevel = "emerging";
  if (totalClicks > 100) activityLevel = "established";
  if (totalClicks > 500) activityLevel = "influential";

  return `${handle} is ${description} with ${links.length} curated links. An ${activityLevel} presence in the Sui ecosystem.`;
}

/**
 * Generate link recommendations based on profile
 */
export function generateLinkRecommendations(
  links: Link[]
): string[] {
  const existingTypes = new Set(
    links.map((link) => detectLinkType(link.url))
  );

  const recommendations: string[] = [];

  if (!existingTypes.has("github")) {
    recommendations.push("Add your GitHub profile to showcase your code");
  }
  if (!existingTypes.has("twitter")) {
    recommendations.push("Connect your Twitter for community engagement");
  }
  if (!existingTypes.has("website")) {
    recommendations.push("Link your personal website or blog");
  }
  if (links.length < 3) {
    recommendations.push("Add more links to build a complete profile");
  }

  return recommendations;
}

/**
 * Detect link type from URL
 */
function detectLinkType(url: string): string {
  const urlLower = url.toLowerCase();

  if (urlLower.includes("github.com")) return "github";
  if (urlLower.includes("twitter.com") || urlLower.includes("x.com"))
    return "twitter";
  if (
    urlLower.includes("linkedin.com") ||
    urlLower.includes("linkedin.in")
  )
    return "linkedin";
  if (urlLower.includes("youtube.com") || urlLower.includes("youtu.be"))
    return "youtube";
  if (urlLower.includes("instagram.com")) return "instagram";
  if (urlLower.includes("discord.gg") || urlLower.includes("discord.com"))
    return "discord";
  if (urlLower.includes("t.me") || urlLower.includes("telegram"))
    return "telegram";

  return "website";
}

/**
 * Calculate profile completeness score
 */
export function calculateCompletenessScore(
  hasAvatar: boolean,
  hasBio: boolean,
  linkCount: number,
  totalClicks: number
): {
  score: number;
  suggestions: string[];
} {
  let score = 0;
  const suggestions: string[] = [];

  // Avatar (20 points)
  if (hasAvatar) {
    score += 20;
  } else {
    suggestions.push("Upload a profile picture");
  }

  // Bio (20 points)
  if (hasBio && hasBio.length > 20) {
    score += 20;
  } else {
    suggestions.push("Write a detailed bio");
  }

  // Links (30 points)
  if (linkCount >= 5) {
    score += 30;
  } else if (linkCount >= 3) {
    score += 20;
    suggestions.push("Add more links (aim for 5+)");
  } else {
    score += linkCount * 5;
    suggestions.push("Add at least 3 links");
  }

  // Activity (30 points)
  if (totalClicks >= 100) {
    score += 30;
  } else if (totalClicks >= 50) {
    score += 20;
    suggestions.push("Keep growing your engagement");
  } else if (totalClicks >= 10) {
    score += 10;
    suggestions.push("Share your profile to get more clicks");
  } else {
    suggestions.push("Share your profile with the community");
  }

  return { score, suggestions };
}

/**
 * Generate profile insights
 */
export function generateProfileInsights(
  links: Link[],
  suiPoints: number,
  trustScore: number,
  totalClicks: number
): string[] {
  const insights: string[] = [];

  // Most popular link
  if (links.length > 0) {
    const mostClicked = links.reduce((max, link) =>
      link.clicks > max.clicks ? link : max
    );
    if (mostClicked.clicks > 0) {
      insights.push(
        `🔥 "${mostClicked.title}" is your most popular link with ${mostClicked.clicks} clicks`
      );
    }
  }

  // Points milestone
  if (suiPoints >= 1000) {
    insights.push("🎉 You've earned 1000+ Sui Points! You're a power user!");
  } else if (suiPoints >= 100) {
    insights.push(`⚡ ${1000 - suiPoints} points until your next milestone!`);
  }

  // Trust score
  if (trustScore >= 200) {
    insights.push("🛡️ Your trust score is excellent! Keep it up!");
  } else if (trustScore >= 150) {
    insights.push("📈 Your trust score is growing. Stay active!");
  }

  // Engagement rate
  if (links.length > 0) {
    const avgClicksPerLink = totalClicks / links.length;
    if (avgClicksPerLink > 50) {
      insights.push("💎 Your links have excellent engagement!");
    } else if (avgClicksPerLink < 5) {
      insights.push("📢 Share your profile more to increase engagement");
    }
  }

  return insights;
}

