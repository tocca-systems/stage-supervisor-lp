'use client'

import { useEffect } from 'react'

import {
  applyInboundSource,
  parseInboundSource,
  readInboundSource,
  type InboundSource,
} from '@/lib/appLinks'

/** 流入元をブラウザのタブを閉じるまで保持する sessionStorage のキー */
const STORAGE_KEY = 'gt_lp_inbound'

function loadStored(): InboundSource | null {
  try {
    return parseInboundSource(window.sessionStorage.getItem(STORAGE_KEY))
  } catch {
    return null
  }
}

/**
 * LP に来たときの流入元（UTM・Google 広告のクリック ID）を sessionStorage に保持し、
 * アプリへのリンクを開くときに utm_source 等をその流入元に付け替える。
 *
 * - 着地 URL に流入元があれば保存する（同じタブで別の流入元から来直したら上書き）
 * - LP 内のページ遷移（クエリが消える）後も、同じタブなら引き継ぐ
 * - 流入元が無い直接訪問ではリンクに手を加えない（utm_source=lp のまま）
 * - 付け替えはクリック直前に行う（モバイルメニューのように後から描画されるリンクも対象にするため）
 */
export function InboundSourceKeeper() {
  useEffect(() => {
    const landed = readInboundSource(window.location.search)
    if (landed) {
      try {
        window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(landed))
      } catch {
        // sessionStorage が使えない環境では、このページのリンクにだけ反映する
      }
    }
    const source = landed ?? loadStored()
    if (!source) return

    const rewrite = (event: Event) => {
      const target = event.target
      if (!(target instanceof Element)) return
      const anchor = target.closest('a[href]')
      if (!(anchor instanceof HTMLAnchorElement)) return
      const next = applyInboundSource(anchor.href, source)
      if (next !== anchor.href) anchor.href = next
    }

    // capture で Next.js の Link より先に href を書き換える。
    // 中クリック（auxclick）・右クリックからの「新しいタブで開く」（contextmenu）も対象にする。
    const events = ['click', 'auxclick', 'contextmenu'] as const
    for (const type of events) document.addEventListener(type, rewrite, true)
    return () => {
      for (const type of events) document.removeEventListener(type, rewrite, true)
    }
  }, [])

  return null
}
