import Link from 'next/link'
import { Container } from '@/components/Container'

export const metadata = {
  title: 'プライバシーポリシー - GEKI TOCCA',
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-lg font-semibold text-slate-900 mb-3">{title}</h2>
      {children}
    </div>
  )
}

function SubSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-4">
      <h3 className="text-base font-medium text-slate-900 mb-2">{title}</h3>
      {children}
    </div>
  )
}

export default function PrivacyPage() {
  return (
    <div className="bg-white py-16 sm:py-24">
      <Container>
        <div className="mx-auto max-w-3xl">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-slate-700 font-medium hover:opacity-80 mb-6"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            トップへ戻る
          </Link>

          <h1 className="text-2xl font-bold text-slate-900 mb-2">
            プライバシーポリシー
          </h1>
          <p className="text-gray-600 mb-8">
            株式会社トッカシステムズ（以下「当社」といいます。）は、当社が提供する
            「GEKI TOCCA」（以下「本サービス」といいます。）において、
            ユーザーの個人情報を以下の方針に基づき適切に取り扱います。
          </p>

          <div className="space-y-8">
            {/* 1. 取得する情報 */}
            <Section title="1. 取得する情報">
              <p className="text-gray-600 mb-4">
                当社は、本サービスの提供にあたり、以下の情報を取得することがあります。
              </p>

              <SubSection title="(1) ユーザーが直接提供する情報">
                <ul className="list-disc list-inside space-y-2 text-gray-600">
                  <li>氏名または表示名</li>
                  <li>メールアドレス</li>
                  <li>団体名、公演名等の登録情報</li>
                  <li>スケジュール、タスク、メモ等のサービス上の入力データ</li>
                  <li>問い合わせ時に提供される情報</li>
                </ul>
              </SubSection>

              <SubSection title="(2) サービス利用により自動的に取得する情報">
                <ul className="list-disc list-inside space-y-2 text-gray-600">
                  <li>ログイン情報、アクセス日時</li>
                  <li>IPアドレス</li>
                  <li>ブラウザ・端末情報</li>
                  <li>Cookie等の識別情報</li>
                  <li>
                    本サービスへの流入元に関する情報（参照元のウェブサイトのURL、広告・キャンペーン等を識別するパラメータ、最初と直近の訪問で閲覧したページ、閲覧日時）
                  </li>
                  <li>
                    利用登録の経路に関する情報（通常登録・招待リンク経由の別、招待元の団体・公演、登録に用いた認証方式）
                  </li>
                </ul>
              </SubSection>

              <SubSection title="(3) 決済に関する情報">
                <ul className="list-disc list-inside space-y-2 text-gray-600">
                  <li>
                    有料プラン利用時の支払い状況
                    <span className="text-sm ml-2">
                      ※ クレジットカード番号等の決済情報は、当社では保持せず、決済代行会社が管理します。
                    </span>
                  </li>
                </ul>
              </SubSection>
            </Section>

            {/* 2. 利用目的 */}
            <Section title="2. 利用目的">
              <p className="text-gray-600 mb-2">
                当社は、取得した情報を以下の目的で利用します。
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-600">
                <li>本サービスの提供・運営のため</li>
                <li>ユーザー認証、アカウント管理のため</li>
                <li>サービスの改善、機能開発のため</li>
                <li>本サービスの認知・利用登録に至る経路の分析、広報・集客施策の効果測定のため</li>
                <li>問い合わせ対応、サポート対応のため</li>
                <li>重要なお知らせ、通知の送信のため</li>
                <li>利用規約違反等への対応のため</li>
                <li>法令または利用規約に基づく対応のため</li>
              </ul>
            </Section>

            {/* 3. 個人情報の第三者提供 */}
            <Section title="3. 個人情報の第三者提供">
              <p className="text-gray-600 mb-2">
                当社は、以下の場合を除き、ユーザーの個人情報を第三者に提供しません。
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-600">
                <li>ユーザーの同意がある場合</li>
                <li>法令に基づき開示が求められた場合</li>
                <li>本サービスの提供に必要な範囲で、業務委託先に提供する場合</li>
              </ul>
            </Section>

            {/* 4. 外部サービスの利用 */}
            <Section title="4. 外部サービスの利用">
              <p className="text-gray-600 mb-2">
                当社は、本サービスの運営にあたり、以下の外部サービスを利用します。
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-600">
                <li><strong>Supabase</strong>（認証・データベース管理）</li>
                <li><strong>Stripe</strong>（決済処理）</li>
                <li><strong>メール配信サービス</strong>（通知・問い合わせ対応）</li>
                <li><strong>Anthropic（Claude）</strong>（問い合わせへの返信文案の作成）</li>
                <li><strong>Google 広告</strong>（Google LLC。広告の効果測定。詳しくは「8. Cookie等の利用について」）</li>
                <li><strong>Meta ピクセル</strong>（Meta Platforms, Inc.。広告の効果測定。詳しくは「8. Cookie等の利用について」）</li>
              </ul>
              <p className="text-gray-600 mt-2">
                これらの事業者は、各社のプライバシーポリシーに基づき情報を管理します。
              </p>
              <p className="text-gray-600 mt-2">
                お問い合わせへの回答にあたり、お問い合わせの種別・件名・本文を Anthropic の AI サービス（Claude）で処理し、
                返信文案および回答のための調査メモの作成に利用することがあります。
                その際、アカウントの氏名・メールアドレスや団体名は送信せず、
                本文中に記載されたメールアドレス・電話番号は伏せ字に置き換えて送信します。
                作成された文案は当社の担当者が確認・修正したうえで回答に用い、AI がお客様へ直接回答を送信することはありません。
              </p>
            </Section>

            {/* 5. 個人情報の管理 */}
            <Section title="5. 個人情報の管理">
              <p className="text-gray-600">
                当社は、個人情報の漏えい、滅失、毀損等を防止するため、
                適切な技術的・組織的安全管理措置を講じます。
              </p>
            </Section>

            {/* 6. データの保存期間 */}
            <Section title="6. データの保存期間">
              <p className="text-gray-600 mb-2">
                当社は、以下の方針に基づきデータを管理します。
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-600">
                <li>ユーザーアカウントが有効な間、原則としてデータを保持します。</li>
                <li>
                  ユーザーがアカウントを無効化（退会）した場合でも、
                  所属していた団体や公演に関連するデータは、
                  サービス運営および整合性維持のため一定期間保持されます。
                </li>
                <li>
                  団体が削除された場合、当該団体のデータは<strong>論理削除状態</strong>となり、
                  一定期間（猶予期間）経過後に完全に削除されます。
                </li>
                <li>法令により保存が必要な情報は、当該法令に従い保管します。</li>
              </ul>
            </Section>

            {/* 7. ユーザーの権利 */}
            <Section title="7. ユーザーの権利">
              <p className="text-gray-600 mb-2">
                ユーザーは、当社に対し、以下を請求することができます。
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-600">
                <li>自身の個人情報の開示</li>
                <li>内容の訂正、追加、削除</li>
                <li>利用停止、削除の要請</li>
              </ul>
              <p className="text-gray-600 mt-2">
                これらの請求は、下記の問い合わせ窓口より受け付けます。
              </p>
            </Section>

            {/* 8. Cookie等の利用について */}
            <Section title="8. Cookie等の利用について">
              <p className="text-gray-600 mb-2">
                当社は、ログイン状態の維持等の本サービスの提供、利便性の向上、利用状況の把握および
                本サービスへの流入元の分析のため、Cookie等の技術を使用します。
              </p>
              <p className="text-gray-600 mb-2">
                流入元の分析のために使用するCookieには、本サービスを最初に訪問した際と直近に外部サイト等から
                訪問した際の参照元のURL（ドメインとパスのみ）、広告・キャンペーン等を識別するパラメータ、
                最初と直近の訪問で閲覧したページおよび日時、ならびに招待リンクを開いた場合の招待情報を記録します。
                これらのCookieの有効期間は最長90日間（招待情報は1日間）です。
                記録した情報は、利用登録をされた場合に限り、当該アカウントと紐づけて当社のサーバーに保存し、
                第三者に送信・提供することはありません（なお、下記の広告のタグを使用する画面では、閲覧したページのURL等が各社に送信されます）。
              </p>
              <p className="text-gray-600 mb-2">
                また、当社は広告の効果測定のため、Google LLC が提供する Google 広告のタグ（Googleタグ）を、
                本サービスの紹介サイト（geki.tocca.systems）の各ページ、ならびに本サービスの利用登録・ログイン・パスワード再設定の画面、
                団体作成の画面、および利用登録・団体作成の完了直後の画面で使用する場合があります（チケット予約・予約確認の画面では使用しません）。
                これらの画面では、閲覧したページおよび直前に閲覧したページのURL（本サービスの画面ではクエリ文字列を除く）、広告のクリックを識別する情報、
                Cookie等の識別子、IPアドレス、ブラウザ・端末の情報、および利用登録・団体作成が完了した旨が Google LLC に送信されます。
                氏名・メールアドレス等は送信しません。Google による情報の取扱いは
                <a href="https://policies.google.com/privacy" className="text-cyan-600 hover:underline" target="_blank" rel="noopener noreferrer">
                  Google のプライバシーポリシー
                </a>
                をご確認ください。広告のパーソナライズは
                <a href="https://adssettings.google.com/" className="text-cyan-600 hover:underline" target="_blank" rel="noopener noreferrer">
                  Google の広告設定
                </a>
                で無効にできます。
              </p>
              <p className="text-gray-600 mb-2">
                同様に、当社は広告の効果測定のため、Meta Platforms, Inc. が提供する Meta ピクセルを、
                本サービスの紹介サイト（geki.tocca.systems）の各ページ、ならびに本サービスの利用登録・ログイン・パスワード再設定の画面、
                団体作成の画面、および利用登録・団体作成の完了直後の画面で使用します
                （チケット予約・予約確認の画面、およびメールアドレス等をURLに含む画面では使用しません）。
                これらの画面では、閲覧したページおよび直前に閲覧したページのURL、広告のクリックを識別する情報、
                Cookie等の識別子、IPアドレス、ブラウザ・端末の情報、および利用登録・団体作成が完了した旨が
                Meta Platforms, Inc. に送信されます。氏名・メールアドレス等は送信しません。Meta による情報の取扱いは
                <a href="https://www.facebook.com/privacy/policy/" className="text-cyan-600 hover:underline" target="_blank" rel="noopener noreferrer">
                  Meta のプライバシーポリシー
                </a>
                をご確認ください。広告に利用される情報は
                <a href="https://www.facebook.com/adpreferences/ad_settings" className="text-cyan-600 hover:underline" target="_blank" rel="noopener noreferrer">
                  Meta の広告設定
                </a>
                で管理できます。
              </p>
              <p className="text-gray-600">
                ユーザーは、ブラウザの設定によりCookieを無効にすることができます。
                ただし、Cookieを無効にした場合、本サービスの一部機能が利用できなくなることがあります。
              </p>
            </Section>

            {/* 9. プライバシーポリシーの変更 */}
            <Section title="9. プライバシーポリシーの変更">
              <p className="text-gray-600">
                当社は、法令の変更やサービス内容の変更等に応じて、
                本ポリシーを改定することがあります。
                変更後の内容は、本サービス上に掲載した時点で効力を生じます。
              </p>
            </Section>

            {/* 10. お問い合わせ窓口 */}
            <Section title="10. お問い合わせ窓口">
              <p className="text-gray-600">
                本ポリシーに関するお問い合わせは、以下までご連絡ください。
              </p>
            </Section>

            <hr className="border-gray-200" />

            {/* 事業者情報 */}
            <div className="text-gray-600">
              <p>【事業者名】株式会社トッカシステムズ</p>
              <p>
                【連絡先】
                <a href="mailto:info@tocca-net.jp" className="text-cyan-600 hover:text-cyan-800">
                  info@tocca-net.jp
                </a>
              </p>
              <p className="mt-4">【制定日】2025年12月17日</p>
              <p>【最終改定日】2026年12月16日</p>
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}
