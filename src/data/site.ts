import type { ImageMetadata } from "astro";
import type { UiKey } from "../i18n/ui";

import pokeManagerIcon from "../assets/apps/poke-manager.webp";
import countdownsIcon from "../assets/apps/countdowns.webp";
import yourTurnIcon from "../assets/apps/yourturn.webp";

export const contactEmail = "mail@severin-hanke.de";

/** Postal address of the site owner, used in the legal notice and the privacy policy. */
export const owner = {
  name: "Severin Hanke",
  addressLines: ["c/o Block Services", "Stuttgarter Str. 106", "70736 Fellbach"],
};

export interface Degree {
  degree: string;
  /** Subject; a translation key when it differs between the languages. */
  subject: string | UiKey;
  translateSubject?: boolean;
  school: string;
  /** Website of the university. */
  schoolUrl: string;
}

/** Newest first. */
export const degrees: Degree[] = [
  {
    degree: "Master of Science",
    subject: "Mobile Computing",
    school: "Hochschule Worms",
    schoolUrl: "https://www.hs-worms.de/",
  },
  {
    degree: "Bachelor of Science",
    subject: "computerScience",
    translateSubject: true,
    school: "Technische Hochschule Bingen",
    schoolUrl: "https://www.th-bingen.de/",
  },
];

export interface App {
  name: string;
  icon: ImageMetadata;
  href: string;
  /** Label for the main link, e.g. "Webseite" or "Play Store". */
  linkLabel: UiKey;
  /** Path of the privacy policy page. These URLs are linked from the app stores, keep them stable. */
  privacyPath?: string;
}

export const apps: App[] = [
  {
    name: "Poké-Manager",
    icon: pokeManagerIcon,
    href: "https://poke-manager.severin-hanke.de",
    linkLabel: "website",
    privacyPath: "/SH-Coding/Poke-Manager/",
  },
  {
    name: "Countdowns",
    icon: countdownsIcon,
    href: "https://play.google.com/store/apps/details?id=de.shcoding.countdown",
    linkLabel: "playStore",
    privacyPath: "/SH-Coding/Countdowns/",
  },
  {
    name: "YourTurn",
    icon: yourTurnIcon,
    href: "https://yourturn.severin-hanke.de",
    linkLabel: "website",
  },
];

/**
 * Privacy policies of the apps, served at `/SH-Coding/<slug>`.
 * The texts live as HTML in `src/content/privacy/<file>.html`.
 */
export const privacyPages = [
  { slug: "Poke-Manager", title: "Poké-Manager", file: "poke-manager" },
  { slug: "Countdowns", title: "Countdowns", file: "countdowns" },
] as const;

/** App privacy policies listed in the website's own privacy policy. */
export const appPrivacyLinks = [
  { title: "Poké-Manager", href: "/SH-Coding/Poke-Manager/" },
  { title: "Countdowns", href: "/SH-Coding/Countdowns/" },
  // InkLog has its own website with a maintained privacy policy (German and English).
  { title: "InkLog", href: "https://inklog.severin-hanke.de/privacy-policy" },
];

export interface SocialLink {
  label: string | UiKey;
  /** Whether `label` is a translation key. */
  translate?: boolean;
  href: string;
  icon?: string;
}

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/HankeKun", icon: "fa6-brands:github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/severin-hanke-788513232/", icon: "fa6-brands:linkedin" },
  { label: "email", translate: true, href: `mailto:${contactEmail}`, icon: "fa6-regular:envelope" },
  { label: "Instagram", href: "https://www.instagram.com/HankeKun/", icon: "fa6-brands:instagram" },
  { label: "Threads", href: "https://www.threads.net/@hankekun", icon: "fa6-brands:threads" },
  { label: "YouTube", href: "https://www.youtube.com/@HankeKun", icon: "fa6-brands:youtube" },
  { label: "X / Twitter", href: "https://x.com/HankeKun", icon: "fa6-brands:x-twitter" },
  { label: "favoritePokemon", translate: true, href: "https://www.pokewiki.de/Darkrai" },
];
