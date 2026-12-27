export type AssetCategory =
  | 'social'
  | 'finance'
  | 'gaming'
  | 'subscription'
  | 'crypto'
  | 'email'
  | 'other';

export interface Asset {
  id: string;
  name: string;
  category: AssetCategory;
  platform: string;
  account: string;
  password: string;
  url: string;
  notes: string;
  importance: number; // 1 - 5
  createdAt: string;
}

export type WillStatus = 'draft' | 'active' | 'triggered';

export interface Will {
  id: string;
  title: string;
  message: string;
  inactiveDays: number;
  status: WillStatus;
  lastActivityAt: string;
  createdAt: string;
  assetIds: string[];
  contactIds: string[];
}

export interface Contact {
  id: string;
  name: string;
  relationship: string;
  email: string;
  phone: string;
  message: string;
  isPrimary: boolean;
  createdAt: string;
}

export interface Profile {
  name: string;
  city: string;
  tagline: string;
  lastCheckInAt: string;
  guardianMode: boolean;
}

export interface ActivityItem {
  id: string;
  at: string;
  text: string;
  kind: 'asset' | 'will' | 'contact' | 'system';
}

export interface AppState {
  profile: Profile;
  assets: Asset[];
  wills: Will[];
  contacts: Contact[];
  activity: ActivityItem[];
  apiBase: string;
}

export const CATEGORY_META: Record<AssetCategory, { label: string; hint: string }> = {
  social: { label: 'Social', hint: 'Accounts, identity, posts' },
  finance: { label: 'Finance', hint: 'Payments, cards, savings' },
  gaming: { label: 'Gaming', hint: 'Accounts and in-game items' },
  subscription: { label: 'Subscriptions', hint: 'Memberships and renewals' },
  crypto: { label: 'Crypto', hint: 'Wallets, keys, on-chain' },
  email: { label: 'Email', hint: 'Primary inbox and recovery' },
  other: { label: 'Other', hint: 'Cloud drives, documents' },
};

export const WILL_STATUS_META: Record<WillStatus, { label: string; tone: string }> = {
  draft: { label: 'Draft', tone: 'var(--color-muted)' },
  active: { label: 'In custody', tone: 'var(--color-sage)' },
  triggered: { label: 'Triggered', tone: 'var(--color-coral)' },
};
