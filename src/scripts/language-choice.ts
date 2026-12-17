/**
 * Remembers an explicit language choice made with a `[data-lang-switch]` link,
 * so the automatic detection (src/components/LanguageDetect.astro) respects it
 * on later visits.
 */
document.addEventListener("click", (event) => {
  const link = (event.target as Element | null)?.closest<HTMLElement>("[data-lang-switch]");
  const lang = link?.dataset.langSwitch;
  if (!lang) return;
  try {
    localStorage.setItem("preferred-lang", lang);
  } catch {
    // Storage blocked: the same-origin referrer still prevents a redirect on this navigation.
  }
});
