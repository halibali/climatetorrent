import { en } from "./en";

export const dictionaries = {
  en
} as const;

export type SupportedLocale = keyof typeof dictionaries;
export const supportedLocales = Object.keys(dictionaries) as SupportedLocale[];

export function getDictionary(locale: string | undefined) {
  if (locale && locale in dictionaries) {
    return dictionaries[locale as SupportedLocale];
  }

  return dictionaries.en;
}
