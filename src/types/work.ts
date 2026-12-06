export type WorkCategory =
  | 'all'
  | 'web'
  | 'wordpress'
  | 'app'
  | 'game'
  | 'client'
  | 'nda';

// export type WorkCategory = WorkCategory | 'all';

/**
 * 公開レベル
 * - Full: 一般公開
 * - NDA: 非公開（書面の秘密保持契約がある）
 * - Private: 非公開（クライアントのご意向。書面の契約はない）
 */
export type DisclosureLevel = 'Full' | 'NDA' | 'Private';

/** 公開レベルが非公開かどうか */
export const isPrivateWork = (level: DisclosureLevel): boolean =>
  level === 'NDA' || level === 'Private';

/** 公開範囲の表示名 */
export const DISCLOSURE_LABEL: Record<DisclosureLevel, string> = {
  Full: '一般公開',
  NDA: '非公開（秘密保持契約）',
  Private: '非公開（クライアントのご意向）',
};

/** 実績データ */
export type Work = {
  id: string;
  title: string;
  category: WorkCategory[];
  tags: string[];
  thumbnail?: string;
  images?: string[];
  summary: string; // カード用の短い説明

  client?: string; // 依頼主（名前を出してよい案件だけ）
  clientUrl?: string; // 依頼主の活動ページ

  role: string; // 担当役割
  duration: string; // 制作期間
  disclosureLevel: DisclosureLevel; // 公開レベル

  url?: string;
  articleUrl?: string;
  github?: string;
  siteId?: string; // サイト閲覧用ID
  sitePassword?: string; // サイト閲覧用パスワード

  background?: string; // 制作概要
  features?: string[]; // 実装機能
  points?: string[]; // 制作のポイント
};

export type WorkState = {
  searchQuery: string;
  selectedCategory: WorkCategory;
  selectedTags: string[];
  currentPage: number;
  itemsPerPage: number;

  setSearchQuery: (q: string) => void;
  setSelectedCategory: (cat: WorkCategory) => void;
  setSelectedTags: (tags: string[]) => void;
  setCurrentPage: (page: number) => void;

  toggleTag: (tag: string) => void;
  selectOnlyTag: (tag: string) => void;
  selectOnlyCategory: (cat: WorkCategory) => void;
  clearFilters: () => void;
};

