const PAGE_HEADER_IMAGE_PATH = '/assets/images/common/bg-page-header.jpg';

export const PAGE_HEADER_DATA = {
  jpTitle: 'スキル',
  enTitle: 'SKILLS',
  bgiPath: PAGE_HEADER_IMAGE_PATH,
} as const;

export const breadcrumbItems = [{ label: 'トップ', href: '/' }, { label: 'スキル' }];

export const description = `
技術ごとに、案件・共同制作・個人開発のどこで、どこまで担当したかを示しています。「設計から担当」は、その技術の使い方を自分で決めたもの、「一部を担当」は、既存の決まりや進め方に沿って使ったものです。「共同制作」は、デザイナーとの無報酬の共同制作を指します。
`.trim();