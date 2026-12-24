import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { appUrl } from '@/lib/appLinks'
import { Phrase } from '@/components/Phrase'

export function CallToAction() {
  return (
    <section
      id="get-started-today"
      className="relative overflow-hidden bg-gradient-to-br from-cyan-600 via-teal-600 to-cyan-700 py-32"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent" />
      <Container className="relative">
        <div className="mx-auto max-w-lg text-center">
          <h2 className="font-display text-3xl tracking-tight text-white sm:text-4xl">
            <Phrase>今すぐ｜始めましょう</Phrase>
          </h2>
          <p className="mt-4 text-lg tracking-tight text-cyan-100">
            <Phrase>チームの｜制作進行を、</Phrase>
            <Phrase>もっと｜スムーズに。</Phrase>
            <br className="hidden sm:block" />
            <Phrase>フリープランで</Phrase>
            <Phrase>今すぐ｜お試しいただけます。</Phrase>
          </p>
          <Button href={appUrl('signUp', 'cta')} color="white" className="mt-10">
            無料で始める
          </Button>
        </div>
      </Container>
    </section>
  )
}
