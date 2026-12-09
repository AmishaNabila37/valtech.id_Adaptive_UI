'use client';

import { useState } from 'react';
import { useAdaptive } from '@/src/context/AdaptiveContext';
import { RULE_IMPACT, isRuleActive } from '@/src/lib/rules';
import type { RuleId } from '@/src/lib/types';

const ALL_RULES: RuleId[] = ['R01', 'R02', 'R03', 'R04', 'R05', 'R06', 'R07', 'R08'];

function Switch({
  checked,
  onChange,
  label,
  ruleId,
  disabled = false,
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
  label: string;
  ruleId: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={`flex w-full items-center justify-between gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-left transition-colors hover:border-[#E04F33] ${
        disabled ? 'cursor-not-allowed opacity-50' : ''
      }`}
    >
      <span>
        <span className="block text-sm font-semibold text-[var(--color-text)]">{label}</span>
        <span className="mt-0.5 block text-xs text-[var(--color-text-secondary)]">Aturan {ruleId}</span>
      </span>
      <span
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
          checked ? 'bg-[#E04F33]' : 'bg-[var(--color-border)]'
        }`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
            checked ? 'translate-x-5' : 'translate-x-0.5'
          }`}
        />
      </span>
    </button>
  );
}

function ContextLine({ label, value }: { label: string; value: string }) {
  return (
    <>
      {label}: <span className="font-semibold text-[var(--color-text)]">{value}</span>
    </>
  );
}

