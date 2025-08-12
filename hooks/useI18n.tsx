
import React, { createContext, useState, useContext, useMemo, useEffect } from 'react';
import { Language } from '../types';
import { translations } from '../lib/i18n';

interface I18nContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string, replacements?: Record<string, string | number>) => string;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'he' ? 'rtl' : 'ltr';
  }, [language]);

  const t = useMemo(() => (key: string, replacements?: Record<string, string | number>): string => {
    let str = translations[language][key] || key;
    if (replacements) {
        Object.entries(replacements).forEach(([k, value]) => {
            str = str.replace(new RegExp(`{{${k}}}`, 'g'), String(value));
        });
    }
    return str;
  }, [language]);

  const value = useMemo(() => ({
    language,
    setLanguage,
    t
  }), [language, t]);

  return (
    <I18nContext.Provider value={value}>
      {children}
    </I18nContext.Provider>
  );
};

export const useI18n = (): I18nContextType => {
  const context = useContext(I18nContext);
  if (context === undefined) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
};
