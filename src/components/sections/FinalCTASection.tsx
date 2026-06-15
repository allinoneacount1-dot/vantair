import Link from 'next/link';
import SignalAperture from '../ui/SignalAperture';
import Button from '../ui/Button';

export default function FinalCTASection() {
  return (
    <section className="section-pad relative overflow-hidden">
      {/* Background atmospheric effect */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(circle at 50% 50%, rgba(124,255,212,0.08), transparent 40%),
            radial-gradient(circle at 50% 50%, rgba(255,176,0,0.05), transparent 60%)
          `,
        }}
      />

      <div className="container-v relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Aperture return */}
          <div className="flex justify-center mb-8">
            <div className="relative">
              <SignalAperture size={80} animated={true} />
              {/* Expanding pulse ring */}
              <div className="absolute inset-[-30px] rounded-full border border-mint/10 animate-[ping_4s_ease-in-out_infinite]" />
            </div>
          </div>

          <p className="text-sm font-mono tracking-[0.3em] uppercase text-mint/60 mb-6">
            Final transmission
          </p>

          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-ivory leading-tight mb-6">
            Step into the<br />
            <span className="text-gradient-mint">quiet layer.</span>
          </h2>

          <p className="text-xl text-smoked leading-relaxed mb-12 max-w-xl mx-auto">
            Enter the intelligence layer designed to read digital value
            before the market reacts.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/request-access">
              <Button size="lg" className="solar-glow">
                Launch Interface
              </Button>
            </Link>
            <Link href="/technology">
              <Button variant="secondary" size="lg">
                Read the Architecture
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
