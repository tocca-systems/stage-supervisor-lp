/**
 * LP からアプリ（GEKI TOCCA SaaS）へのリンクを生成する共通ヘルパー。
 *
 * 登録導線の計測のため、アプリへのリンクには必ずこのヘルパーを使い、
 * 規約どおりの UTM パラメータを付与する。
 *   utm_source=lp / utm_medium=website / utm_content=<リンクの位置>
 * utm_campaign はキャンペーン時のみ指定する。
 */

export const APP_BASE_URL = 'https://gekiapp.tocca.systems'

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
