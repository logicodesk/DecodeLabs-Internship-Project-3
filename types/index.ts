// ─── Generation Types ─────────────────────────────────────────────────────────

export type Resolution =
  | "512x512"
  | "768x768"
  | "1024x1024"
  | "1024x1536"
  | "1536x1024";

export type AspectRatio = "1:1" | "16:9" | "9:16" | "4:5" | "3:2";

export type ImageCount = 1 | 2 | 4;

export interface GenerationParams {
  prompt: string;
  enhancedPrompt?: string;
  resolution: Resolution;
  aspectRatio: AspectRatio;
  count: ImageCount;
}

export interface GenerationResult {
  id: string;
  userId: string;
  prompt: string;
  enhancedPrompt?: string | null;
  imageUrls: string[];
  resolution: string;
  aspectRatio: string;
  count: number;
  favorite: boolean;
  model: string;
  createdAt: Date;
  updatedAt: Date;
}

// ─── API Response Types ────────────────────────────────────────────────────────

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface GenerateImageResponse {
  generation: GenerationResult;
}

export interface EnhancePromptResponse {
  enhancedPrompt: string;
}

export interface HistoryResponse {
  generations: GenerationResult[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

export interface FavoriteResponse {
  favorite: boolean;
}

// ─── UI Option Types ──────────────────────────────────────────────────────────

export interface ResolutionOption {
  value: Resolution;
  label: string;
  description: string;
}

export interface AspectRatioOption {
  value: AspectRatio;
  label: string;
  icon: string;
}

export interface CountOption {
  value: ImageCount;
  label: string;
}

// ─── User Types ───────────────────────────────────────────────────────────────

export interface UserProfile {
  id: string;
  email: string;
  firstName?: string | null;
  lastName?: string | null;
  imageUrl?: string | null;
  createdAt: Date;
}

// ─── History Filter Types ─────────────────────────────────────────────────────

export interface HistoryFilters {
  search: string;
  dateFrom?: string;
  dateTo?: string;
  favoritesOnly: boolean;
  sortBy: "createdAt" | "updatedAt";
  sortOrder: "asc" | "desc";
}

// ─── Constants ────────────────────────────────────────────────────────────────

export const RESOLUTION_OPTIONS: ResolutionOption[] = [
  { value: "512x512", label: "512 × 512", description: "Small / Fast" },
  { value: "768x768", label: "768 × 768", description: "Medium" },
  { value: "1024x1024", label: "1024 × 1024", description: "Standard HD" },
  { value: "1024x1536", label: "1024 × 1536", description: "Portrait" },
  { value: "1536x1024", label: "1536 × 1024", description: "Landscape" },
];

export const ASPECT_RATIO_OPTIONS: AspectRatioOption[] = [
  { value: "1:1", label: "Square", icon: "⬜" },
  { value: "16:9", label: "Widescreen", icon: "📺" },
  { value: "9:16", label: "Portrait", icon: "📱" },
  { value: "4:5", label: "Social", icon: "📷" },
  { value: "3:2", label: "Photo", icon: "🖼️" },
];

export const COUNT_OPTIONS: CountOption[] = [
  { value: 1, label: "1 Image" },
  { value: 2, label: "2 Images" },
  { value: 4, label: "4 Images" },
];

export const NAV_LINKS = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export const DASHBOARD_NAV = [
  { href: "/dashboard", label: "Generate", icon: "Wand2" },
  { href: "/history", label: "History", icon: "Clock" },
  { href: "/favorites", label: "Favorites", icon: "Heart" },
  { href: "/settings", label: "Settings", icon: "Settings" },
];
