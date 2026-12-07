import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MainButton } from '@/components/ui/Buttons/MainButton';
import { PageHeader } from '@/components/ui/PageHeader';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { ScrollToTopComp } from '@/lib/utility/ScrollToTopComp';
import { ARTICLES, getArticleBySlug } from '@/data/articles';
import { SITE_CONFIG } from '@/data/site';
import { ArticleBlock, ArticleListItem } from '@/types/article';
import { RichText } from './components/RichText';
import styles from './Article.module.css';

const PAGE_HEADER_IMAGE_PATH = '/assets/images/common/bg-page-header.jpg';

type PageProps = {
  params: Promise<{ slug: string }>;
};

// 記事はデータにあるものだけ。ほかのURLは404にする
export const dynamicParams = false;

export function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  return {
    title: `${article.title} | ${SITE_CONFIG.name}`,
    description: article.description,
  };
}

/** YYYY-MM-DD を「2026年12月7日」の形にする */
const formatDate = (date: string): string => {
  const [y, m, d] = date.split('-').map(Number);
  return `${y}年${m}月${d}日`;
};

const renderListItem = (item: ArticleListItem, index: number) => {
  if (typeof item === 'string') {
    return (
      <li key={index}>
        <RichText text={item} linkClassName={styles.link} />
      </li>
    );
  }
  return (
    <li key={index}>
      <RichText text={item.text} linkClassName={styles.link} />
      <ul className={styles.subList}>
        {item.children.map((child, i) => (
          <li key={i}>
            <RichText text={child} linkClassName={styles.link} />
          </li>
        ))}
      </ul>
    </li>
  );
};

const renderBlock = (block: ArticleBlock, index: number) => {
  switch (block.type) {
    case 'h2':
      return (
        <h2 key={index} className={styles.h2}>
          {block.text}
        </h2>
      );
    case 'h3':
      return (
        <h3 key={index} className={styles.h3}>
          {block.text}
        </h3>
      );
    case 'p':
      return (
        <p key={index} className={styles.text}>
          <RichText text={block.text} linkClassName={styles.link} />
        </p>
      );
    case 'list':
      return (
        <ul
          key={index}
          className={block.boxed ? styles.boxedList : styles.list}
        >
          {block.items.map(renderListItem)}
        </ul>
      );
    case 'meta':
      return (
        <dl key={index} className={styles.metaTable}>
          {block.rows.map((row) => (
            <div key={row.label} className={styles.metaRow}>
              <dt className={styles.metaLabel}>{row.label}</dt>
              <dd className={styles.metaValue}>
                <RichText text={row.value} linkClassName={styles.link} />
              </dd>
            </div>
          ))}
        </dl>
      );
  }
};

/**
 * 制作実績の記事のページ
 *
 * 本文は src/data/articles.ts のデータから組み立てる。
 * 見た目は、プライバシーポリシーのページと、制作実績の詳細の書式に合わせている。
 */
export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const breadcrumbItems = [
    { label: 'トップ', href: '/' },
    { label: '制作実績', href: '/works' },
    { label: article.title },
  ];

  return (
    <>
      <ScrollToTopComp />
      <PageHeader
        enTitle='ARTICLE'
        jpTitle={article.title}
        bgiPath={PAGE_HEADER_IMAGE_PATH}
        jpTitleClassName={styles.pageTitle}
      />
      <div className='section-padding-x w-full bg-white'>
        <div className='container-center'>
          <Breadcrumbs items={breadcrumbItems} />
        </div>
      </div>
      <div className={`${styles.pageBody} pt-10`}>
        <div className='container-center'>
          <article className={styles.article}>
            <p className={styles.date}>
              <span>公開日：</span>
              <time dateTime={article.publishedAt}>
                {formatDate(article.publishedAt)}
              </time>
              {article.updatedAt && (
                <>
                  <span className={styles.dateSeparator}>／</span>
                  <span>更新日：</span>
                  <time dateTime={article.updatedAt}>
                    {formatDate(article.updatedAt)}
                  </time>
                </>
              )}
            </p>
            <div className={styles.body}>{article.blocks.map(renderBlock)}</div>
            <div className={styles.buttonWrapper}>
              <MainButton variant='underline' href='/works'>
                制作実績に戻る
              </MainButton>
            </div>
          </article>
        </div>
      </div>
    </>
  );
}
