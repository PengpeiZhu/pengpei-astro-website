import type { Locale } from "./locales";

export const speechLanguage: Record<Locale, string> = {
  en: "en-GB", "zh-Hans": "zh-CN", "zh-Hant": "zh-TW",
};

// Short utterances let long essays play on engines that time out on whole paragraphs.
export function speechChunks(text: string, locale: Locale) {
  const max = locale === "en" ? 160 : 80;
  const clean = text.replace(/\[\d+(?:,\s*\d+)*\]/g, "").replace(/\s+/g, " ").trim();
  const segments = typeof Intl.Segmenter === "function"
    ? Array.from(new Intl.Segmenter(speechLanguage[locale], { granularity: "sentence" }).segment(clean), s => s.segment)
    : [clean];
  const chunks: string[] = [];
  for (let sentence of segments) {
    while (sentence.length > max) {
      const softBreak = sentence.slice(0, max).search(/[ ,，、。！？；;][^ ,，、。！？；;]*$/u) + 1;
      let cut = softBreak >= max / 2 ? softBreak : max;
      if (/[\uD800-\uDBFF]/.test(sentence[cut - 1])) cut--;
      chunks.push(sentence.slice(0, cut).trim());
      sentence = sentence.slice(cut);
    }
    if (sentence.trim()) chunks.push(sentence.trim());
  }
  return chunks;
}

// Prefer an installed voice in the requested region. Some engines report
// their voice list late, so the browser's automatic choice is a fallback.
export function narrationVoices(voices: SpeechSynthesisVoice[], locale: Locale) {
  const lang = speechLanguage[locale].toLowerCase();
  const language = lang.split("-")[0];
  const tag = (voice: SpeechSynthesisVoice) => voice.lang.replaceAll("_", "-").toLowerCase();
  const matches = voices.filter(voice => tag(voice).split("-")[0] === language);
  const rank = (voice: SpeechSynthesisVoice) =>
    (voice.localService ? 2 : 0) + (tag(voice) === lang ? 1 : 0);
  const [first, second] = matches.sort((a, b) => rank(b) - rank(a));
  return [first, second, null].filter(voice => voice !== undefined);
}
