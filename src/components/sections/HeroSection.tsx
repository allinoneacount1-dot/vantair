import Link from 'next/link';
import Navigation from '../ui/Navigation';
import SignalAperture from '../ui/SignalAperture';
import Button from '../ui/Button';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col">
      {/* Atmospheric background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(circle at 50% 30%, rgba(255,176,0,0.22), transparent 28%),
            radial-gradient(circle at 68% 42%, rgba(124,255,212,0.14), transparent 22%),
            radial-gradient(circle at 35% 65%, rgba(255,77,141,0.12), transparent 24%),
            linear-gradient(180deg, #050505 0%, #0C0906 48%, #050505 100%)
          `,
        }}
      />

      {/* Noise grain overlay */}
      <div
        className="absolute inset-0 opacity-[0.015] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      <Navigation />

      {/* Hero content */}
      <div className="flex-1 flex items-center justify-center relative z-10">
        <div className="container-v text-center max-w-5xl mx-auto pt-24">
          {/* Aperture symbol */}
          <div className="flex justify-center mb-10">
            <div className="relative">
              <SignalAperture size={100} animated={true} />
              {/* Pulsing ring */}
              <div className="absolute inset-[-20px] rounded-full border border-amber/10 animate-[ping_3s_ease-in-out_infinite]" />
              <div className="absolute inset-[-40px] rounded-full border border-amber/5 animate-[ping_4s_ease-in-out_1s_infinite]" />
            </div>
          </div>

          {/* Tagline */}
          <p className="text-sm font-mono tracking-[0.3em] uppercase text-amber/70 mb-6">
            The intelligence beneath digital value
          </p>

          {/* Main headline */}
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tight mb-8">
            <span className="text-ivory">Read the signal</span>
            <br />
            <span className="text-ivory">before the </span>
            <span className="text-gradient-amber">world reacts</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-smoked max-w-2xl mx-auto mb-12 leading-relaxed">
            VANTAIR is an AI-native intelligence layer that reads, interprets,
            and translates on-chain activity into clear insight.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/#ai-demo">
              <Button size="lg" className="w-full sm:w-auto">
                Ask the Market
              </Button>
            </Link>
            <Link href="/technology">
              <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                Explore Architecture
              </Button>
            </Link>
          </div>

          {/* Scroll indicator */}
          <div className="mt-20 animate-bounce">
            <div className="w-px h-16 bg-gradient-to-b from-amber/40 to-transparent mx-auto" />
          </div>
        </div>
      </div>
    </section>
  );
}
