import { Fragment } from 'react'
import clsx from 'clsx'

/**
 * 日本語の文を、意味の切れ目（文中の「｜」）だけで折り返す。「｜」は表示されない。
 * - 入るときは1行のまま。入らないときは「｜」の所で折る（語の途中で折れにくく、1〜2文字だけの行も減る）
 * - それでも入らない語（とても狭い幅・大きな文字）は、最後の手段として途中で折る（見切れさせない）
 * `word-break: auto-phrase` は Safari で効かない版があるので使わない（GEKI_TOCCA-14）
 *
 * 切れ目には <wbr> を入れる。ただし Chromium は white-space: nowrap でも <wbr> で折るので、
 * 広い幅で1行に保ちたい文（`md:whitespace-nowrap` など）は `chunks` を付け、切れ目ごとの inline-block に分ける
 */
export function Phrase({
  children,
  className,
  chunks = false,
}: {
  children: string
  className?: string
  chunks?: boolean
}) {
  const parts = children.split('｜')
  return (
    <span
      className={clsx(
        'inline-block max-w-full break-keep wrap-anywhere',
        className,
      )}
    >
      {parts.map((part, i) =>
        chunks ? (
          <span key={i} className="inline-block max-w-full">
            {part}
          </span>
        ) : (
          <Fragment key={i}>
            {i > 0 && <wbr />}
            {part}
          </Fragment>
        ),
      )}
    </span>
  )
}
