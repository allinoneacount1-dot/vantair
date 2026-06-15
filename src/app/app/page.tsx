'use client';

import { useState } from 'react';
import Navigation from '@/components/ui/Navigation';
import CommandInterface from '@/components/ui/CommandInterface';
import SignalAperture from '@/components/ui/SignalAperture';

type TabId = 'portfolio' | 'risk' | 'timeline' | 'signals' | 'settings';

const tabs: { id: TabId; label: string }[] = [
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'risk', label: 'Risk' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'signals', label: 'Signals' },
  { id: 'settings', label: 'Settings' },
];

const mockWallets = [
  { address: '0x1a2b...3c4d', chain: 'ETH', balance: '$24,500', change: '+2.3%' },
  { address: '7xKX...9mVb', chain: 'SOL', balance: '$8,200', change: '-1.1%' },
  { address: '0x9f8e...1a2b', chain: 'ARB', balance: '$3,100', change: '+0.4%' },
];

const mockSignals = [
  { time: '2 min ago', type: 'Risk', msg: 'Liquidity concentration spike detected in ETH/USDC pool.', severity: 'high' },
  { time: '15 min ago', type: 'Governance', msg: 'Proposal #4401 voting pattern unusual. Top 5 wallets coordinated.', severity: 'medium' },
  { time: '1 hour ago', type: 'Movement', msg: 'Whale wallet 0x3f... moved 50K ETH to exchange.', severity: 'high' },
  { time: '3 hours ago', type: 'Risk', msg: 'Portfolio diversification score improved from 72 to 78.', severity: 'low' },
];

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<TabId>('portfolio');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-obsidian text-ivory">
      <Navigation />

      <div className="pt-20 flex min-h-screen">
        {/* Sidebar */}
        <aside
          className={`${sidebarOpen ? 'w-64' : 'w-16'} border-r border-white/5 bg-charcoal/30 flex-shrink-0 transition-all duration-300 hidden md:block`}
        >
          <div className="p-4">
            {sidebarOpen && (
              <div className="flex items-center gap-3 mb-8">
                <SignalAperture size={24} animated={false} />
                <span className="font-display text-sm font-bold">INTELLIGENCE TERMINAL</span>
              </div>
            )}

            <nav className="space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition-all ${
                    activeTab === tab.id
                      ? 'bg-amber/10 text-amber'
                      : 'text-smoked hover:text-ivory hover:bg-white/5'
                  }`}
                >
                  {sidebarOpen ? tab.label : tab.label.charAt(0)}
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 overflow-auto">
          {/* Mobile tabs */}
          <div className="md:hidden flex border-b border-white/5 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-3 text-sm whitespace-nowrap transition-all ${
                  activeTab === tab.id
                    ? 'text-amber border-b-2 border-amber'
                    : 'text-smoked'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="p-6 md:p-8">
            {/* Portfolio Tab */}
            {activeTab === 'portfolio' && (
              <div>
                <h1 className="font-display text-2xl font-bold mb-6">Portfolio Intelligence</h1>

                {/* Stats row */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                  {[
                    { label: 'Total Value', value: '$35,800', change: '+1.2%', positive: true },
                    { label: 'Risk Score', value: '67/100', change: 'Moderate', positive: false },
                    { label: 'Diversification', value: '78/100', change: '+6pts', positive: true },
                    { label: 'Active Signals', value: '3', change: '2 high', positive: false },
                  ].map((stat) => (
                    <div key={stat.label} className="glass-panel rounded-xl p-4">
                      <p className="text-xs text-smoked mb-1">{stat.label}</p>
                      <p className="font-display text-xl font-bold text-ivory">{stat.value}</p>
                      <p className={`text-xs mt-1 ${stat.positive ? 'text-mint' : 'text-amber'}`}>
                        {stat.change}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Connected wallets */}
                <h2 className="font-display font-semibold text-lg mb-4">Connected Wallets</h2>
                <div className="space-y-3">
                  {mockWallets.map((wallet) => (
                    <div
                      key={wallet.address}
                      className="glass-panel rounded-xl px-5 py-4 flex items-center justify-between"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-amber/10 flex items-center justify-center">
                          <span className="text-amber text-xs font-bold">{wallet.chain}</span>
                        </div>
                        <div>
                          <p className="font-mono text-sm text-ivory">{wallet.address}</p>
                          <p className="text-xs text-smoked">{wallet.chain} Network</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-display font-semibold text-ivory">{wallet.balance}</p>
                        <p className={`text-xs ${wallet.change.startsWith('+') ? 'text-mint' : 'text-rose'}`}>
                          {wallet.change}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* AI Query */}
                <div className="mt-8">
                  <h2 className="font-display font-semibold text-lg mb-4">Ask VANTAIR</h2>
                  <div className="glass-panel rounded-2xl overflow-hidden border border-white/5">
                    <CommandInterface />
                  </div>
                </div>
              </div>
            )}

            {/* Risk Tab */}
            {activeTab === 'risk' && (
              <div>
                <h1 className="font-display text-2xl font-bold mb-6">Risk Briefing</h1>

                <div className="glass-panel rounded-2xl p-8 mb-6 border border-amber/10">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-3 h-3 rounded-full bg-amber animate-pulse" />
                    <span className="text-sm font-mono text-amber">ACTIVE MONITORING</span>
                  </div>
                  <h2 className="font-display text-3xl font-bold text-ivory mb-2">Risk Score: 67/100</h2>
                  <p className="text-smoked">Moderate risk level. Two factors require attention.</p>
                </div>

                <div className="space-y-4">
                  {[
                    { risk: 'Liquidity Concentration', level: 'High', detail: '45% of portfolio in single pool', color: 'border-rose/30' },
                    { risk: 'Governance Exposure', level: 'Medium', detail: 'Upcoming vote on token unlock proposal', color: 'border-amber/30' },
                    { risk: 'Correlation Risk', level: 'Low', detail: 'Asset correlations within normal range', color: 'border-mint/30' },
                  ].map((item) => (
                    <div key={item.risk} className={`glass-panel rounded-xl p-5 border-l-2 ${item.color}`}>
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-ivory">{item.risk}</h3>
                        <span className={`text-xs font-mono px-3 py-1 rounded-full ${
                          item.level === 'High' ? 'bg-rose/10 text-rose' :
                          item.level === 'Medium' ? 'bg-amber/10 text-amber' :
                          'bg-mint/10 text-mint'
                        }`}>
                          {item.level}
                        </span>
                      </div>
                      <p className="text-sm text-smoked">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Timeline Tab */}
            {activeTab === 'timeline' && (
              <div>
                <h1 className="font-display text-2xl font-bold mb-6">Wallet Timeline</h1>
                <p className="text-smoked mb-8">On-chain activity across connected wallets.</p>

                <div className="relative">
                  <div className="absolute left-4 top-0 bottom-0 w-px bg-white/10" />

                  {mockSignals.map((signal, i) => (
                    <div key={i} className="relative pl-12 pb-8">
                      <div className={`absolute left-2.5 w-3 h-3 rounded-full ${
                        signal.severity === 'high' ? 'bg-rose' :
                        signal.severity === 'medium' ? 'bg-amber' : 'bg-mint'
                      }`} />
                      <div className="glass-panel rounded-xl p-4">
                        <div className="flex items-center gap-3 mb-2">
                          <span className={`text-xs font-mono px-2 py-0.5 rounded ${
                            signal.severity === 'high' ? 'bg-rose/10 text-rose' :
                            signal.severity === 'medium' ? 'bg-amber/10 text-amber' :
                            'bg-mint/10 text-mint'
                          }`}>
                            {signal.type}
                          </span>
                          <span className="text-xs text-smoked">{signal.time}</span>
                        </div>
                        <p className="text-sm text-ivory">{signal.msg}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Signals Tab */}
            {activeTab === 'signals' && (
              <div>
                <h1 className="font-display text-2xl font-bold mb-6">Signal Feed</h1>
                <p className="text-smoked mb-8">Real-time intelligence from the network.</p>

                <div className="grid gap-4">
                  {mockSignals.map((signal, i) => (
                    <div key={i} className="glass-panel glass-panel-hover rounded-xl p-5">
                      <div className="flex items-center gap-3 mb-3">
                        <span className={`w-2 h-2 rounded-full ${
                          signal.severity === 'high' ? 'bg-rose' :
                          signal.severity === 'medium' ? 'bg-amber' : 'bg-mint'
                        }`} />
                        <span className="text-xs font-mono text-smoked">{signal.type}</span>
                        <span className="text-xs text-smoked/50 ml-auto">{signal.time}</span>
                      </div>
                      <p className="text-sm text-ivory">{signal.msg}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <div>
                <h1 className="font-display text-2xl font-bold mb-6">Settings</h1>

                <div className="max-w-lg space-y-6">
                  <div className="glass-panel rounded-xl p-5">
                    <h3 className="font-semibold text-ivory mb-3">Alert Preferences</h3>
                    <div className="space-y-3">
                      {['Risk threshold alerts', 'Governance notifications', 'Whale movement alerts', 'Weekly summary'].map((item) => (
                        <label key={item} className="flex items-center gap-3 cursor-pointer">
                          <input type="checkbox" defaultChecked className="accent-[#FFB000]" />
                          <span className="text-sm text-smoked">{item}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="glass-panel rounded-xl p-5">
                    <h3 className="font-semibold text-ivory mb-3">Display</h3>
                    <div className="space-y-3">
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" defaultChecked className="accent-[#FFB000]" />
                        <span className="text-sm text-smocked">Show confidence scores</span>
                      </label>
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" className="accent-[#FFB000]" />
                        <span className="text-sm text-smoked">Compact mode</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
