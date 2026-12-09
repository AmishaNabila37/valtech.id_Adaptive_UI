'use client';

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { evaluateRules } from '@/src/lib/rules';
import type { AdaptationPreferences, DetectedContext } from '@/src/lib/types';

const STORAGE_KEY = 'valtech.id.adaptive-ui:v1';

const DEFAULT_PREFS: AdaptationPreferences = {
  systemMode: 'adaptive',
  highContrast: false,
  largeText: false,
  visitorRole: 'default',
  adaptationRejected: false,
  faqClickCount: 0,
  portfolioInterestScore: 0,
  serviceInterestScore: 0,
};

interface AdaptiveContextValue {
  prefs: AdaptationPreferences;
  detected: DetectedContext;
  activeRules: ReturnType<typeof evaluateRules>;
  isAdaptiveMode: boolean;
  setSystemMode: (mode: AdaptationPreferences['systemMode']) => void;
  setHighContrast: (value: boolean) => void;
  setLargeText: (value: boolean) => void;
  setVisitorRole: (role: AdaptationPreferences['visitorRole']) => void;
  rejectAdaptation: () => void;
  acceptAdaptation: () => void;
  registerFaqClick: () => void;
  registerPortfolioInterest: () => void;
  registerServiceInterest: () => void;
  resetInteraction: () => void;
  resetPreferences: () => void;
}

const AdaptiveContext = createContext<AdaptiveContextValue | null>(null);

export function AdaptiveProvider({ children }: { children: ReactNode }) {
  const [prefs, setPrefs] = useState<AdaptationPreferences>(DEFAULT_PREFS);
  const [detected, setDetected] = useState<DetectedContext>({
    viewportWidth: 1280,
    isTouchDevice: false,
    prefersReducedMotion: false,
  });
  const [ready, setReady] = useState(false);

  // Context Detector: muat preferensi eksplisit dari localStorage
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setPrefs((prev) => ({ ...prev, ...(JSON.parse(raw) as Partial<AdaptationPreferences>) }));
      }
    } catch {
      // abaikan error penyimpanan lokal
    } finally {
      setReady(true);
    }
  }, []);

  // Context Detector: pantau viewport, touch device, dan prefers-reduced-motion secara real-time
  useEffect(() => {
    const update = () => {
      setDetected({
        viewportWidth: window.innerWidth,
        isTouchDevice: 'ontouchstart' in window || navigator.maxTouchPoints > 0,
        prefersReducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      });
    };

    update();
    window.addEventListener('resize', update);
    window.addEventListener('orientationchange', update);

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMediaChange = () => {
      setDetected((prev) => ({ ...prev, prefersReducedMotion: mediaQuery.matches }));
    };
    mediaQuery.addEventListener('change', onMediaChange);

    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('orientationchange', update);
      mediaQuery.removeEventListener('change', onMediaChange);
    };
  }, []);

  // UI Adapter: render hasil evaluasi aturan ke atribut data-* pada <html>
  useEffect(() => {
    const root = document.documentElement;
    const adaptiveOn = prefs.systemMode === 'adaptive' && !prefs.adaptationRejected;
    root.setAttribute('data-mode', adaptiveOn ? 'adaptive' : 'non-adaptive');
    root.setAttribute('data-system-mode', prefs.systemMode);
    root.setAttribute('data-contrast', adaptiveOn && prefs.highContrast ? 'high' : 'normal');
    root.setAttribute('data-text-scale', adaptiveOn && prefs.largeText ? 'large' : 'normal');
    root.setAttribute('data-touch', String(adaptiveOn && detected.isTouchDevice));
    root.setAttribute('data-reduced-motion', String(adaptiveOn && detected.prefersReducedMotion));
    root.setAttribute('data-visitor-role', adaptiveOn ? prefs.visitorRole : 'default');
    root.setAttribute('data-adaptation-rejected', String(prefs.adaptationRejected));
  }, [prefs, detected]);

  // Simpan preferensi eksplisit pengguna (setelah preferensi tersimpan selesai dimuat)
  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // abaikan error penyimpanan lokal
    }
  }, [prefs, ready]);

  const activeRules = useMemo(
    () => evaluateRules({ ...prefs, detected }),
    [prefs, detected],
  );

  const isAdaptiveMode = prefs.systemMode === 'adaptive' && !prefs.adaptationRejected;

  const value = useMemo<AdaptiveContextValue>(
    () => ({
      prefs,
      detected,
      activeRules,
      isAdaptiveMode,
      setSystemMode: (systemMode) =>
        setPrefs((prev) => ({
          ...prev,
          systemMode,
          adaptationRejected: systemMode === 'adaptive' ? false : prev.adaptationRejected,
        })),
      setHighContrast: (highContrast) => setPrefs((prev) => ({ ...prev, highContrast })),
      setLargeText: (largeText) => setPrefs((prev) => ({ ...prev, largeText })),
      setVisitorRole: (visitorRole) => setPrefs((prev) => ({ ...prev, visitorRole })),
      rejectAdaptation: () => setPrefs((prev) => ({ ...prev, adaptationRejected: true })),
      acceptAdaptation: () =>
        setPrefs((prev) => ({ ...prev, adaptationRejected: false, systemMode: 'adaptive' })),
      registerFaqClick: () => setPrefs((prev) => ({ ...prev, faqClickCount: prev.faqClickCount + 1 })),
      registerPortfolioInterest: () =>
        setPrefs((prev) => ({ ...prev, portfolioInterestScore: prev.portfolioInterestScore + 1 })),
      registerServiceInterest: () =>
        setPrefs((prev) => ({ ...prev, serviceInterestScore: prev.serviceInterestScore + 1 })),
      resetInteraction: () =>
        setPrefs((prev) => ({ ...prev, faqClickCount: 0, portfolioInterestScore: 0, serviceInterestScore: 0 })),
      resetPreferences: () =>
        setPrefs({
          systemMode: 'adaptive',
          highContrast: false,
          largeText: false,
          visitorRole: 'default',
          adaptationRejected: false,
          faqClickCount: 0,
          portfolioInterestScore: 0,
          serviceInterestScore: 0,
        }),
    }),
    [prefs, detected, activeRules, isAdaptiveMode],
  );

  return <AdaptiveContext.Provider value={value}>{children}</AdaptiveContext.Provider>;
}

export function useAdaptive(): AdaptiveContextValue {
  const ctx = useContext(AdaptiveContext);
  if (!ctx) {
    throw new Error('useAdaptive harus digunakan di dalam AdaptiveProvider');
  }
  return ctx;
}
