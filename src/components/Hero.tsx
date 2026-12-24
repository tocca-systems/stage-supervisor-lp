import Image from 'next/image'
import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { appUrl } from '@/lib/appLinks'
import { Phrase } from '@/components/Phrase'

export function Hero() {
  return (
    <Container className="pt-16 pb-16 text-center lg:pt-24">
      <h1 className="mx-auto max-w-4xl font-display text-3xl font-medium tracking-tight text-slate-900 sm:text-5xl lg:max-w-none lg:whitespace-nowrap lg:text-6xl">
        <Phrase>舞台制作の</Phrase>
        <span className="relative whitespace-nowrap text-cyan-600">
          <svg
            aria-hidden="true"
            viewBox="0 0 418 42"
            className="absolute top-2/3 left-0 h-[0.58em] w-full fill-cyan-300/70"
            preserveAspectRatio="none"
          >
            <path d="M203.371.916c-26.013-2.078-76.686 1.963-124.73 9.946L67.3 12.749C35.421 18.062 18.2 21.766 6.004 25.934 1.244 27.561.828 27.778.874 28.61c.07 1.214.828 1.121 9.595-1.176 9.072-2.377 17.15-3.92 39.246-7.496C123.565 7.986 157.869 4.492 195.942 5.046c7.461.108 19.25 1.696 19.17 2.582-.107 1.183-7.874 4.31-25.75 10.366-21.992 7.45-35.43 12.534-36.701 13.884-2.173 2.308-.202 4.407 4.442 4.734 2.654.187 3.263.157 15.593-.78 35.401-2.686 57.944-3.488 88.365-3.143 46.327.526 75.721 2.23 130.788 7.584 19.787 1.924 20.814 1.98 24.557 1.332l.066-.011c1.201-.203 1.53-1.825.399-2.335-2.911-1.31-4.893-1.604-22.048-3.261-57.509-5.556-87.871-7.36-132.059-7.842-23.239-.254-33.617-.116-50.627.674-11.629.54-42.371 2.494-46.696 2.967-2.359.259 8.133-3.625 26.504-9.81 23.239-7.825 27.934-10.149 28.304-14.005.417-4.348-3.529-6-16.878-7.066Z" />
          </svg>
          <span className="relative">タスク管理</span>
        </span>
        <Phrase>をもっと｜シンプルに。</Phrase>
      </h1>
      <p className="mx-auto mt-6 max-w-2xl text-lg tracking-tight text-slate-700">
        <Phrase chunks className="md:inline md:whitespace-nowrap">演劇・｜イベント制作チームの｜ための｜管理ツール。</Phrase>
        <Phrase chunks className="md:inline md:whitespace-nowrap">公演ごとの｜タスク、｜スケジュール、｜メンバーを｜一元化して、｜制作進行を｜スムーズに。</Phrase>
      </p>
      <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-x-6">
        <Button href={appUrl('signUp', 'hero')}>
          無料で始める
        </Button>
        <Button href="#features" variant="outline">
          <span>機能を見る</span>
          <svg
            aria-hidden="true"
            className="ml-2 h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </Button>
      </div>
      <div className="mt-16">
        <p className="font-display text-base text-slate-900">
          <Phrase>演劇・｜ミュージカル・｜ダンス公演・｜イベント制作に</Phrase>
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-3 sm:gap-x-8 sm:gap-y-4 text-slate-600">
          <span className="flex items-center gap-2">
            <svg className="h-5 w-5 text-cyan-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            タスク管理
          </span>
          <span className="flex items-center gap-2">
            <svg className="h-5 w-5 text-cyan-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            予算管理
          </span>
          <span className="flex items-center gap-2">
            <svg className="h-5 w-5 text-cyan-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            スケジュール管理
          </span>
          <span className="flex items-center gap-2">
            <svg className="h-5 w-5 text-cyan-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            メンバー管理
          </span>
          <span className="flex items-center gap-2">
            <svg className="h-5 w-5 text-cyan-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            複数公演対応
          </span>
        </div>
      </div>
      <div className="mt-16 sm:mt-20">
        <div className="relative mx-auto max-w-5xl">
          {/* 背景のグラデーション装飾 */}
          <div className="absolute -inset-4 rounded-2xl bg-gradient-to-r from-cyan-400 via-teal-400 to-cyan-500 opacity-20 blur-2xl" />
          {/* スクリーンショット */}
          <Image
            src="/screenshots/production-detail.png"
            alt="舞台スーパーバイザーの公演詳細画面"
            width={1280}
            height={800}
            className="relative rounded-xl shadow-2xl lg:rounded-2xl"
            priority
          />
        </div>
      </div>
    </Container>
  )
}
