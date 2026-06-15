export const dynamic = 'force-static';

import PageLayout from '@/components/PageLayout';

const services = [
  {
    name: 'Signal Engine',
    status: 'operational',
    uptime: '99.97%',
    desc: 'Real-time on-chain event ingestion and anomaly detection.',
  },
  {
    name: 'Risk Modeling API',
    status: 'operational',
    uptime: '99.95%',
    desc: 'Portfolio risk scoring and temporal risk assessment.',
  },
  {
    name: 'Context Graph',
    status: 'operational',
    uptime: '99.98%',
    desc: 'Entity resolution and relationship mapping across chains.',
  },
  {
    name: 'Governance Monitor',
    status: 'degraded',
    uptime: '98.20%',
    desc: 'Governance proposal tracking and voting pattern analysis.',
  },
  {
    name: 'Webhook Delivery',
    status: 'operational',
    uptime: '99.99%',
    desc: 'Real-time signal notifications to registered endpoints.',
  },
  {
    name: 'Public API',
    status: 'operational',
    uptime: '99.96%',
    desc: 'RESTful API for wallet analysis, signals, and risk data.',
  },
];

const statusConfig: Record<string, { label: string; color: string; dot: string }> = {
  operational: { label: 'Operational', color: 'text-mint', dot: 'bg-mint' },
  degraded: { label: 'Degraded', color: 'text-amber', dot: 'bg-amber' },
  partial: { label: 'Partial Outage', color: 'text-rose', dot: 'bg-rose' },
  major: { label: 'Major Outage', color: 'text-rose', dot: 'bg-rose' },
  maintenance: { label: 'Maintenance', color: 'text-smoked', dot: 'bg-smoked' },
};

const incidents = [
  {
    date: '2026-06-10',
    title: 'Governance Monitor — Delayed Processing',
    status: 'Resolved',
    desc: 'Governance proposal ingestion experienced a 15-minute delay due to high proposal volume on Ethereum. Processing has been scaled and all data is now current.',
  },
  {
    date: '2026-06-03',
    title: 'API Rate Limiting Adjustment',
    status: 'Resolved',
    desc: 'Adjusted rate limits on /v1/query endpoint to improve fairness during peak usage. No data loss occurred.',
  },
];

export default function StatusPage() {
  const overallOperational = services.every((s) => s.status === 'operational');
  const hasDegraded = services.some((s) => s.status === 'degraded');

  let overallStatus: string;
  let overallColor: string;
  if (overallOperational) {
    overallStatus = 'All Systems Operational';
    overallColor = 'text-mint';
  } else if (hasDegraded) {
    overallStatus = 'Partial Degradation';
    overallColor = 'text-amber';
  } else {
    overallStatus = 'Service Disruption';
    overallColor = 'text-rose';
  }

  return (
    <PageLayout>
      <div className="pt-32 pb-20">
        <div className="container-v">
          {/* Hero */}
          <div className="max-w-3xl mb-16 text-center mx-auto">
            <p className="text-xs font-mono tracking-[0.3em] uppercase text-amber/60 mb-4">
              System Status
            </p>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-ivory leading-tight mb-6">
              Infrastructure<br />
              <span className="text-gradient-amber">health & uptime.</span>
            </h1>
            <div className={`inline-flex items-center gap-3 px-6 py-3 rounded-full border border-white/5 ${overallColor}`}>
              <span className={`w-2.5 h-2.5 rounded-full ${overallOperational ? 'bg-mint' : hasDegraded ? 'bg-amber' : 'bg-rose'} animate-pulse`} />
              <span className="font-mono text-sm font-medium">{overallStatus}</span>
            </div>
          </div>

          {/* Services */}
          <div className="glass-panel rounded-2xl border border-white/5 overflow-hidden mb-16">
            <div className="p-4 border-b border-white/5">
              <h2 className="text-xs font-mono tracking-[0.2em] uppercase text-smoked/60">
                Service Status
              </h2>
            </div>
            <div className="divide-y divide-white/5">
              {services.map((svc) => {
                const cfg = statusConfig[svc.status];
                return (
                  <div key={svc.name} className="p-4 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-3">
                    <div>
                      <h3 className="font-display font-semibold text-ivory text-sm mb-1">{svc.name}</h3>
                      <p className="text-xs text-smoked/60">{svc.desc}</p>
                    </div>
                    <div className="flex items-center gap-6">
                      <span className="text-xs text-smoked/40 font-mono">{svc.uptime}</span>
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${cfg.dot}`} />
                        <span className={`text-xs font-mono ${cfg.color}`}>{cfg.label}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Uptime Overview */}
          <div className="grid md:grid-cols-3 gap-4 mb-16">
            {[
              { label: '30-Day Uptime', value: '99.94%', color: 'text-mint' },
              { label: 'Avg Response Time', value: '142ms', color: 'text-amber' },
              { label: 'Incidents (30d)', value: '2', color: 'text-smoked' },
            ].map((stat) => (
              <div key={stat.label} className="glass-panel rounded-2xl p-6 text-center">
                <p className="text-xs font-mono tracking-[0.15em] uppercase text-smoked/40 mb-2">{stat.label}</p>
                <p className={`font-display text-3xl font-bold ${stat.color}`}>{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Recent Incidents */}
          <div className="mb-16">
            <h2 className="text-xs font-mono tracking-[0.2em] uppercase text-amber/60 mb-6">
              Recent Incidents
            </h2>
            {incidents.length > 0 ? (
              <div className="space-y-4">
                {incidents.map((inc) => (
                  <div key={inc.date} className="glass-panel rounded-2xl p-6 border border-white/5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                      <h3 className="font-display font-semibold text-ivory text-sm">{inc.title}</h3>
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-smoked/40 font-mono">{inc.date}</span>
                        <span className="text-xs font-mono text-mint bg-mint/10 px-2 py-0.5 rounded-full">
                          {inc.status}
                        </span>
                      </div>
                    </div>
                    <p className="text-sm text-smoked leading-relaxed">{inc.desc}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="glass-panel rounded-2xl p-8 text-center">
                <p className="text-sm text-smoked">No incidents in the last 30 days.</p>
              </div>
            )}
          </div>

          {/* Subscribe */}
          <div className="glass-panel rounded-2xl p-8 md:p-12 border border-amber/10 text-center">
            <h2 className="text-xs font-mono tracking-[0.2em] uppercase text-amber/60 mb-4">
              Stay Informed
            </h2>
            <p className="font-display text-2xl font-bold text-ivory mb-4">
              Subscribe to status updates.
            </p>
            <p className="text-smoked max-w-xl mx-auto leading-relaxed mb-8">
              Get notified via webhook, email, or RSS when service status changes.
              Never miss an update on the infrastructure that powers your intelligence.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="/api-reference"
                className="inline-flex px-8 py-4 bg-amber text-obsidian font-semibold rounded-xl hover:brightness-110 transition-all"
              >
                API Webhooks
              </a>
              <a
                href="https://twitter.com/vantair"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex px-8 py-4 border border-white/10 text-ivory font-semibold rounded-xl hover:bg-white/5 transition-all"
              >
                Follow on X
              </a>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
