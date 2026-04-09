import React, { createContext, useContext, useMemo, useState } from 'react';
import languageJson from '@/localization/language.json';

export type LanguageCode = 'en' | 'hi' | 'pa' | 'mr';

export interface LocalizationContextType {
  language: LanguageCode;
  setLanguage: (code: LanguageCode) => void;
  t: (key: string, fallback?: string) => string;
  languages: Array<{ code: LanguageCode; label: string }>;
  currentLanguageLabel: string;
}

const LocalizationContext = createContext<LocalizationContextType | undefined>(undefined);

const translate = (translations: Record<string, any>, key: string, fallback?: string): string => {
  const parts = key.split('.');
  let current: any = translations;

  for (const part of parts) {
    if (current && typeof current === 'object' && part in current) {
      current = current[part];
    } else {
      return fallback ?? key;
    }
  }

  return typeof current === 'string' ? current : fallback ?? key;
};

export const LocalizationProvider = ({ children }: { children: React.ReactNode }) => {
  const [language, setLanguage] = useState<LanguageCode>('en');

  const { languages, translations } = languageJson as {
    languages: Array<{ code: LanguageCode; label: string }>;
    translations: Record<LanguageCode, Record<string, any>>;
  };

  const t = useMemo(
    () => (key: string, fallback?: string): string => {
      const translationObject = translations[language] || translations.en;
      return translate(translationObject, key, fallback);
    },
    [language, translations]
  );

  const currentLanguageLabel = useMemo(
    () => languages.find((item) => item.code === language)?.label ?? 'English',
    [language, languages]
  );

  const value = useMemo(
    () => ({ language, setLanguage, t, languages, currentLanguageLabel }),
    [language, setLanguage, t, languages, currentLanguageLabel]
  );

  return <LocalizationContext.Provider value={value}>{children}</LocalizationContext.Provider>;
};

export const useLocalization = (): LocalizationContextType => {
  const context = useContext(LocalizationContext);
  if (!context) {
    throw new Error('useLocalization must be used within LocalizationProvider');
  }
  return context;
};
