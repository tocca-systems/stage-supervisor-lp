import Link from 'next/link'
import { Container } from '@/components/Container'
import { Button } from '@/components/Button'
import { GuideContent } from '@/components/GuideContent'
import { appUrl } from '@/lib/appLinks'
import { Phrase } from '@/components/Phrase'

export default function GuidePage() {
  return (
    <>
      {/* ヒーローセクション */}
      <section className="relative overflow-hidden bg-gradient-to-br from-cyan-600 to-teal-600 py-16 sm:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent" />
        <Container className="relative">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-cyan-100 font-medium hover:text-white mb-8 transition-colors"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            トップへ戻る
          </Link>

          <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            <Phrase>使い方｜ガイド</Phrase>
          </h1>
          <p className="mt-4 text-lg text-cyan-100 max-w-2xl">
            <Phrase>10ステップで、</Phrase>
            <Phrase>チームの｜公演管理を｜始められます。</Phrase>
            <br className="hidden sm:block" />
            <Phrase>アカウント作成から｜チケット｜予約管理まで、</Phrase>
            <Phrase>順番に｜ご紹介します。</Phrase>
          </p>
        </Container>
      </section>

      {/* ガイドコンテンツ */}
      <section className="bg-slate-50 py-16 sm:py-24">
        <Container>
          <div className="mx-auto max-w-4xl">
            <GuideContent />
          </div>
        </Container>
      </section>

      {/* CTA セクション */}
      <section className="relative overflow-hidden bg-gradient-to-br from-cyan-600 via-teal-600 to-cyan-700 py-20 sm:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent" />
        <Container className="relative">
          <div className="mx-auto max-w-lg text-center">
            <h2 className="font-display text-3xl tracking-tight text-white sm:text-4xl">
              <Phrase>さっそく｜始めて｜みましょう</Phrase>
            </h2>
            <p className="mt-4 text-lg tracking-tight text-cyan-100">
              <Phrase>フリープランなら｜無料で、</Phrase>
              <Phrase>すぐに｜お試しいただけます。</Phrase>
            </p>
            <Button href={appUrl('signUp', 'guide-cta')} color="white" className="mt-10">
              無料で始める
            </Button>
          </div>
        </Container>
      </section>
    </>
  )
}
