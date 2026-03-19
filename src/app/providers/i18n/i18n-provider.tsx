import "@/i18n/config";
import { type ReactNode, useEffect } from "react";
import i18n from "@/i18n/config";

type I18nProviderProps = {
  children: ReactNode;
};

export function I18nProvider({ children }: I18nProviderProps) {
  useEffect(() => {
    const syncDocumentLanguage = (lng: string) => {
      document.documentElement.lang = lng;
      document.documentElement.dir = i18n.dir(lng);
    };

    syncDocumentLanguage(i18n.resolvedLanguage || i18n.language);

    i18n.on("languageChanged", syncDocumentLanguage);

    return () => {
      i18n.off("languageChanged", syncDocumentLanguage);
    };
  }, []);

  return <>{children}</>;
}
