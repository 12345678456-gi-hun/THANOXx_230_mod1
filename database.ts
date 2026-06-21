export type UserTier = "standard" | "premium" | "admin";
export type McPlatform = "java" | "bedrock" | "both";
export type ReportStatus = "pending" | "reviewed" | "dismissed" | "actioned";

export interface Profile {
  id: string;
  username: string;
  avatar_url: string | null;
  is_animated_avatar: boolean;
  bio: string | null;
  tier: UserTier;
  is_admin: boolean;
  custom_theme_color: string | null;
  created_at: string;
}

export interface Mod {
  id: string;
  author_id: string;
  title: string;
  slug: string;
  description: string;
  platform: McPlatform;
  mc_version: string;
  category_tags: string[];
  cross_game_tags: string[];
  thumbnail_url: string | null;
  thumbnail_public_id: string | null;
  model_3d_url: string | null;
  model_3d_public_id: string | null;
  file_url: string;
  file_public_id: string;
  file_size_bytes: number;
  download_count: number;
  view_count: number;
  rating_sum: number;
  rating_count: number;
  malware_scan_status: string;
  is_early_access: boolean;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
}

export interface ModVersion {
  id: string;
  mod_id: string;
  version_label: string;
  changelog: string | null;
  file_url: string;
  file_public_id: string;
  created_at: string;
}

export interface Rating {
  id: string;
  mod_id: string;
  user_id: string;
  stars: number;
  created_at: string;
}

export interface Comment {
  id: string;
  mod_id: string;
  user_id: string;
  body: string;
  created_at: string;
}

export interface Report {
  id: string;
  mod_id: string;
  reporter_id: string;
  reason: string;
  status: ReportStatus;
  created_at: string;
}

export interface Notification {
  id: string;
  user_id: string;
  type: string;
  message: string;
  link: string | null;
  is_read: boolean;
  created_at: string;
}

/**
 * Minimal Database type for @supabase/supabase-js generics.
 * For full type safety, generate this with:
 *   supabase gen types typescript --project-id <id> > types/database.ts
 * This hand-written version covers the shape our code relies on.
 */
export interface Database {
  public: {
    Tables: {
      profiles: { Row: Profile; Insert: Partial<Profile>; Update: Partial<Profile> };
      mods: { Row: Mod; Insert: Partial<Mod>; Update: Partial<Mod> };
      mod_versions: { Row: ModVersion; Insert: Partial<ModVersion>; Update: Partial<ModVersion> };
      ratings: { Row: Rating; Insert: Partial<Rating>; Update: Partial<Rating> };
      comments: { Row: Comment; Insert: Partial<Comment>; Update: Partial<Comment> };
      reports: { Row: Report; Insert: Partial<Report>; Update: Partial<Report> };
      notifications: { Row: Notification; Insert: Partial<Notification>; Update: Partial<Notification> };
    };
  };
}
