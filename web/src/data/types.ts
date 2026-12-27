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
  social: { label: '社交', hint: '账号、身份、创作内容' },
  finance: { label: '金融', hint: '支付、银行卡、理财' },
  gaming: { label: '游戏', hint: '游戏账号与虚拟道具' },
  subscription: { label: '订阅', hint: '会员与自动续费' },
  crypto: { label: '数字资产', hint: '钱包、私钥、链上资产' },
  email: { label: '邮箱', hint: '主邮箱与验证入口' },
  other: { label: '其他', hint: '云盘、工作文档等' },
};

export const WILL_STATUS_META: Record<WillStatus, { label: string; tone: string }> = {
  draft: { label: '草案', tone: 'var(--color-muted)' },
  active: { label: '托管中', tone: 'var(--color-sage)' },
  triggered: { label: '已触发', tone: 'var(--color-coral)' },
};
