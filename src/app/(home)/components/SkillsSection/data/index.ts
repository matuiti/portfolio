import { SkillCardData } from '../types';

// TOPページのスキルセクション専用
// ラベルはスキルページのデータ（src/data/skills.ts）から引く

export const SKIIL_DESCRIPTION = `主な技術を、どこで、どこまで担当したかとあわせて載せています。`;

export const SKILL_CARDS_DATA: SkillCardData[] = [
  {
    title: 'マークアップ・スタイル',
    skillNames: ['HTML', 'CSS / SCSS', 'Tailwind CSS', 'アクセシビリティ'],
  },
  {
    title: 'JavaScript・フレームワーク',
    skillNames: ['JavaScript', 'TypeScript', 'React', 'Next.js'],
  },
  {
    title: 'CMS・ツール',
    skillNames: ['WordPress', 'jQuery', 'Figma', 'Git / GitHub'],
  },
];
