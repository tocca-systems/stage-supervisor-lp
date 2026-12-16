import Script from 'next/script'

/** LP（geki.tocca.systems）からアプリ（gekiapp.tocca.systems）へのクロスドメイン計測 */
const LINKER_DOMAINS = ['geki.tocca.systems', 'gekiapp.tocca.systems']

/**
 * Google 広告のタグ（gtag.js）。全ページで読み込む。
 * ID（AW- で始まる値）は NEXT_PUBLIC_GOOGLE_TAG_ID で指定し、未設定なら何も読み込まない。
 * linker により、アプリへのリンクに広告のクリック情報（_gl）が付き、アプリ側のコンバージョンに紐づく。
 */
export function GoogleTag() {
  const id = process.env.NEXT_PUBLIC_GOOGLE_TAG_ID?.trim()
  if (!id || !/^[A-Z]{1,3}-[A-Z0-9]+$/.test(id)) return null
  const config = JSON.stringify({ linker: { domains: LINKER_DOMAINS } })
  return (
    <>
      <Script
        id="google-tag-src"
        src={`https://www.googletagmanager.com/gtag/js?id=${id}`}
        strategy="afterInteractive"
      />
      <Script id="google-tag-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}',${config});`}
      </Script>
    </>
  )
}
