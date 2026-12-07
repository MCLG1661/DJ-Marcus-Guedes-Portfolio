export type Language = "pt" | "en";
export const languageStorageKey = "dj-marcus-language";
export const resolveLanguage = (value: string | null): Language => value === "en" ? "en" : "pt";
