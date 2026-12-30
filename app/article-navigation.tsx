"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// Both columns stay open on desktop. Narrow screens keep their triggers
// next to one another below the language selector.
export function ReaderPanel({ side, title, children }: {
  side: "left" | "right"; title: string; children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const id = "reader-" + side;
  useEffect(() => {
    if (!open) return;
    function closeOutside(event: Event) {
      if (!panel.current?.contains(event.target as Node)) setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    }
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <aside className={`reader-panel reader-${side}`} ref={panel} aria-label={title}>
      <button type="button" aria-controls={id} aria-expanded={open} ref={trigger} onClick={() => setOpen(!open)}>
        {title} <span aria-hidden="true">{open ? "▴" : "▾"}</span>
      </button>
      <div className="reader-panel-body" id={id} onClick={event => {
        if ((event.target as Element).closest("a")) setOpen(false);
      }}>
        {children}
      </div>
    </aside>
  );
}

export function Contents({ headings, title }: { headings: string[]; title: string }) {
  const [active, setActive] = useState(-1);
  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    // Keep the active link visible on shorter screens without moving the article.
    const panel = nav.current?.closest<HTMLElement>(".reader-panel-body");
    if (!panel || !panel.clientHeight) return;
    const link = nav.current?.querySelector('[aria-current="location"]');
    if (!link) {
      panel.scrollTop = 0;
      return;
    }
    const bounds = panel.getBoundingClientRect();
    const item = link.getBoundingClientRect();
    if (item.bottom > bounds.bottom) panel.scrollTop += item.bottom - bounds.bottom + 6;
    if (item.top < bounds.top) panel.scrollTop -= bounds.top - item.top + 6;
  }, [active]);
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll(".article-prose h2"));
    let frame = 0;
    function update() {
      frame = 0;
      const line = (document.querySelector(".reader-tools")?.getBoundingClientRect().bottom ?? 120) + 32;
      let current = -1;
      for (const heading of sections) {
        if (heading.getBoundingClientRect().top > line) break;
        current++;
      }
      setActive(current);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  return (
    <nav aria-label={title} className="reader-contents" ref={nav}>
      <h2>{title}</h2>
      {headings.map((text, i) => <a key={text} href={`#section-${i}`} aria-current={active === i ? "location" : undefined}>{text}</a>)}
    </nav>
  );
}
