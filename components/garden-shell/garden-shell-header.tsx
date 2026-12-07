import { Sun } from 'lucide-react'

export function GardenShellHeader() {
  return (
    <header className="garden-furrows sticky top-0 z-50 text-[var(--garden-loam-text)] shadow-[0_6px_20px_-12px_oklch(0.2_0.04_150/0.6)]">
      <div className="container flex items-center gap-3 px-4 py-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--garden-marigold)] text-[var(--garden-loam)] shadow-[0_0_0_4px_oklch(0.8_0.15_75/0.25)]">
          <Sun className="h-5 w-5" aria-hidden />
        </div>
        <div className="min-w-0 flex-1">
          <h1 className="text-xl leading-tight">Momma D&apos;s Garden</h1>
          <p className="text-xs text-[var(--garden-loam-text)]/70">Simple today, deeper when you want it</p>
        </div>
      </div>
    </header>
  )
}
