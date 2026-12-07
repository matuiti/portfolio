import Link from 'next/link';
import { Fragment } from 'react';

// [表示する文字](URL) の形を探す
const LINK_PATTERN = /\[([^\]]+)\]\(([^)\s]+)\)/g;

type RichTextProps = {
  text: string;
  linkClassName?: string;
};

/**
 * 本文の文字列を表示する。[表示する文字](URL) の部分だけをリンクにする。
 * HTMLとしては解釈しないので、本文にタグを書いても文字のまま表示される。
 */
export const RichText = ({ text, linkClassName }: RichTextProps) => {
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;

  for (const match of text.matchAll(LINK_PATTERN)) {
    const [whole, label, href] = match;
    const start = match.index ?? 0;
    if (start > lastIndex) {
      nodes.push(text.slice(lastIndex, start));
    }

    const isInternal = href.startsWith('/');
    nodes.push(
      isInternal ? (
        <Link key={start} href={href} className={linkClassName}>
          {label}
        </Link>
      ) : (
        <a
          key={start}
          href={href}
          target='_blank'
          rel='noopener noreferrer'
          className={linkClassName}
        >
          {label}
        </a>
      ),
    );
    lastIndex = start + whole.length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return (
    <>
      {nodes.map((node, i) => (
        <Fragment key={i}>{node}</Fragment>
      ))}
    </>
  );
};
