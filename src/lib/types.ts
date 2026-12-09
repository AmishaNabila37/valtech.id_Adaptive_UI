export type SystemMode = 'adaptive' | 'non-adaptive';

export type VisitorRole = 'default' | 'client' | 'partner';

export type RuleId = 'R01' | 'R02' | 'R03' | 'R04' | 'R05' | 'R06' | 'R07' | 'R08';

export interface DetectedContext {
  viewportWidth: number;
  isTouchDevice: boolean;
  prefersReducedMotion: boolean;
}

export interface InteractionState {
  faqClickCount: number;
  portfolioInterestScore: number;
  serviceInterestScore: number;
}

export interface AdaptationPreferences {
  systemMode: SystemMode;
  highContrast: boolean;
  largeText: boolean;
  visitorRole: VisitorRole;
  adaptationRejected: boolean;
  faqClickCount: number;
  portfolioInterestScore: number;
  serviceInterestScore: number;
}

export interface ActiveRule {
  id: RuleId;
  /** 1 = Tinggi, 2 = Sedang, 3 = Rendah */
  priority: number;
  impact: string;
}
