/**
 * LP からアプリ（GEKI TOCCA SaaS）へのリンクを生成する共通ヘルパー。
 *
 * 登録導線の計測のため、アプリへのリンクには必ずこのヘルパーを使い、
 * 規約どおりの UTM パラメータを付与する。
 *   utm_source=lp / utm_medium=website / utm_content=<リンクの位置>
 * utm_campaign はキャンペーン時のみ指定する。
 *
 * 広告・SNS などから UTM 付きで LP に来た場合は、その流入元をアプリへのリンクに引き継ぐ
 * （InboundSourceKeeper がクリック時に applyInboundSource で付け替える）。
 */

export const APP_BASE_URL =
  process.env.NEXT_PUBLIC_APP_BASE_URL || 'https://gekiapp.tocca.systems'

export const APP_PATHS = {
  signUp: '/auth/sign-up',
  signIn: '/auth/sign-in',
} as const

export type AppPage = keyof typeof APP_PATHS

/** utm_content に入れるリンクの位置（ページ内で区別できる名前） */
export type AppLinkPosition =
  | 'header'
  | 'header-mobile'
  | 'hero'
  | 'pricing-free'
  | 'pricing-standard'
  | 'cta'
  | 'guide-cta'

export function appUrl(
  page: AppPage,
  position: AppLinkPosition,
  options: { campaign?: string } = {},
): string {
  const url = new URL(APP_PATHS[page], APP_BASE_URL)
  url.searchParams.set('utm_source', 'lp')
  url.searchParams.set('utm_medium', 'website')
  if (options.campaign) {
    url.searchParams.set('utm_campaign', options.campaign)
  }
  url.searchParams.set('utm_content', position)
  return url.toString()
}

/**
 * LP に来たときの流入元。アプリへのリンクの utm_source / utm_medium / utm_campaign / utm_term を
 * これで置き換える。utm_content（LP 内のリンクの位置）は置き換えずに残す。
 */
export type InboundSource = {
  utm_source: string
  utm_medium: string | null
  utm_campaign: string | null
  utm_term: string | null
}

const INBOUND_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term'] as const
/** Google 広告の自動タグ（クリック ID）。UTM が無くこれだけ付いているときは Google 広告とみなす */
const GOOGLE_ADS_CLICK_IDS = ['gclid', 'gbraid', 'wbraid'] as const
/** アプリ側で保存する長さの上限に合わせる */
const MAX_LEN = 200

function clean(value: unknown): string | null {
  if (typeof value !== 'string') return null
  const trimmed = value.trim()
  return trimmed ? trimmed.slice(0, MAX_LEN) : null
}

/**
 * 着地 URL のクエリから流入元を読む。
 * - utm_source があれば utm_source / utm_medium / utm_campaign / utm_term をそのまま使う
 * - utm_source が無く Google 広告のクリック ID（gclid 等）があれば google / cpc とする
 * - どちらも無ければ null（直接訪問。リンクは従来どおり utm_source=lp のまま）
 * クリック ID 自体はアプリへ渡さない（アプリ側で保存していないため）。
 */
export function readInboundSource(search: string): InboundSource | null {
  const query = new URLSearchParams(search)
  const source = clean(query.get('utm_source'))
  if (source) {
    return {
      utm_source: source,
      utm_medium: clean(query.get('utm_medium')),
      utm_campaign: clean(query.get('utm_campaign')),
      utm_term: clean(query.get('utm_term')),
    }
  }
  if (GOOGLE_ADS_CLICK_IDS.some((key) => clean(query.get(key)))) {
    return { utm_source: 'google', utm_medium: 'cpc', utm_campaign: null, utm_term: null }
  }
  return null
}

/** sessionStorage 等から読んだ値を検証して InboundSource に戻す。不正なら null */
export function parseInboundSource(raw: string | null | undefined): InboundSource | null {
  if (!raw) return null
  let parsed: unknown
  try {
    parsed = JSON.parse(raw)
  } catch {
    return null
  }
  if (!parsed || typeof parsed !== 'object') return null
  const obj = parsed as Record<string, unknown>
  const source = clean(obj.utm_source)
  if (!source) return null
  return {
    utm_source: source,
    utm_medium: clean(obj.utm_medium),
    utm_campaign: clean(obj.utm_campaign),
    utm_term: clean(obj.utm_term),
  }
}

/** アプリへのリンクかどうか */
export function isAppUrl(href: string): boolean {
  try {
    return new URL(href).origin === new URL(APP_BASE_URL).origin
  } catch {
    return false
  }
}

/**
 * アプリへのリンクの流入元を、LP に来たときの流入元に置き換える。
 * utm_content（リンクの位置）は残す。アプリ以外へのリンクはそのまま返す。
 */
export function applyInboundSource(href: string, source: InboundSource): string {
  if (!isAppUrl(href)) return href
  const url = new URL(href)
  for (const key of INBOUND_KEYS) {
    const value = source[key]
    if (value) {
      url.searchParams.set(key, value)
    } else {
      url.searchParams.delete(key)
    }
  }
  // utm_content を末尾に保つ（読みやすさのため。値は変えない）
  const content = url.searchParams.get('utm_content')
  if (content !== null) {
    url.searchParams.delete('utm_content')
    url.searchParams.set('utm_content', content)
  }
  return url.toString()
}