export function AdaptationControlBar() {
  const {
    prefs,
    detected,
    activeRules,
    setSystemMode,
    setHighContrast,
    setLargeText,
    setVisitorRole,
    rejectAdaptation,
    acceptAdaptation,
    resetInteraction,
    resetPreferences,
  } = useAdaptive();
  const [panelOpen, setPanelOpen] = useState(false);

  const isAdaptiveOn = prefs.systemMode === 'adaptive' && !prefs.adaptationRejected;
  const canReEnable = prefs.adaptationRejected || prefs.systemMode === 'non-adaptive';

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {panelOpen ? (
        <div className="drawer flex w-[calc(100vw-2.5rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white shadow-2xl">
          <div className="flex items-center justify-between gap-3 border-b border-[var(--color-border)] px-5 py-4">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E04F33]/10 text-[#E04F33]">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75" />
                </svg>
              </span>
              <h2 className="text-base font-bold text-[var(--color-text)]">Adaptasi &amp; Pengujian</h2>
            </div>
            <button
              type="button"
              onClick={() => setPanelOpen(false)}
              aria-label="Tutup panel adaptasi"
              className="flex h-9 w-9 items-center justify-center rounded-lg text-[var(--color-text-secondary)] transition-colors hover:bg-[var(--color-surface)] hover:text-[var(--color-text)]"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="space-y-4 px-5 py-4 max-h-[70vh] overflow-y-auto sm:max-h-none">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-text-secondary)]">
                Mode Eksperimen
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2 rounded-xl bg-[var(--color-surface)] p-1">
                <button
                  type="button"
                  onClick={() => setSystemMode('adaptive')}
                  aria-pressed={prefs.systemMode === 'adaptive'}
                  className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                    prefs.systemMode === 'adaptive'
                      ? 'bg-[#E04F33] text-white'
                      : 'text-[var(--color-text)] hover:bg-[var(--color-border)]'
                  }`}
                >
                  Adaptif
                </button>
                <button
                  type="button"
                  onClick={() => setSystemMode('non-adaptive')}
                  aria-pressed={prefs.systemMode === 'non-adaptive'}
                  className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                    prefs.systemMode === 'non-adaptive'
                      ? 'bg-[#0D131A] text-white'
                      : 'text-[var(--color-text)] hover:bg-[var(--color-border)]'
                  }`}
                >
                  Non-Adaptif
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <Switch
                checked={prefs.highContrast}
                onChange={setHighContrast}
                label="Kontras Tinggi (R01)"
                ruleId="R01"
                disabled={!isAdaptiveOn}
              />
              <Switch
                checked={prefs.largeText}
                onChange={setLargeText}
                label="Huruf Besar / Large Text (R02)"
                ruleId="R02"
                disabled={!isAdaptiveOn}
              />
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-text-secondary)]">
                  Peran Pengunjung (R05)
                </p>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {(['default', 'client', 'partner'] as const).map((role) => (
                    <button
                      key={role}
                      type="button"
                      disabled={!isAdaptiveOn}
                      onClick={() => setVisitorRole(role)}
                      aria-pressed={prefs.visitorRole === role}
                      className={`rounded-lg border px-2 py-2 text-xs font-semibold transition-colors ${
                        prefs.visitorRole === role
                          ? 'border-[#E04F33] bg-[#E04F33]/10 text-[#E04F33]'
                          : 'border-[var(--color-border)] bg-white text-[var(--color-text)] hover:border-[#E04F33]'
                      } ${!isAdaptiveOn ? 'cursor-not-allowed opacity-50' : ''}`}
                    >
                      {role === 'default' ? 'Umum' : role === 'client' ? 'Calon Klien' : 'Calon Mitra'}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {prefs.adaptationRejected ? (
              <p className="rounded-xl border border-[#E04F33]/30 bg-[#E04F33]/5 px-3 py-2 text-xs text-[var(--color-text-secondary)]">
                Adaptasi ditolak. Tampilan standar dipakai dan pilihan tersimpan di localStorage.
              </p>
            ) : null}

            {canReEnable ? (
              <button
                type="button"
                onClick={acceptAdaptation}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#E04F33] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C53D23]"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 4v5h.582m15.356 2A8.001 8.001 0 0 0 4.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 0 1-15.357-2m15.357 2H15" />
                </svg>
                Aktifkan Kembali Adaptasi
              </button>
            ) : (
              <button
                type="button"
                onClick={rejectAdaptation}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#E04F33] px-4 py-3 text-sm font-semibold text-[#E04F33] transition-colors hover:bg-[#E04F33]/10"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9 15 3 9m0 0 6-6M3 9h12a6 6 0 0 1 0 12h-3" />
                </svg>
                Gunakan Tampilan Standar
              </button>
            )}

            <div className="space-y-3 rounded-xl bg-[var(--color-surface)] p-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-text)]">
                  Panel Inspeksi Aturan
                </p>
                <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
                  <ContextLine label="Lebar" value={`${detected.viewportWidth}px`} /> |{' '}
                  <ContextLine label="Touch" value={detected.isTouchDevice ? 'Ya' : 'Tidak'} /> |{' '}
                  <ContextLine label="Reduced Motion" value={detected.prefersReducedMotion ? 'Ya' : 'Tidak'} />
                </p>
                <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
                  <ContextLine label="Klik FAQ" value={`${prefs.faqClickCount}x`} /> |{' '}
                  <ContextLine label="Skor Layanan" value={String(prefs.serviceInterestScore)} /> |{' '}
                  <ContextLine label="Skor Portofolio" value={String(prefs.portfolioInterestScore)} />
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-text-secondary)]">
                  Aturan Aktif
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {ALL_RULES.map((ruleId) => {
                    const active = isRuleActive(activeRules, ruleId);
                    return (
                      <span
                        key={ruleId}
                        title={RULE_IMPACT[ruleId]}
                        className={`inline-flex items-center gap-1 rounded-full border px-2 py-1 text-[0.6875rem] font-bold ${
                          active
                            ? 'border-[#E04F33] bg-[#E04F33] text-white'
                            : 'border-[var(--color-border)] bg-white text-[var(--color-text-secondary)] opacity-70'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${active ? 'bg-white' : 'bg-[var(--color-border)]'}`}
                          aria-hidden="true"
                        />
                        {ruleId}
                      </span>
                    );
                  })}
                </div>
                {activeRules.length === 0 ? (
                  <p className="mt-2 text-xs text-[var(--color-text-secondary)]">
                    Tidak ada aturan aktif (tampilan standar).
                  </p>
                ) : (
                  <ul className="mt-2 space-y-1 text-xs text-[var(--color-text-secondary)]">
                    {activeRules.map((rule) => (
                      <li key={rule.id}>
                        <span className="font-bold text-[#E04F33]">{rule.id}</span> — {rule.impact}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={resetInteraction}
              className="w-full rounded-xl border border-[var(--color-border)] px-4 py-2 text-xs font-semibold text-[var(--color-text)] transition-colors hover:border-[#E04F33] hover:text-[#E04F33]"
            >
              Reset Pola Interaksi
            </button>
            <button
              type="button"
              onClick={resetPreferences}
              className="w-full rounded-xl px-4 py-2 text-xs font-semibold text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text)]"
            >
              Reset Preferensi
            </button>
          </div>
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => setPanelOpen((v) => !v)}
        aria-label={panelOpen ? 'Tutup panel adaptasi' : 'Buka panel adaptasi'}
        aria-expanded={panelOpen}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#E04F33] text-white shadow-lg transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
      >
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20 7h-9" />
          <path d="M14 17H5" />
          <circle cx="17" cy="17" r="3" />
          <circle cx="7" cy="7" r="3" />
        </svg>
        {activeRules.length > 0 ? (
          <span className="absolute -right-1 -top-1 flex h-6 min-w-6 items-center justify-center rounded-full border-2 border-white bg-[#0D131A] px-1 text-[0.625rem] font-bold text-white">
            {activeRules.length}
          </span>
        ) : null}
      </button>
    </div>
  );
}

