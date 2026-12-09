import type { ActiveRule, DetectedContext, RuleId, SystemMode, VisitorRole } from './types';

export interface RuleContext {
  systemMode: SystemMode;
  adaptationRejected: boolean;
  highContrast: boolean;
  largeText: boolean;
  visitorRole: VisitorRole;
  faqClickCount: number;
  portfolioInterestScore: number;
  serviceInterestScore: number;
  detected: DetectedContext;
}

export const RULE_PRIORITY: Record<RuleId, number> = {
  R01: 1,
  R02: 1,
  R03: 1,
  R04: 2,
  R05: 2,
  R06: 3,
  R07: 3,
  R08: 3,
};

export const RULE_IMPACT: Record<RuleId, string> = {
  R01: 'Tema kontras tinggi (WCAG AAA) aktif',
  R02: 'Skala tipografi dan target sentuh diperbesar',
  R03: 'Animasi/transisi dinonaktifkan',
  R04: 'Area sentuh diperbesar (min. 48px)',
  R05: 'Urutan section halaman Home diubah sesuai peran',
  R06: 'Ringkasan layanan & aksi cepat ditampilkan (<=480px)',
  R07: 'Pintasan konsultasi WhatsApp muncul setelah FAQ sering dibuka',
  R08: 'Urutan Home diprioritaskan berdasarkan pola interaksi',
};

/**
 * Mesin aturan (Rule Engine) berbasis logika IF-THEN eksplisit.
 * Aturan resolusi konflik:
 *  1. systemMode === 'non-adaptive' atau adaptationRejected -> semua aturan dinonaktifkan.
 *  2. Preferensi eksplisit pengguna (Adaptable: R01, R02, R05) mengalahkan deteksi otomatis (Adaptive: R03, R04, R06, R07, R08).
 *  3. Konflik tingkat prioritas -> urutan prioritas (Tinggi > Sedang > Rendah), lalu urutan ID (R01-R08).
 */
export function evaluateRules(ctx: RuleContext): ActiveRule[] {
  if (ctx.systemMode === 'non-adaptive' || ctx.adaptationRejected) {
    return [];
  }

  const candidates: ActiveRule[] = [];

  if (ctx.highContrast) {
    candidates.push({ id: 'R01' as RuleId, priority: RULE_PRIORITY.R01, impact: RULE_IMPACT.R01 });
  }
  if (ctx.largeText) {
    candidates.push({ id: 'R02' as RuleId, priority: RULE_PRIORITY.R02, impact: RULE_IMPACT.R02 });
  }
  if (ctx.detected.prefersReducedMotion) {
    candidates.push({ id: 'R03' as RuleId, priority: RULE_PRIORITY.R03, impact: RULE_IMPACT.R03 });
  }
  if (ctx.detected.isTouchDevice) {
    candidates.push({ id: 'R04' as RuleId, priority: RULE_PRIORITY.R04, impact: RULE_IMPACT.R04 });
  }
  if (ctx.visitorRole !== 'default') {
    candidates.push({ id: 'R05' as RuleId, priority: RULE_PRIORITY.R05, impact: RULE_IMPACT.R05 });
  }
  if (ctx.detected.viewportWidth <= 480 && ctx.visitorRole === 'default') {
    candidates.push({ id: 'R06' as RuleId, priority: RULE_PRIORITY.R06, impact: RULE_IMPACT.R06 });
  }
  if (ctx.faqClickCount >= 2) {
    candidates.push({ id: 'R07' as RuleId, priority: RULE_PRIORITY.R07, impact: RULE_IMPACT.R07 });
  }
  if (ctx.visitorRole === 'default' && (ctx.portfolioInterestScore >= 2 || ctx.serviceInterestScore >= 2)) {
    candidates.push({ id: 'R08' as RuleId, priority: RULE_PRIORITY.R08, impact: RULE_IMPACT.R08 });
  }

  return candidates.sort((a, b) => b.priority - a.priority || a.id.localeCompare(b.id));
}

export function isRuleActive(activeRules: ActiveRule[], id: RuleId): boolean {
  return activeRules.some((r) => r.id === id);
}

export type HomeSectionKey = 'hero' | 'services' | 'cta-1' | 'portfolio' | 'cta-2' | 'faq';

export function getHomeSectionOrder(
  visitorRole: VisitorRole,
  scores?: { portfolioInterestScore: number; serviceInterestScore: number },
): HomeSectionKey[] {
  if (visitorRole === 'client') {
    // Hero -> Layanan + Banner Konsultasi -> Portofolio -> Banner CTA 2 -> FAQ
    return ['hero', 'services', 'cta-1', 'portfolio', 'cta-2', 'faq'];
  }
  if (visitorRole === 'partner') {
    // Hero -> Portofolio (diprioritaskan) -> Banner CTA 2 -> Layanan -> Banner CTA 1 -> FAQ
    return ['hero', 'portfolio', 'cta-2', 'services', 'cta-1', 'faq'];
  }

  // R08 (default role only): prioritize based on interaction interest
  if (scores && scores.portfolioInterestScore >= 2 && scores.portfolioInterestScore > scores.serviceInterestScore) {
    return ['hero', 'portfolio', 'cta-2', 'services', 'cta-1', 'faq'];
  }
  if (scores && scores.serviceInterestScore >= 2 && scores.serviceInterestScore > scores.portfolioInterestScore) {
    return ['hero', 'services', 'cta-1', 'portfolio', 'cta-2', 'faq'];
  }

  // Hero -> Layanan -> Banner CTA 1 -> Portofolio -> Banner CTA 2 -> FAQ
  return ['hero', 'services', 'cta-1', 'portfolio', 'cta-2', 'faq'];
}
