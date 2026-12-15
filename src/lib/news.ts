import { type NewsEntry, newsEntries } from '@/data/news'

/** SaaS 本体。新機能のお知らせはここの src/data/announcements.ts が正本 */
const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://gekiapp.tocca.systems'

/** 1時間ごとに取り直す（SaaS のデプロイ後、遅くとも1時間ほどで LP に出る） */
const REVALIDATE_SECONDS = 3600

type RemoteAnnouncement = {
  date: string
  title: string
  summary?: string
  highlights: string[]
}

function isRemoteAnnouncement(v: unknown): v is RemoteAnnouncement {
  if (!v || typeof v !== 'object') return false
  const a = v as Record<string, unknown>
  return (
    typeof a.date === 'string' &&
    /^\d{4}-\d{2}-\d{2}$/.test(a.date) &&
    typeof a.title === 'string' &&
    (a.summary === undefined || typeof a.summary === 'string') &&
    Array.isArray(a.highlights) &&
    a.highlights.every((h) => typeof h === 'string')
  )
}

async function fetchAppAnnouncements(): Promise<NewsEntry[]> {
  try {
    const res = await fetch(`${APP_URL}/api/public/announcements`, {
      next: { revalidate: REVALIDATE_SECONDS },
    })
    if (!res.ok) return []
    const data: unknown = await res.json()
    const list = (data as { announcements?: unknown })?.announcements
    if (!Array.isArray(list)) return []
    return list
      .filter(isRemoteAnnouncement)
      .map(({ date, title, summary, highlights }) => ({ date, title, summary, highlights }))
  } catch {
    // 取得できないときは LP に書いてある分だけを出す
    return []
  }
}

/**
 * お知らせ・更新履歴（新しい順）。SaaS のお知らせと、LP に直接書いた過去分を合わせる。
 * 同じ日付・同じタイトルのものは SaaS 側を優先する。
 */
export async function getNewsEntries(): Promise<NewsEntry[]> {
  const remote = await fetchAppAnnouncements()
  const seen = new Set(remote.map((e) => `${e.date}\n${e.title}`))
  const merged = [
    ...remote,
    ...newsEntries.filter((e) => !seen.has(`${e.date}\n${e.title}`)),
  ]
  return merged.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
}
