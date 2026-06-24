export const categoryIcons: Record<string, string> = {
  "software-development": "code-slash",
  "artificial-intelligence": "hardware-chip",
  "devops": "settings",
  "qa": "bug",
  "data": "bar-chart",
  "engineering": "construct",
  "information-technology": "desktop",
  "project-management": "clipboard",
  "business-development": "pie-chart",
  "account-management": "briefcase",
  "knowledge-management": "library",
  "operations": "git-network",
  "strategy": "extension-puzzle",
  "research": "search",
  "sales": "cash",
  "product": "rocket",
  "business": "business",
  "finance": "card",
  "legal": "shield-checkmark",
  "finance-legal": "balance-scale", 
  "compliance": "document-text",
  "human-resources": "people",
  "supply-chain": "boat",
  "medical": "medical",
  "teaching": "school",
  "writing": "pencil",
  "design": "color-palette",
  "marketing": "trending-up",
  "customer-service": "headset",
  "communication": "chatbubbles",
  "travel-and-hospitality": "airplane",
  "all-others": "globe"
};

export const categoryColors: Record<
  string,
  { bg: string; text: string; primary: string }
> = {
  "software-development": { bg: "#E0F2FE", text: "#0369A1", primary: "#0EA5E9" },
  "artificial-intelligence": { bg: "#F3E8FF", text: "#6B21A8", primary: "#A855F7" },
  devops: { bg: "#ECEFF1", text: "#37474F", primary: "#607D8B" },
  qa: { bg: "#FEF2F2", text: "#991B1B", primary: "#EF4444" },
  data: { bg: "#E0F7FA", text: "#006064", primary: "#00BCD4" },
  engineering: { bg: "#FFF3E0", text: "#E65100", primary: "#FF9800" },
  "information-technology": { bg: "#E8EAF6", text: "#1A237E", primary: "#3F51B5" },
  "project-management": { bg: "#E0F2F1", text: "#004D40", primary: "#009688" },
  "business-development": { bg: "#FDF2F8", text: "#9D174D", primary: "#EC4899" },
  sales: { bg: "#E8F5E9", text: "#1B5E20", primary: "#4CAF50" },
  product: { bg: "#FFF3E0", text: "#E65100", primary: "#FF9800" },
  design: { bg: "#FCE4EC", text: "#880E4F", primary: "#E91E63" },
  marketing: { bg: "#F3E8FF", text: "#6B21A8", primary: "#9C27B0" },
  "all-others": { bg: "#F5F5F5", text: "#616161", primary: "#9E9E9E" },
};

export const jobTypeColors: Record<string, {
  primary: string;
  bg: string;
  text: string;
}> = {
  all: {
    primary: "#6366F1",
    bg: "#EEF2FF",
    text: "#4338CA",
  },
  full_time: {
    primary: "#10B981",
    bg: "#ECFDF5",
    text: "#047857",
  },
  part_time: {
    primary: "#F59E0B",
    bg: "#FFFBEB",
    text: "#B45309",
  },
  contract: {
    primary: "#3B82F6",
    bg: "#EFF6FF",
    text: "#1D4ED8",
  },
  internship: {
    primary: "#8B5CF6",
    bg: "#F5F3FF",
    text: "#6D28D9",
  },
  freelance: {
    primary: "#EC4899",
    bg: "#FDF2F8",
    text: "#BE185D",
  }
};

export const jobTypes = {
  all: 'All',
  full_time: "Full-time",
  contract: "Contract",
  part_time: "Part-time",
  internship: "Internship"
};