import Link from 'next/link';
import SignalAperture from '../ui/SignalAperture';

const footerNav = [
  {
    title: 'Product',
    links: [
      { label: 'Technology', href: '/technology' },
      { label: 'AI Engine', href: '/ai-engine' },
      { label: 'Ecosystem', href: '/ecosystem' },
      { label: 'Docs', href: '/docs' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Community', href: '/community' },
      { label: 'Request Access', href: '/request-access' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Documentation', href: '/docs' },
      { label: 'API Reference', href: '/api-reference' },
      { label: 'Status', href: '/status' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-obsidian">
      <div className="container-v py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <SignalAperture size={28} animated={false} />
              <span className="font-display font-bold text-lg text-ivory">VANTAIR</span>
            </Link>
            <p className="text-sm text-smoked leading-relaxed mb-6">
              The intelligence beneath digital value.
            </p>
            <div className="flex gap-4">
              <a href="https://x.com/vantair" target="_blank" rel="noopener noreferrer" className="text-xs text-smoked hover:text-amber transition-colors">Twitter</a>
              <a href="https://github.com/vantair" target="_blank" rel="noopener noreferrer" className="text-xs text-smoked hover:text-amber transition-colors">GitHub</a>
              <a href="https://discord.gg/vantair" target="_blank" rel="noopener noreferrer" className="text-xs text-smoked hover:text-amber transition-colors">Discord</a>
            </div>
          </div>

          {/* Nav columns */}
          {footerNav.map((col) => (
            <div key={col.title}>
              <h4 className="text-xs font-mono tracking-[0.2em] uppercase text-ivory/40 mb-4">
                {col.title}
              </h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-smoked hover:text-ivory transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-smoked/50">
            © {new Date().getFullYear()} VANTAIR. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="/privacy" className="text-xs text-smoked/50 hover:text-smoked transition-colors">
              Privacy
            </a>
            <a href="/terms" className="text-xs text-smoked/50 hover:text-smoked transition-colors">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
