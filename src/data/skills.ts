import { LabelDescription, SkillGroup } from '@/types/skill';

/**
 * ラベルの意味（ツールチップで表示）
 */
export const LABEL_DESCRIPTION: LabelDescription = {
  案件で設計から担当: '業務委託の案件で、その技術の使い方を自分で決めた',
  案件で一部を担当: '業務委託の案件で、既存の決まりや進め方に沿って使った',
  共同制作で設計から担当:
    'デザイナーとの無報酬の共同制作で、その技術の使い方を自分で決めた',
  共同制作で一部を担当:
    'デザイナーとの無報酬の共同制作で、既存の決まりや進め方に沿って使った',
  個人開発で使用: '個人の制作で使った',
  '学習・検証': '講座・書籍・動画などで学んだ、または試した（案件の実績とは別）',
};

/**
 * SKILLSページ用データ定義
 * 内容は経歴の記録（マスターデータ）のスキル表にもとづく。
 */
export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: '言語',
    items: [
      {
        name: 'HTML',
        labels: ['案件で設計から担当'],
        evidence: '業務システム、CMSテンプレート',
        description:
          '業務システムでは画面のマークアップを、CMSテンプレートでは6ファイルのマークアップを担当しました。SEOとアクセシビリティの要件を、構造と属性に反映しています。',
        links: [{ type: 'project', url: '/works?tags=HTML', name: 'HTML' }],
      },
      {
        name: 'CSS / SCSS',
        labels: ['案件で設計から担当'],
        evidence: '業務システム、CMSテンプレート',
        description:
          'CMSテンプレートでは、テーマ専用のクラスとCSS変数で、4テーマの違いを切り替える構成にしました。業務システムでは、2つのアプリに共通するスタイルの設定を整えました。PC・スマートフォンの両方に対応するレスポンシブ実装を基本としています。',
        links: [{ type: 'project', url: '/works?tags=Sass', name: 'CSS / SCSS' }],
      },
      {
        name: 'JavaScript',
        labels: ['案件で設計から担当'],
        evidence: 'ECサイト、CMSテンプレート',
        description:
          'ECサイトの改修では、サムネイルのクリックで商品の詳細とURLを切り替える機能などを、作り方から決めて実装しました。CMSテンプレートでは、モーダルやアコーディオンなどの動きを実装しています。',
        links: [
          { type: 'project', url: '/works?tags=JavaScript', name: 'JavaScript' },
        ],
      },
      {
        name: 'TypeScript',
        labels: ['案件で設計から担当'],
        evidence: '業務システム',
        description:
          '業務システムをTypeScriptで作っています（約17,600行、概算）。そのうちダッシュボードでは、APIのレスポンスの形を共通の型で共有しています。',
        links: [
          { type: 'project', url: '/works?tags=TypeScript', name: 'TypeScript' },
          {
            type: 'github',
            url: 'https://github.com/matuiti/handmade-dashboard-showcase',
            name: 'ダッシュボードのデモ版',
          },
          {
            type: 'github',
            url: 'https://github.com/matuiti/handmade-inventory-showcase',
            name: '在庫チェックのデモ版',
          },
        ],
      },
      {
        name: 'Canvas API',
        labels: ['個人開発で使用'],
        evidence: 'SARUGAME',
        description:
          'SARUGAMEで、ゲームループ、当たり判定、スコアの描画などを、フレームワークを使わずに実装しました。',
        links: [
          { type: 'project', url: '/works?tags=CanvasAPI', name: 'Canvas API' },
        ],
      },
    ],
  },
  {
    title: 'フレームワーク・ライブラリ',
    items: [
      {
        name: 'React',
        labels: ['案件で設計から担当'],
        evidence: '業務システム',
        description:
          '業務システムの画面とグラフの表示を、Reactで実装しています。個人開発の拡張機能と、共同制作のポートフォリオサイトでも使っています。',
        links: [{ type: 'project', url: '/works?tags=React', name: 'React' }],
      },
      {
        name: 'Next.js',
        labels: ['案件で設計から担当'],
        evidence: '業務システム',
        description:
          '業務システムでは、App Routerで2つのアプリを作り、Route HandlersでAPIを32本用意しました（2026年11月時点）。サーバー側での入力の検証も担当しています。',
        links: [
          { type: 'project', url: '/works?tags=Next.js', name: 'Next.js' },
          {
            type: 'github',
            url: 'https://github.com/matuiti/handmade-dashboard-showcase',
            name: 'ダッシュボードのデモ版',
          },
          {
            type: 'github',
            url: 'https://github.com/matuiti/handmade-inventory-showcase',
            name: '在庫チェックのデモ版',
          },
        ],
      },
      {
        name: 'Tailwind CSS',
        labels: ['案件で設計から担当'],
        evidence: '業務システム、CMSテンプレート',
        description:
          '業務システムでは画面の規約をそろえ、その理由を設計の記録に残しました。CMSテンプレートでは、ユーティリティとカスタムクラスの使い分けを企業と相談して決めました。',
        links: [
          {
            type: 'project',
            url: '/works?tags=TailwindCSS',
            name: 'Tailwind CSS',
          },
        ],
      },
      {
        name: 'shadcn/ui',
        labels: ['案件で設計から担当'],
        evidence: '業務システム',
        description:
          '業務システムの画面の部品に使い、Tailwind CSSとあわせて画面の規約をそろえました。',
      },
      {
        name: 'Swiper',
        labels: ['案件で設計から担当'],
        evidence: 'CMSテンプレート',
        description:
          'CMSテンプレートで、スライダーを6パターン実装し、仕様をドキュメントにまとめました。',
        links: [{ type: 'project', url: '/works?tags=Swiper', name: 'Swiper' }],
      },
      {
        name: 'jQuery',
        labels: ['案件で一部を担当'],
        evidence: '宿泊施設サイト、採用サイト',
        description:
          '宿泊施設サイトでは、既存のコードの編集や、モーダル・ポップアップの設置を行いました。採用サイトでは、アコーディオンを実装しています。',
        links: [{ type: 'project', url: '/works?tags=jQuery', name: 'jQuery' }],
      },
      {
        name: 'GSAP',
        labels: ['共同制作で設計から担当'],
        evidence: 'ポートフォリオサイト',
        description:
          'ポートフォリオサイトで、動きの表現に使っています。ベーカリーでは、見出しの文字のアニメーションに使いました。',
        links: [{ type: 'project', url: '/works?tags=GSAP', name: 'GSAP' }],
      },
      {
        name: 'Zustand / react-hook-form / Zod',
        labels: ['共同制作で設計から担当'],
        evidence: 'ポートフォリオサイト',
        description:
          'ポートフォリオサイトで、絞り込みの状態の管理（Zustand）と、お問い合わせフォームの入力と検証（react-hook-form、Zod）に使っています。',
        links: [{ type: 'project', url: '/works?tags=Zustand', name: 'Zustand' }],
      },
    ],
  },
  {
    title: 'WordPress',
    items: [
      {
        name: 'WordPress',
        labels: ['案件で一部を担当', '共同制作で設計から担当'],
        evidence: '宿泊施設サイト、採用サイト / WPテーマ',
        description:
          '制作会社の案件では、既存のカスタム投稿タイプとカスタムフィールドを使った表示や、管理画面からの更新を担当しました。共同制作では、カスタム投稿タイプやテンプレートの構成を一から決めてテーマを作り、2022年10月の公開から運用しています。',
        links: [
          { type: 'project', url: '/works?tags=WordPress', name: 'WordPress' },
        ],
      },
      {
        name: 'PHP',
        labels: ['案件で一部を担当', '共同制作で設計から担当'],
        evidence: '採用サイト / WPテーマ',
        description:
          '採用サイトで、下層5ページ分のWordPressのテンプレートを新しく作りました。共同制作のテーマでは、テーマのPHPを一から書いています。',
        links: [{ type: 'project', url: '/works?tags=PHP', name: 'PHP' }],
      },
    ],
  },
  {
    title: 'テスト・品質',
    items: [
      {
        name: 'Vitest',
        labels: ['案件で設計から担当'],
        evidence: '業務システム',
        description:
          '業務システムで、業務のルール（純粋関数）の単体テストを書いています（17ファイル、2026年11月時点）。画面の自動テストはありません。',
      },
      {
        name: 'Playwright',
        labels: ['案件で設計から担当'],
        evidence: '業務システム',
        description:
          '業務システムで、ブラウザでの動作の確認に使っています。自動テストとしては使っていません。',
      },
      {
        name: 'ESLint',
        labels: ['案件で設計から担当'],
        evidence: '業務システム',
        description:
          '業務システムで、自分で調整した設定を使って、コードを静的にチェックしています。',
      },
      {
        name: 'Prettier',
        labels: ['案件で一部を担当'],
        evidence: 'CMSテンプレート',
        description:
          'CMSテンプレートでは、エンジニアと相談して決めた整形の設定を使いました。日常の開発でも、保存のたびに自動で整形されるよう、VS Codeで自分で設定して使っています。',
      },
      {
        name: 'SEO',
        labels: ['案件で設計から担当'],
        evidence: 'CMSテンプレート',
        description:
          'CMSテンプレートでは、SEOのチェックリスト（12の観点）で確かめながら実装しました。共同制作のテーマでは、パンくずの構造化データ（JSON-LD）を、プラグインを使わずに出力しています。',
        links: [{ type: 'project', url: '/works?tags=SEO', name: 'SEO' }],
      },
      {
        name: 'アクセシビリティ',
        labels: ['案件で設計から担当'],
        evidence: 'CMSテンプレート',
        description:
          'CMSテンプレートでは、アクセシビリティのチェックリストで確かめながら実装しました。対応の範囲は、見積もりの前に企業と確認しています。ベーカリーの改修では、見出しの構造、alt、フォーカスの表示などを見直しました。',
        links: [
          {
            type: 'project',
            url: '/works?tags=アクセシビリティ',
            name: 'アクセシビリティ',
          },
        ],
      },
    ],
  },
  {
    title: '外部サービスとの連携',
    items: [
      {
        name: 'Auth.js',
        labels: ['案件で設計から担当'],
        evidence: '業務システム',
        description:
          '業務システムで、Googleログイン、許可した利用者の管理、管理者とメンバーの権限の分け方を実装しました。',
      },
      {
        name: 'Google Sheets API / Google Drive API',
        labels: ['案件で設計から担当'],
        evidence: '業務システム',
        description:
          '業務システムで、データベースの代わりにGoogleスプレッドシートを、写真の保存にGoogleドライブを使っています。権限の範囲は、必要な分に絞りました。',
      },
      {
        name: 'Google Apps Script',
        labels: ['案件で設計から担当'],
        evidence: '業務システム',
        description:
          '業務システムのデータを、週1回自動でバックアップする仕組みに使っています（8回分を保持）。',
      },
      {
        name: 'Resend / React Email / Cloudflare Turnstile',
        labels: ['共同制作で設計から担当'],
        evidence: 'ポートフォリオサイト',
        description:
          'ポートフォリオサイトのお問い合わせで、メールの送信（Resend、React Email）と、Botの対策（Cloudflare Turnstile）に使っています。',
        links: [{ type: 'project', url: '/works?tags=Resend', name: 'Resend' }],
      },
    ],
  },
  {
    title: '開発環境・公開',
    items: [
      {
        name: 'Git / GitHub',
        labels: ['案件で設計から担当'],
        evidence: '業務システム',
        description:
          '業務システムでは、すべての変更をブランチとPRで反映しています（マージ済みのPRは163件、2026年11月時点）。運用のルールも自分で決めました。',
        links: [
          { type: 'project', url: '/works?tags=Git/GitHub', name: 'Git/GitHub' },
        ],
      },
      {
        name: 'Vercel / Netlify',
        labels: ['案件で設計から担当'],
        evidence: '業務システム',
        description:
          '業務システムでは、ホスティングの置き場所を自分で選び、VercelからNetlifyへの移行も担当しました。移行は、旧環境と並行して動かし、すぐに戻れる形で行いました。',
        links: [{ type: 'project', url: '/works?tags=vercel', name: 'Vercel' }],
      },
      {
        name: 'Vite',
        labels: ['案件で設計から担当'],
        evidence: 'CMSテンプレート',
        description:
          'CMSテンプレートで、開発環境とビルドの設定を作りました。個人開発の拡張機能でも使っています。',
        links: [{ type: 'project', url: '/works?tags=Vite', name: 'Vite' }],
      },
      {
        name: 'Gulp',
        labels: ['共同制作で設計から担当'],
        evidence: 'WPテーマ',
        description:
          '共同制作のテーマで、画像の圧縮と、保存したときの自動リロードに使っています。',
      },
      {
        name: '.htaccess',
        labels: ['案件で一部を担当'],
        evidence: '宿泊施設サイト',
        description: '宿泊施設サイトで、リダイレクトを設定しました。',
      },
    ],
  },
  {
    title: 'デザイン・連絡のツール',
    items: [
      {
        name: 'Figma',
        labels: ['案件で一部を担当', '個人開発で使用'],
        evidence: 'CMSテンプレート / ベーカリー',
        description:
          'CMSテンプレートでは、企業がFigmaで用意したデザインを読み取って実装し、フィードバックもFigma上で受けました。ベーカリーでは、ワイヤーフレームとデザインカンプを自分で作りました。',
        links: [{ type: 'project', url: '/works?tags=figma', name: 'Figma' }],
      },
      {
        name: '生成AI',
        labels: ['案件で設計から担当'],
        evidence: '業務システム',
        description:
          '業務システムでは、主にClaude Codeで実装を進め、設計を練る段階ではClaude、調べものにはGeminiと使い分けています。設計の判断と品質の確認は自分で行っています。',
      },
      {
        name: 'VS Code',
        labels: [],
        description:
          '保存時の自動整形、Emmet、Tailwind CSSのクラスの補完などを、自分で設定して使っています。',
      },
      {
        name: 'Slack / Chatwork',
        labels: [],
        description:
          'CMSテンプレートの案件ではSlack、宿泊施設サイトと採用サイトの案件ではChatworkで連絡を取りました。',
      },
    ],
  },
  {
    title: '学習・検証',
    items: [
      {
        name: 'Webpack',
        labels: ['学習・検証'],
        evidence: 'Udemyの講座',
        description:
          'Udemyの講座で学び、環境を自分で作って、設定を変えながら試しました。',
      },
      {
        name: 'Node.js',
        labels: ['学習・検証'],
        evidence: 'Udemyの講座',
        description:
          'Udemyの講座で、Node.jsを使ったWebシステムの基礎を学びました。分からない箇所は、あとから見直しています。',
      },
      {
        name: 'Webの仕組み',
        labels: ['学習・検証'],
        evidence: '講座・書籍・動画',
        description:
          '講座・書籍・動画で、HTTPの通信、Webサーバーの仕組み、3層アーキテクチャ、データベースの基礎、ブラウザとJavaScriptの内部の仕組み、Reactの内部の仕組み（Fiber・仮想DOM）などを学んでいます。技術の使い方だけでなく、その技術が生まれた背景や、Webの歴史にも関心があり、時々調べて学んでいます。',
      },
    ],
  },
];

/** 名前からスキルを探す（トップのスキルセクション用） */
export const findSkillByName = (name: string) =>
  SKILL_GROUPS.flatMap((group) => group.items).find(
    (item) => item.name === name,
  );
