// src/i18n.js
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import translationFR from './locales/fr.json';
import translationEN from './locales/en.json';

const resources = {
  fr: { translation: translationFR },
  en: { translation: translationEN },
};

i18n
  .use(LanguageDetector)  // détecte la langue du navigateur
  .use(initReactI18next)  // passe à react-i18next
  .init({
    resources,
    fallbackLng: 'fr',
    interpolation: { escapeValue: false },
  });

export default i18n; // important ! on exporte i18n
