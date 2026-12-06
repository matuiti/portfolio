export type SkillLinkType = 'project' | 'github';

/**
 * どこで、どこまで担当したかを示すラベル。
 * 経歴の記録（スキル表）の「場所」と「深さ」をそのまま言葉にしたもの。
 */
export type LabelType =
  | '案件で設計から担当'
  | '案件で一部を担当'
  | '共同制作で設計から担当'
  | '共同制作で一部を担当'
  | '個人開発で使用'
  | '学習・検証';
export type LabelDescription = Record<LabelType, string>;

export type SkillLink = {
  url: string;
  type: SkillLinkType;
  name?: string;
};

export type SkillItem = {
  name: string;
  /** 強い順に最大2つ。名前だけを載せる道具は空の配列 */
  labels: LabelType[];
  /** 根拠の案件（外向けの呼び名） */
  evidence?: string;
  description: string;
  links?: SkillLink[];
};

export type SkillGroup = {
  title: string;
  items: SkillItem[];
};
