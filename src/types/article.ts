/**
 * 制作実績の記事のデータ
 *
 * 本文の文字列の中では、[表示する文字](URL) の形でリンクを書けます。
 * URLが「/」で始まるものはサイト内のリンク、それ以外は別のタブで開くリンクになります。
 */

/** 箇条書きの1項目。入れ子は1段まで */
export type ArticleListItem = string | { text: string; children: string[] };

export type ArticleBlock =
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'p'; text: string }
  | {
      type: 'list';
      items: ArticleListItem[];
      /** 灰色の囲みで目立たせる */
      boxed?: boolean;
    }
  | { type: 'meta'; rows: { label: string; value: string }[] };

export type Article = {
  /** URLの末尾（/articles/[slug]） */
  slug: string;
  /** 対応する制作実績のid（src/data/works.ts） */
  workId: string;
  title: string;
  /** 一覧やメタデータ用の短い説明 */
  description: string;
  /** 公開日（YYYY-MM-DD） */
  publishedAt: string;
  /** 更新日（YYYY-MM-DD）。公開日と同じなら省く */
  updatedAt?: string;
  blocks: ArticleBlock[];
};
