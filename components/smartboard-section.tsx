import Image from 'next/image'
import { ShinyButton } from '@/components/ui/shiny-button'
import { SmartboardCompany } from '@/components/ui/smartboard-company'

const externalLinkProps = {
  target: '_blank',
  rel: 'noopener noreferrer',
} as const

export function SmartboardSection() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center relative">
      <div>
        <SmartboardCompany />
        <p className="text-xs md:text-sm font-bold tracking-[0.2em] uppercase mb-5 text-[#4da3ff]">
          Solusi Smart Display Interaktif
        </p>
        <h2 className="text-3xl md:text-5xl tracking-tighter lg:max-w-xl font-extralight uppercase mb-3 text-white">
          Smarter Spaces.<br />Better Collaboration.
        </h2>
        <p className="text-muted-foreground leading-relaxed tracking-tight mt-6">
          Ubah cara Anda meeting, presentasi, belajar, dan berkolaborasi dengan solusi smart board interaktif dari PLN Icon Plus.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-4">
          <ShinyButton
            href="https://smartboard.co.id/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-white rounded-2xl text-sm py-3"
            style={{
              '--shiny-cta-bg-subtle': 'rgba(0,123,255,0.35)',
              '--shiny-cta-highlight': '#7cc4ff',
              '--shiny-cta-highlight-subtle': '#00f2ff'
            } as React.CSSProperties}
          >
            Jelajahi Produk
          </ShinyButton>
        </div>
        <p className="mt-10 text-sm font-bold tracking-[0.25em] text-white/40 uppercase">
          ASHA · SENA · E3A
        </p>
      </div>

      <div className="relative">
        <div className="absolute inset-6 rounded-[32px] bg-gradient-to-br from-[#2775fd] to-cyan-400 opacity-20 blur-2xl" />
        <div className="relative rounded-[28px] overflow-hidden border border-white/10 shadow-2xl shadow-black/50">
          <div className="relative block w-full h-[340px] md:h-[480px]">
            <Image
              src="/images/smartboard/smartboard-hero.jpg"
              alt="Smart board interaktif PLN Icon Plus di ruang rapat modern"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute bottom-0 left-0 m-5 md:m-7 bg-white rounded-2xl px-6 py-5 md:px-7 md:py-6 shadow-2xl shadow-black/30">
            <p className="text-[10px] md:text-[11px] font-semibold uppercase tracking-[0.25em] text-[#757575] mb-3">
              Brand Terpercaya
            </p>
            <div className="flex items-center gap-4">
              <Image
                src="/images/smartboard/maxhub-logo.png"
                alt="Maxhub"
                width={104}
                height={17}
                className="h-4 w-[84px] md:h-5 md:w-[104px] object-contain"
              />
              <span className="w-px h-6 bg-black/10" />
              <Image
                src="/images/smartboard/priview-logo.png"
                alt="Priview"
                width={104}
                height={16}
                className="h-4 w-[84px] md:h-5 md:w-[104px] object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
