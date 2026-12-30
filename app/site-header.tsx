"use client";

import { useState } from "react";
import { locales, localeByLanguage, type Locale } from "../lib/locales";
import { translator } from "../lib/site-labels";
import { assetPath } from "../lib/site-path";

export function SiteHeader({ locale, destination, home }: { locale: Locale; destination: string; home: string }) {
  const t = translator(locale);
  const [section, setSection] = useState("");
  function rememberSection() {
    // Translations share heading order, so language changes keep the current section.
    const headings = document.querySelectorAll<HTMLElement>(".article-prose :is(h2,h3)[id]");
    const current = Array.from(headings).reverse().find(h => h.getBoundingClientRect().top <= 190);
    setSection(current ? "#" + current.id : "");
  }
  return (
    <header className="site-header">
      <div className="header-inner">
        <a href={home} className="wordmark" aria-label={t("Pengpei Zhu, home")}>
          <img className="mark" src={assetPath("/branding/zhu-seal.svg?v=2")} alt="" aria-hidden="true" width="42" height="42"/>
          <span lang="en">Pengpei Zhu</span><span className="wordmark-cn" lang="zh">朱芃佩</span>
        </a>
        <details className="language-picker" onToggle={event => { if (event.currentTarget.open) rememberSection(); }}>
          <summary aria-label={`${t("Language")} · ${localeByLanguage(locale).label}`}>
            {localeByLanguage(locale).label} <span aria-hidden="true">▾</span>
          </summary>
          <nav aria-label={t("Language")}>
            {locales.map(({ lang, path, label }) => (
              <a key={lang} href={assetPath(path + destination) + section} lang={lang} hrefLang={lang} aria-current={locale === lang ? "page" : undefined}>{label}</a>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
