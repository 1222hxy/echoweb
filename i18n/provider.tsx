"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from "react"
import { messages, type Locale } from "./messages"

type I18nContextType = {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: typeof messages.zh
}

const I18nContext = createContext<I18nContextType | undefined>(undefined)

const LOCALE_COOKIE = "locale"
const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365

export function LocaleProvider({
  initialLocale,
  children,
}: {
  initialLocale: Locale
  children: ReactNode
}) {
  // Initial locale is decided here, on the first render, from the value the
  // server resolved out of the cookie. We never start with a default ("en")
  // and then correct it in an effect — that is what caused the language flash.
  const [locale, setLocaleState] = useState<Locale>(initialLocale)

  // Keep <html lang> in sync after a client-side switch. This does NOT decide
  // the initial locale (the server already rendered the right lang from the
  // cookie); on mount it just re-asserts the same value.
  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  const setLocale = (nextLocale: Locale) => {
    setLocaleState(nextLocale)
    // Cookie is the source of truth: the server reads it on the next request
    // so a refresh shows the chosen language with no flash.
    document.cookie = `${LOCALE_COOKIE}=${nextLocale}; path=/; max-age=${ONE_YEAR_SECONDS}; SameSite=Lax`
    // Optional localStorage mirror; cookie remains the primary store.
    try {
      localStorage.setItem(LOCALE_COOKIE, nextLocale)
    } catch {
      // Ignore environments where storage is unavailable.
    }
  }

  return (
    <I18nContext.Provider value={{ locale, setLocale, t: messages[locale] }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n() {
  const context = useContext(I18nContext)
  if (!context) throw new Error("useI18n must be used within LocaleProvider")
  return context
}
