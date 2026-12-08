import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Sun } from 'lucide-react'
import { hasPublicSupabaseEnv } from '@/lib/env/supabase-public'
import { createClient } from '@/lib/supabase/server'
import { getMyHouseholdMembership } from '@/lib/access/private-beta'

export default async function Home() {
  let signedInContinueHref = '/my-garden'
  let signedInContinueLabel = 'Open the Garden'

  if (hasPublicSupabaseEnv()) {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (user) {
      const { householdId } = await getMyHouseholdMembership(supabase)
      signedInContinueHref = householdId ? '/my-garden' : '/auth/login'
      signedInContinueLabel = householdId ? 'Continue to your garden' : 'Sign in to your garden'
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <section className="garden-furrows relative overflow-hidden text-[var(--garden-loam-text)]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-luminosity"
          style={{
            backgroundImage: `url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/20240716_062946-AC71Knsy1Bx0AOanquS95W8IzISrOf.jpg')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--garden-loam)]/40 via-[var(--garden-loam)]/70 to-[var(--garden-loam)]" />

        <div className="container relative z-10 px-4 py-20 md:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-8 inline-flex h-20 w-20 items-center justify-center rounded-full bg-[var(--garden-marigold)] text-[var(--garden-loam)] shadow-[0_0_0_10px_oklch(0.8_0.15_75/0.18),0_0_0_22px_oklch(0.8_0.15_75/0.08)]">
              <Sun className="h-10 w-10" aria-hidden />
            </div>

            <h1 className="mb-6 text-5xl leading-[1.02] text-balance md:text-7xl">
              Momma D&apos;s <span className="text-[var(--garden-marigold)]">Garden</span>
            </h1>

            <p className="mx-auto mb-10 max-w-2xl text-lg text-pretty text-[var(--garden-loam-text)]/80 md:text-xl">
              A family garden notebook for tracking plants, harvests, care notes, experiments, and the little wins that
              make the garden feel alive.
            </p>

            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Button
                size="lg"
                asChild
                className="bg-[var(--garden-marigold)] text-[var(--garden-loam)] hover:bg-[var(--garden-marigold)]/90"
              >
                <Link href={signedInContinueHref}>{signedInContinueLabel}</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-[var(--garden-loam-text)]/40 bg-transparent text-[var(--garden-loam-text)] hover:bg-[var(--garden-loam-text)]/10 hover:text-[var(--garden-loam-text)]"
              >
                <Link href="/my-garden">Explore demo garden</Link>
              </Button>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-[var(--garden-loam-text)]/70">
              <Link href="/auth/login" className="underline-offset-4 hover:text-[var(--garden-marigold)] hover:underline">
                Sign in
              </Link>
              <Link href="/auth/sign-up" className="underline-offset-4 hover:text-[var(--garden-marigold)] hover:underline">
                Sign up
              </Link>
            </div>
          </div>
        </div>
      </section>
      <SeasonStrip />
    </div>
  )
}

const SEASON = [
  { label: 'Sow', note: 'Seeds and starts', tone: 'bg-[oklch(0.78_0.1_130)]' },
  { label: 'Tend', note: 'Water, feed, watch', tone: 'bg-[oklch(0.6_0.11_150)]' },
  { label: 'Harvest', note: 'Pick and log', tone: 'bg-[var(--garden-tomato)]' },
  { label: 'Rest', note: 'Notes for next year', tone: 'bg-[oklch(0.55_0.06_60)]' },
]

function SeasonStrip() {
  return (
    <section aria-label="The garden year" className="container px-4 py-14">
      <ol className="mx-auto grid max-w-4xl grid-cols-2 gap-4 md:grid-cols-4">
        {SEASON.map((step, index) => (
          <li key={step.label} className="rounded-2xl border border-border bg-card p-5 shadow-[var(--garden-shadow-soft)]">
            <span className={`block h-2 w-12 rounded-full ${step.tone}`} aria-hidden />
            <p className="mt-4 font-mono text-xs text-muted-foreground">0{index + 1}</p>
            <p className="font-display mt-1 text-2xl">{step.label}</p>
            <p className="mt-1 text-sm text-muted-foreground">{step.note}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
