"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "../lib/locales";
import { narrationVoices, speechChunks, speechLanguage } from "../lib/narration";
import { translator } from "../lib/site-labels";

type Passage = { element: HTMLElement; text: string };
type Playback = "idle" | "playing" | "paused" | "unavailable" | "error";

function passages(locale: Locale) {
  const nodes = document.querySelectorAll<HTMLElement>(
    ".article-heading h1, .article-subtitle, .article-prose > :is(h2,h3,p), .claim-row[data-claim]",
  );
  // Both bilingual essays end with a separate bibliography.
  const end = document.querySelector(".article-prose h2:last-of-type ~ ol")
    ? document.querySelector(".article-prose h2:last-of-type") : null;
  const parts: Passage[] = [];
  for (const element of nodes) {
    if (element === end) break;
    const text = element.matches(".claim-row")
      ? Array.from(element.children, part => part.textContent).join(". ")
      : element.textContent;
    for (const chunk of speechChunks(text, locale)) parts.push({ element, text: chunk });
  }
  return parts;
}

export function ReadAloud({ locale }: { locale: Locale }) {
  const t = translator(locale);
  const [state, setState] = useState<Playback>("idle");
  const [rate, setRate] = useState(1);
  const [progress, setProgress] = useState(0);
  const queue = useRef<Passage[]>([]);
  const index = useRef(0);
  const current = useRef<SpeechSynthesisUtterance | null>(null);
  const highlight = useRef<HTMLElement | null>(null);
  const speed = useRef(1);
  const candidates = useRef<(SpeechSynthesisVoice | null)[]>([]);
  const playing = state === "playing";
  const paused = state === "paused";

  function clearVoice() {
    const pending = current.current;
    current.current = null;
    if (pending) window.speechSynthesis.cancel();
    highlight.current?.classList.remove("narrating");
    highlight.current = null;
  }

  useEffect(() => {
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
      setState("unavailable");
      return;
    }
    function leave() {
      clearVoice();
      setState("idle");
    }
    window.addEventListener("pagehide", leave);
    return () => {
      window.removeEventListener("pagehide", leave);
      clearVoice();
    };
  }, []);

  function stop(next: Playback = "idle") {
    clearVoice();
    queue.current = [];
    setState(next);
  }

  function speak() {
    const part = queue.current[index.current];
    if (!part) return stop(index.current ? "idle" : "error");
    const selected = candidates.current[0];
    const voice = new SpeechSynthesisUtterance(part.text);
    let started = false;
    current.current = voice;
    voice.lang = selected?.lang ?? speechLanguage[locale];
    if (selected) voice.voice = selected;

    function retry() {
      if (current.current !== voice) return;
      if (started || candidates.current.length < 2) return stop("error");
      candidates.current.shift();
      current.current = null;
      speak();
    }

    voice.rate = speed.current;
    voice.onstart = () => {
      if (current.current !== voice) return;
      started = true;
      highlight.current?.classList.remove("narrating");
      highlight.current = part.element;
      part.element.classList.add("narrating");
      setProgress((index.current + 1) / queue.current.length);
    };
    voice.onend = () => {
      if (current.current !== voice) return;
      // Some engines finish immediately when they cannot load a voice.
      if (!started) return retry();
      current.current = null;
      index.current++;
      speak();
    };
    voice.onerror = retry;
    try {
      window.speechSynthesis.speak(voice);
    } catch {
      retry();
    }
  }

  function toggle() {
    if (playing) {
      window.speechSynthesis.pause();
      setState("paused");
    } else if (paused) {
      window.speechSynthesis.resume();
      setState("playing");
    } else {
      try {
        const synth = window.speechSynthesis;
        candidates.current = narrationVoices(synth.getVoices(), locale);
        queue.current = passages(locale);
        index.current = 0;
        setProgress(0);
        setState("playing");
        if (synth.paused) synth.resume();
        speak();
      } catch {
        stop("error");
      }
    }
  }

  if (state === "unavailable") return <span role="status">{t("Read aloud is unavailable in this browser.")}</span>;
  return (
    <div className="narration">
      <button className="speech-toggle" type="button" onClick={toggle}>
        <svg width="15" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d={playing ? "M3 2h4v12H3zm6 0h4v12H9z" : "M3 1l11 7-11 7z"} />
        </svg>
        {t(playing ? "Pause" : paused ? "Resume" : "Read aloud")}
      </button>
      {(playing || paused) && <>
        <button type="button" className="speech-stop" aria-label={t("Stop")} title={t("Stop")} onClick={() => stop()}>
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><rect width="12" height="12" rx="1" fill="currentColor"/></svg>
        </button>
        <progress max={1} value={progress} aria-label={t("Reading progress")} />
      </>}
      <select aria-label={t("Reading speed")} title={t("Reading speed")} value={rate} onChange={event => {
        speed.current = Number(event.currentTarget.value);
        setRate(speed.current);
      }}>
        {[0.75, 1, 1.25, 1.5, 2].map(value => <option key={value} value={value}>{value}×</option>)}
      </select>
      {state === "error" && <span role="status">{t("Could not start the voice. Check your browser’s speech settings.")}</span>}
    </div>
  );
}
