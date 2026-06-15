'use client';

import { useState } from 'react';
import Button from '../ui/Button';
import Modal from '../ui/Modal';

export default function CommunitySection() {
  const [modalOpen, setModalOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = () => {
    if (!email.trim()) {
      setError('Enter a signal query first.');
      return;
    }
    if (!email.includes('@')) {
      setError('Enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
    setTimeout(() => {
      setModalOpen(false);
      setSubmitted(false);
      setEmail('');
    }, 2500);
  };

  return (
    <section id="community" className="section-pad relative bg-charcoal/20">
      <div className="container-v">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-4">
          <span className="w-8 h-px bg-amber/40" />
          <span className="text-xs font-mono tracking-[0.25em] uppercase text-amber/60">
            Community
          </span>
        </div>

        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-ivory leading-tight mb-6">
            For those who prefer signal over noise.
          </h2>

          <p className="text-lg text-smoked leading-relaxed mb-10">
            VANTAIR is built for operators, builders, analysts, and long-term thinkers
            who believe the next era of digital value needs clarity, not chaos.
          </p>

          <Button size="lg" onClick={() => setModalOpen(true)} className="solar-glow">
            Request Access
          </Button>
        </div>
      </div>

      {/* Request Access Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setSubmitted(false);
          setEmail('');
          setError('');
        }}
        title="Request Access"
      >
        {!submitted ? (
          <div className="space-y-4">
            <p className="text-sm text-smoked mb-4">
              Enter your email to join the VANTAIR intelligence network.
            </p>

            <div>
              <label className="text-xs font-mono text-smoked uppercase tracking-wider mb-2 block">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError('');
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSubmit();
                }}
                placeholder="you@example.com"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-ivory placeholder:text-white/20 outline-none focus:border-amber/40 transition-colors text-sm"
              />
              {error && (
                <p className="text-ember text-xs mt-2 font-mono">{error}</p>
              )}
            </div>

            <div className="flex gap-3 pt-2">
              <Button onClick={handleSubmit} className="flex-1">
                Submit Request
              </Button>
              <Button variant="secondary" onClick={() => setModalOpen(false)}>
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <div className="text-center py-6">
            <div className="text-4xl mb-4">✓</div>
            <p className="text-mint font-mono text-sm">Access request registered.</p>
            <p className="text-smoked text-xs mt-2">We&apos;ll signal you when the aperture opens.</p>
          </div>
        )}
      </Modal>
    </section>
  );
}
