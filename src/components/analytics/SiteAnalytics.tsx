'use client';

import { Analytics, type BeforeSendEvent } from '@vercel/analytics/next';

/**
 * Vercel Web Analytics(閲覧の集計)。
 *
 * 応募文などに載せるURLの末尾に `?a=識別子`(例: `?a=15`)を付けると、
 * その訪問のページ閲覧を `/_a/15/…` という住所として記録する。
 * Hobbyプランでは UTM などのクエリを集計に使えないため、住所に置き換えて区別する。
 * 識別子は同じタブの訪問の間(sessionStorage)だけ覚え、2ページ目以降の閲覧にも付ける。
 *
 * 自分の閲覧を数えないようにするには、一度 `?va=off` を付けて開く(このブラウザに記録しない印が残る)。
 * 元に戻すときは `?va=on` を付けて開く。
 *
 * 識別子以外のクエリと「#」以降は、送る前に取り除く。
 */

const TAG_PARAM = 'a';
const TAG_KEY = 'va-tag';
const DISABLE_KEY = 'va-disable';
const TAG_PATTERN = /^[A-Za-z0-9_-]{1,20}$/;

// ブラウザの保存領域は、使えない環境(設定で無効など)で例外を投げることがあるため、包んで使う
function readStorage(storage: () => Storage, key: string): string | null {
  try {
    return storage().getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(storage: () => Storage, key: string, value: string | null) {
  try {
    if (value === null) storage().removeItem(key);
    else storage().setItem(key, value);
  } catch {
    // 保存できなくても集計は続ける
  }
}

const local = () => window.localStorage;
const session = () => window.sessionStorage;

export function beforeSend(event: BeforeSendEvent): BeforeSendEvent | null {
  let url: URL;
  try {
    url = new URL(event.url);
  } catch {
    return event;
  }

  // 自分の閲覧を数えない設定の切り替え
  const va = url.searchParams.get('va');
  if (va === 'off') writeStorage(local, DISABLE_KEY, '1');
  if (va === 'on') writeStorage(local, DISABLE_KEY, null);
  if (readStorage(local, DISABLE_KEY)) return null;

  // 識別子:URLにあれば覚え、なければ同じ訪問の中で覚えたものを使う
  const fromUrl = url.searchParams.get(TAG_PARAM);
  if (fromUrl && TAG_PATTERN.test(fromUrl)) writeStorage(session, TAG_KEY, fromUrl);
  const stored = readStorage(session, TAG_KEY);
  const tag = stored && TAG_PATTERN.test(stored) ? stored : null;

  const path = tag ? `/_a/${tag}${url.pathname === '/' ? '/' : url.pathname}` : url.pathname;
  return { ...event, url: `${url.origin}${path}` };
}

export function SiteAnalytics() {
  return <Analytics beforeSend={beforeSend} />;
}
