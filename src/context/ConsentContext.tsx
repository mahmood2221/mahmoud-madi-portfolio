import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import {
  getStoredConsent,
  initAnalytics,
  revokeAnalytics,
  setStoredConsent,
  type ConsentStatus,
} from '../utils/analytics';

interface ConsentContextValue {
  consent: ConsentStatus;
  isBannerOpen: boolean;
  isPrivacyOpen: boolean;
  acceptCookies: () => void;
  declineCookies: () => void;
  openBanner: () => void;
  closeBanner: () => void;
  openPrivacy: () => void;
  closePrivacy: () => void;
}

const ConsentContext = createContext<ConsentContextValue | undefined>(undefined);

export function ConsentProvider({ children }: { children: ReactNode }) {
  const [consent, setConsent] = useState<ConsentStatus>(getStoredConsent);
  const [isBannerOpen, setIsBannerOpen] = useState<boolean>(() => getStoredConsent() === 'unset');
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);

  useEffect(() => {
    if (consent === 'granted') {
      initAnalytics();
    }
  }, [consent]);

  const acceptCookies = () => {
    setStoredConsent('granted');
    setConsent('granted');
    setIsBannerOpen(false);
    initAnalytics();
  };

  const declineCookies = () => {
    setStoredConsent('denied');
    setConsent('denied');
    setIsBannerOpen(false);
    revokeAnalytics();
  };

  const openBanner = () => setIsBannerOpen(true);
  const closeBanner = () => setIsBannerOpen(false);
  const openPrivacy = () => setIsPrivacyOpen(true);
  const closePrivacy = () => setIsPrivacyOpen(false);

  return (
    <ConsentContext.Provider
      value={{
        consent,
        isBannerOpen,
        isPrivacyOpen,
        acceptCookies,
        declineCookies,
        openBanner,
        closeBanner,
        openPrivacy,
        closePrivacy,
      }}
    >
      {children}
    </ConsentContext.Provider>
  );
}

export function useConsent() {
  const ctx = useContext(ConsentContext);
  if (!ctx) {
    throw new Error('useConsent must be used within a ConsentProvider');
  }
  return ctx;
}
