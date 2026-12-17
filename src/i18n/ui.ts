export const languages = {
  de: "Deutsch",
  en: "English",
} as const;

export type Lang = keyof typeof languages;

/**
 * The default language lives at the root (`/`), every other one under `/<lang>/`.
 * Visitors whose browser prefers German are sent from `/` to `/de/`
 * on their first visit (see src/components/LanguageDetect.astro).
 */
export const defaultLang: Lang = "en";

const de = {
  metaTitle: "Severin Hanke – App-Entwickler",
  metaDescription:
    "Webseite von Severin Hanke, App-Entwickler bei VOMATEC Innovations GmbH. Über mich, meine Apps unter SH Coding und Links.",

  skipToContent: "Zum Inhalt springen",
  homepage: "Startseite",
  navAbout: "Über mich",
  navApps: "Apps",
  navLinks: "Links",
  switchLanguage: "Auf Englisch ansehen",
  scrollDown: "Nach unten scrollen",


  heroGreeting: "Hallo, ich bin",
  appDeveloper: "App-Entwickler bei VOMATEC Innovations GmbH",
  ctaApps: "Meine Apps",
  ctaContact: "Kontakt",

  aboutMe: "Über mich",
  aboutTitle: "Beruf & Studium",
  work: "Beruf",
  education: "Studium",
  computerScience: "Informatik",
  currentEmployer: "Aktueller Arbeitgeber",
  responsibilities: "Aufgaben",
  appWebDevelopment: "App- & Web-Entwicklung",
  currentProject: "Aktuelles Projekt",

  shCodingDescription:
    "SH Coding ist das Einzelunternehmen, unter dem ich alle meine Softwareprojekte veröffentliche.",
  website: "Webseite",
  playStore: "Play Store",
  icon: "Symbol",
  privacyPolicy: "Datenschutzerklärung",

  links: "Links",
  linksIntro: "Hier findest du mich im Netz.",
  email: "E-Mail",
  favoritePokemon: "Lieblingspokémon",

  legalNotice: "Impressum",
  address: "Anschrift",
  country: "Deutschland",
  contact: "Kontakt",
  websiteCreatedBy: "Webseite erstellt von Severin Hanke",
  builtWith: "Gebaut mit",
  backHome: "Zurück zur Startseite",

  notFoundTitle: "Seite nicht gefunden",
  notFoundText: "Diese Seite gibt es leider nicht (mehr).",
};

const en: Record<keyof typeof de, string> = {
  metaTitle: "Severin Hanke – App Developer",
  metaDescription:
    "Website of Severin Hanke, App Developer at VOMATEC Innovations GmbH. About me, my apps published as SH Coding and links.",

  skipToContent: "Skip to content",
  homepage: "Homepage",
  navAbout: "About me",
  navApps: "Apps",
  navLinks: "Links",
  switchLanguage: "View in German",
  scrollDown: "Scroll down",


  heroGreeting: "Hi, I am",
  appDeveloper: "App Developer at VOMATEC Innovations GmbH",
  ctaApps: "My apps",
  ctaContact: "Contact",

  aboutMe: "About me",
  aboutTitle: "Work & education",
  work: "Work",
  education: "Education",
  computerScience: "Computer Science",
  currentEmployer: "Current employer",
  responsibilities: "Responsibilities",
  appWebDevelopment: "App & Web Development",
  currentProject: "Current project",

  shCodingDescription:
    "SH Coding is the sole proprietorship under which all of my software projects are published.",
  website: "Website",
  playStore: "Play Store",
  icon: "Icon",
  privacyPolicy: "Privacy policy",

  links: "Links",
  linksIntro: "Find me around the web.",
  email: "Email",
  favoritePokemon: "Favorite Pokémon",

  legalNotice: "Legal notice",
  address: "Address",
  country: "Germany",
  contact: "Contact",
  websiteCreatedBy: "Website created by Severin Hanke",
  builtWith: "Built with",
  backHome: "Back to homepage",

  notFoundTitle: "Page not found",
  notFoundText: "Sorry, this page does not exist (anymore).",
};

export const ui = { de, en } satisfies Record<Lang, Record<keyof typeof de, string>>;

export type UiKey = keyof typeof de;

export function useTranslations(lang: Lang) {
  return (key: UiKey) => ui[lang][key];
}

/**
 * Prefix a root-relative page path with the language segment (none for the default language).
 * Always ends with a slash, matching the canonical URLs and the sitemap of the directory build.
 */
export function localizePath(path: string, lang: Lang) {
  const withSlash = path.endsWith("/") ? path : `${path}/`;
  return lang === defaultLang ? withSlash : `/${lang}${withSlash}`;
}

export function otherLang(lang: Lang): Lang {
  return lang === "de" ? "en" : "de";
}

/** `getStaticPaths` result for `[...lang]` routes: `/…` for English, `/de/…` for German. */
export function langStaticPaths() {
  return (Object.keys(languages) as Lang[]).map((lang) => ({
    params: { lang: lang === defaultLang ? undefined : lang },
    props: { lang },
  }));
}
