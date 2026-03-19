import type { ReactNode } from 'react'
import { I18nProvider } from './i18n/i18n-provider'
import { ThemeProvider } from './theme/theme-provider'

type AppProvidersProps = {
  children: ReactNode
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <ThemeProvider defaultTheme="system" storageKey="ui-theme">
      <I18nProvider>{children}</I18nProvider>
    </ThemeProvider>
  )
}