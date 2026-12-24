'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { Tab, TabGroup, TabList, TabPanel, TabPanels } from '@headlessui/react'
import clsx from 'clsx'

import { Container } from '@/components/Container'

const features = [
  {
    title: 'タスク管理',
    description:
      '公演準備に必要なタスクを一覧で管理。担当者のアサイン、期限設定、ステータス管理で進捗を見える化します。',
    image: '/logo_task.png',
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: '予算管理',
    description:
      '公演の収支を一目で把握。支出・収入の記録、チケット売上管理、立替精算に加え、収支サマリーで予算と実績を比較。チケットバックは予約から支出へ自動で反映され、ギャラ・バックの支払い予定もお支払い管理でまとめて確認できます。',
    image: '/logo_budget.png',
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: 'スケジュール管理',
    description:
      '稽古・本番・ミーティングなどをカレンダーで一元管理。日程調整機能で空き時間を集計し、Googleカレンダー連携で個人の予定と同期。',
    image: '/logo_schedule.png',
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: 'メンバー管理',
    description:
      'キャスト・スタッフをまとめて管理。公演グループでチーム分け、客演招待で外部メンバーもゲスト参加。通知設定で必要な情報だけ受け取れます。',
    image: '/logo_member.png',
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
      </svg>
    ),
  },
  {
    title: '掲示板',
    description:
      '公演内に複数チャンネルを作成して、メンバー間で情報共有。チャンネルごとに通知設定や閲覧範囲を細かく制御できるので、必要な人にだけ届きます。@メンションで特定のメンバーに確実に知らせることもできます。',
    image: '/logo_board.png',
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
  },
  {
    title: 'チケット予約管理',
    description:
      'お客様向けの予約フォームをワンクリックで作成。フライヤー画像・会場・支払い方法を掲載でき、メンバー別リンクや劇団扱いの共有リンクにも対応。予約状況・残席・チェックインをリアルタイムで管理。複数のステージ回をまとめて1フォームで予約でき、受付担当の権限設定や予約一覧の絞り込みにも対応。',
    image: '/logo_ticket.png',
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
      </svg>
    ),
  },
  {
    title: '公演別管理',
    description:
      '複数の公演を並行して管理可能。公演ごとにタスク・スケジュール・メンバーを整理できます。',
    image: '/logo_stage.png',
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
  },
]

export function PrimaryFeatures() {
  let [tabOrientation, setTabOrientation] = useState<'horizontal' | 'vertical'>(
    'horizontal',
  )

  useEffect(() => {
    let lgMediaQuery = window.matchMedia('(min-width: 1024px)')

    function onMediaQueryChange({ matches }: { matches: boolean }) {
      setTabOrientation(matches ? 'vertical' : 'horizontal')
    }

    onMediaQueryChange(lgMediaQuery)
    lgMediaQuery.addEventListener('change', onMediaQueryChange)

    return () => {
      lgMediaQuery.removeEventListener('change', onMediaQueryChange)
    }
  }, [])

  return (
    <section
      id="features"
      aria-label="舞台制作に必要な機能"
      className="relative overflow-hidden bg-cyan-600 pt-20 pb-28 sm:py-32"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-600 via-teal-600 to-cyan-700" />
      <Container className="relative">
        <div className="max-w-2xl md:mx-auto md:text-center xl:max-w-none">
          <h2 className="font-display text-3xl tracking-tight text-white sm:text-4xl md:text-5xl">
            <span className="inline-block max-w-full">舞台制作に必要な機能を、</span>
            <span className="inline-block max-w-full">ひとつに。</span>
          </h2>
          <p className="mt-6 text-lg tracking-tight text-cyan-100">
            <span className="inline-block max-w-full">タスク・スケジュール・メンバー管理を一元化。</span>
            <span className="inline-block max-w-full">チーム全員が同じ情報を共有できます。</span>
          </p>
        </div>
        <TabGroup
          className="mt-16 grid grid-cols-1 items-center gap-y-2 pt-10 sm:gap-y-6 md:mt-20 lg:grid-cols-12 lg:gap-x-8 lg:pt-0"
          vertical={tabOrientation === 'vertical'}
        >
          {({ selectedIndex }) => (
            <>
              <div className="-mx-4 flex overflow-x-auto pb-4 sm:mx-0 sm:pb-0 lg:overflow-visible lg:col-span-5">
                <TabList className="relative z-10 flex gap-x-4 px-4 whitespace-nowrap sm:px-0 lg:mx-0 lg:block lg:gap-x-0 lg:gap-y-1 lg:whitespace-normal">
                  {features.map((feature, featureIndex) => (
                    <div
                      key={feature.title}
                      className={clsx(
                        'group relative rounded-full px-4 py-1 lg:rounded-xl lg:p-6',
                        selectedIndex === featureIndex
                          ? 'bg-white/10 ring-1 ring-white/10 ring-inset'
                          : 'hover:bg-white/5',
                      )}
                    >
                      <h3>
                        <Tab
                          className={clsx(
                            'font-display text-lg data-[selected]:data-[focus]:outline-none flex items-center gap-3',
                            selectedIndex === featureIndex
                              ? 'text-white'
                              : 'text-cyan-100 hover:text-white',
                          )}
                        >
                          <span className="hidden lg:block">{feature.icon}</span>
                          <span className="absolute inset-0 rounded-full lg:rounded-xl" />
                          {feature.title}
                        </Tab>
                      </h3>
                      <p
                        className={clsx(
                          'mt-2 hidden text-sm lg:block',
                          selectedIndex === featureIndex
                            ? 'text-white'
                            : 'text-cyan-100 group-hover:text-white',
                        )}
                      >
                        {feature.description}
                      </p>
                    </div>
                  ))}
                </TabList>
              </div>
              <TabPanels className="lg:col-span-7">
                {features.map((feature) => (
                  <TabPanel key={feature.title} unmount={false}>
                    <div className="relative sm:px-6 lg:hidden">
                      <div className="absolute -inset-x-4 -top-26 -bottom-17 bg-white/10 ring-1 ring-white/10 ring-inset sm:inset-x-0 sm:rounded-t-xl" />
                      <p className="relative mx-auto max-w-2xl text-base text-white sm:text-center">
                        {feature.description}
                      </p>
                    </div>
                    <div className="mt-10 overflow-hidden rounded-xl shadow-xl shadow-cyan-900/20 lg:mt-0">
                      <div className="relative aspect-[16/10] bg-gradient-to-br from-slate-100 to-slate-200">
                        <Image
                          src={feature.image}
                          alt={feature.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 58vw"
                          className="object-contain p-8"
                        />
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/90 via-slate-900/70 to-transparent pt-12 pb-6 px-6">
                          <h4 className="text-xl font-semibold text-white mb-2">{feature.title}</h4>
                          <p className="text-sm text-slate-200 leading-relaxed">{feature.description}</p>
                        </div>
                      </div>
                    </div>
                  </TabPanel>
                ))}
              </TabPanels>
            </>
          )}
        </TabGroup>
      </Container>
    </section>
  )
}
