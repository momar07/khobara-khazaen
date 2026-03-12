import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import ar from './ar.js'
import en from './en.js'

i18n.use(initReactI18next).init({
  resources: { ar: { translation: ar }, en: { translation: en } },
  lng: 'ar',
  fallbackLng: 'ar',
  interpolation: { escapeValue: false }
})

export default i18n
