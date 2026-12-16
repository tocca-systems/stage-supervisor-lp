import Script from 'next/script'

/**
 * Meta（Instagram・Facebook）広告のピクセル。全ページで読み込み、PageView を送る
 * （ページ内遷移の PageView は fbevents.js が history の変化を見て送る）。
 * ID（数字のみ）は NEXT_PUBLIC_META_PIXEL_ID で指定し、未設定なら何も読み込まない。
 * - ボタンのクリック等の自動収集（autoConfig）はオフ
 * - 詳細マッチング（メール等）は渡さない。イベントマネージャ側の「自動詳細マッチング」もオフにすること
 * LP とアプリは同じ tocca.systems の下なので、Meta の cookie（_fbp・_fbc）はアプリと共有される。
 */
export function MetaPixel() {
  const id = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim()
  if (!id || !/^\d+$/.test(id)) return null
  return (
    <Script id="meta-pixel-init" strategy="afterInteractive">
      {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('set','autoConfig',false,'${id}');fbq('init','${id}');fbq('track','PageView');`}
    </Script>
  )
}
