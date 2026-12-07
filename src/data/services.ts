import {
  ServiceWeb,
  ServiceResponsive,
  ServiceCMS,
  ServicePerformance,
} from '@/components/ui/Icons';
import { ElementType } from 'react';

export type ServiceItem = {
  id: string;
  title: string;
  description: string;
  Icon: ElementType;
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'service-01',
    title: 'デザインデータからのコーディング',
    description: `Figmaなどのデザインデータをもとに、HTML/CSS（SCSS）/JavaScript/Tailwind CSSで実装します。Webサイトと業務システムの画面は、PC・スマートフォンの両方に対応するレスポンシブ実装を基本としています。\n\nCMS向けのテンプレート開発では、4テーマ×3ページ種、計12画面を1名で実装し、画面幅は4つのサイズに対応しました。SEOとアクセシビリティは、チェックリストで確かめながら進めます。`,
    Icon: ServiceWeb,
  },
  {
    id: 'service-02',
    title: '既存サイトの改修・更新',
    description: `既存のコードを先に読み、影響の範囲を確かめてから手を入れます。\n\n宿泊施設サイトの更新・運用では約11ヶ月にわたり、10名以上の担当者から、期限つきの依頼を都度お受けしました（重なることもありました。関わったサイトは30以上）。楽天トラベルやB-Cartなど、決まった仕組みの中での実装にも対応しています。進行中の案件に途中から加わり、既存のコードと分けたディレクトリで実装したこともあります。`,
    Icon: ServiceResponsive,
  },
  {
    id: 'service-03',
    title: 'WordPressの更新・テンプレート作成',
    description: `既存のWordPressサイトの更新・改修と、テンプレートの作成に対応します。\n\n制作会社の案件では、既存のカスタム投稿タイプとカスタムフィールドを使って、下層5ページ分のテンプレートを新しく作りました。テーマを一から作った経験は、デザイナーとの共同制作（無報酬）のサイトのもので、2022年10月の公開から運用を続けています。`,
    Icon: ServiceCMS,
  },
  {
    id: 'service-04',
    title: '小規模な業務システムの開発・運用',
    description: `個人で活動する作家の方の業務を支えるシステムを、Next.jsとTypeScriptで作り、提案から運用まで1名で担当しています（2026年8月〜）。\n\nデータはGoogleスプレッドシートに置き、利用者はGoogleアカウントでのログインで管理しています。判断の理由は設計の記録（ADR）に残し、変更はすべてPR経由で反映しています。`,
    Icon: ServicePerformance,
  },
];
