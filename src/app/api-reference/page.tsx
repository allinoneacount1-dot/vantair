export const dynamic = 'force-static';

import PageLayout from '@/components/PageLayout';

const endpoints = [
  {
    method: 'POST',
    path: '/v1/query',
    desc: 'Submit a natural language query for on-chain intelligence.',
    params: [
      { name: 'query', type: 'string', required: true, desc: 'Natural language query' },
      { name: 'context', type: 'object', required: false, desc: 'Additional context (wallet, chain, timeframe)' },
      { name: 'depth', type: 'enum', required: false, desc: 'Response depth: brief | standard | deep' },
    ],
  },
  {
    method: 'GET',
    path: '/v1/wallet/{address}/risk',
    desc: 'Get risk assessment for a specific wallet address.',
    params: [
      { name: 'address', type: 'string', required: true, desc: 'Wallet address (EVM or Solana)' },
      { name: 'timeframe', type: 'enum', required: false, desc: '7d | 30d | 90d' },
      { name: 'chain', type: 'enum', required: false, desc: 'ethereum | solana | all' },
    ],
  },
  {
    method: 'GET',
    path: '/v1/signals',
    desc: 'List recent signals detected across monitored chains.',
    params: [
      { name: 'chain', type: 'enum', required: false, desc: 'Filter by chain' },
      { name: 'type', type: 'enum', required: false, desc: 'Filter by signal type' },
      { name: 'limit', type: 'number', required: false, desc: 'Max results (default: 20, max: 100)' },
    ],
  },
  {
    method: 'POST',
    path: '/v1/webhooks',
    desc: 'Register a webhook for real-time signal notifications.',
    params: [
      { name: 'url', type: 'string', required: true, desc: 'Webhook callback URL' },
      { name: 'events', type: 'array', required: true, desc: 'Event types to subscribe to' },
      { name: 'secret', type: 'string', required: false, desc: 'HMAC signing secret' },
    ],
  },
  {
    method: 'GET',
    path: '/v1/governance/{protocol}',
    desc: 'Get governance activity and proposal analysis for a protocol.',
    params: [
      { name: 'protocol', type: 'string', required: true, desc: 'Protocol identifier' },
      { name: 'status', type: 'enum', required: false, desc: 'active | passed | failed | all' },
    ],
  },
];

const methodColors: Record<string, string> = {
  GET: 'text-mint',
  POST: 'text-amber',
  PUT: 'text-rose',
  DELETE: 'text-rose',
};

export default function APIReferencePage() {
  return (
    <PageLayout>
      <div className="pt-32 pb-20">
        <div className="container-v">
          {/* Hero */}
          <div className="max-w-3xl mb-16">
            <p className="text-xs font-mono tracking-[0.3em] uppercase text-amber/60 mb-4">
              API Reference
            </p>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-ivory leading-tight mb-6">
              Structured intelligence.<br />
              <span className="text-gradient-amber">Programmatic access.</span>
            </h1>
            <p className="text-lg text-smoked leading-relaxed">
              Integrate VANTAIR intelligence into your products, dashboards, and workflows.
              RESTful API with structured responses and webhook support.
            </p>
          </div>

          {/* Auth */}
          <div className="glass-panel rounded-2xl p-6 md:p-8 border border-amber/10 mb-12">
            <h2 className="text-xs font-mono tracking-[0.2em] uppercase text-amber/60 mb-4">
              Authentication
            </h2>
            <p className="text-sm text-smoked leading-relaxed mb-4">
              All API requests require an API key passed in the <code className="text-amber bg-amber/10 px-1.5 py-0.5 rounded text-xs">Authorization</code> header.
            </p>
            <div className="bg-black/30 rounded-xl p-4 font-mono text-sm">
              <span className="text-smoked/60">Authorization: Bearer </span>
              <span className="text-amber">vntr_your_api_key_here</span>
            </div>
          </div>

          {/* Base URL */}
          <div className="mb-12">
            <p className="text-sm text-smoked">
              <span className="text-smoked/60">Base URL: </span>
              <code className="text-amber bg-amber/10 px-2 py-1 rounded text-xs">https://api.vantair.io</code>
            </p>
          </div>

          {/* Endpoints */}
          <div className="space-y-6">
            {endpoints.map((ep) => (
              <div key={`${ep.method}-${ep.path}`} className="glass-panel rounded-2xl p-6 md:p-8 border border-white/5">
                <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-4 mb-4">
                  <span className={`font-mono text-xs font-bold ${methodColors[ep.method]} bg-white/5 px-3 py-1 rounded-lg w-fit`}>
                    {ep.method}
                  </span>
                  <code className="text-sm text-ivory font-mono">{ep.path}</code>
                </div>
                <p className="text-sm text-smoked leading-relaxed mb-4">{ep.desc}</p>
                {ep.params.length > 0 && (
                  <div>
                    <h4 className="text-xs font-mono tracking-[0.15em] uppercase text-smoked/40 mb-3">
                      Parameters
                    </h4>
                    <div className="space-y-2">
                      {ep.params.map((p) => (
                        <div key={p.name} className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-4 text-sm">
                          <div className="flex items-center gap-2 sm:w-48 flex-shrink-0">
                            <code className="text-amber text-xs">{p.name}</code>
                            <span className="text-xs text-smoked/40">{p.type}</span>
                            {p.required && (
                              <span className="text-xs text-rose/60 font-mono">required</span>
                            )}
                          </div>
                          <span className="text-smoked text-xs">{p.desc}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* SDKs */}
          <div className="mt-20">
            <h2 className="text-xs font-mono tracking-[0.2em] uppercase text-amber/60 mb-8 text-center">
              Official SDKs
            </h2>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                { lang: 'TypeScript', pkg: '@vantair/sdk', install: 'npm install @vantair/sdk' },
                { lang: 'Python', pkg: 'vantair-py', install: 'pip install vantair-py' },
                { lang: 'Rust', pkg: 'vantair-rs', install: 'cargo add vantair-rs' },
              ].map((sdk) => (
                <div key={sdk.lang} className="glass-panel rounded-2xl p-6">
                  <h3 className="font-display font-semibold text-ivory mb-1">{sdk.lang}</h3>
                  <p className="text-xs text-smoked/60 mb-3">{sdk.pkg}</p>
                  <code className="text-xs text-amber bg-black/30 px-3 py-2 rounded-lg block font-mono">
                    {sdk.install}
                  </code>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
