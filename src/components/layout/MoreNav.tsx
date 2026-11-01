"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ta } from "@/lib/i18n/ta";
import type { NavItem } from "@/lib/types";

const PANEL_WIDTH = 260;

/**
 * "மேலும்" tab at the end of the category bar. Opens a small list of the remaining categories.
 * The list is positioned from the button so the bar can keep its own overflow handling.
 */
export function MoreNav({ items, active }: { items: NavItem[]; active?: string }) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ top: 0, left: 0 });
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const isActive = items.some((i) => i.slug === active);

  const toggle = () => {
    if (open) return setOpen(false);
    const rect = buttonRef.current?.getBoundingClientRect();
    if (rect) {
      setPos({
        top: rect.bottom,
        left: Math.max(8, Math.min(rect.left + rect.width / 2 - PANEL_WIDTH / 2, window.innerWidth - PANEL_WIDTH - 8)),
      });
    }
    setOpen(true);
  };

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    window.addEventListener("scroll", close, { passive: true });
    window.addEventListener("resize", close);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
      window.removeEventListener("scroll", close);
      window.removeEventListener("resize", close);
    };
  }, [open]);

  return (
    <div ref={rootRef}>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="more-categories"
        onClick={toggle}
        className={`flex cursor-pointer items-center gap-1.5 whitespace-nowrap border-b-[3px] border-transparent px-3 pb-2 pt-3.5 xl:px-4 ${
          isActive || open ? "text-flame-text" : ""
        }`}
      >
        {ta.site.more}
        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform ${open ? "rotate-180" : ""}`}>
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      {open && (
        <ul
          id="more-categories"
          style={{ top: pos.top, left: pos.left, width: PANEL_WIDTH }}
          className="fixed z-40 animate-fade-up border border-line bg-page py-1.5 text-left shadow-[0_8px_24px_rgba(31,41,55,0.18)]"
        >
          {items.map((item) => (
            <li key={item.slug}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={item.slug === active ? "page" : undefined}
                className={`block px-4 py-2.5 text-base font-semibold hover:bg-wash ${
                  item.slug === active ? "text-flame-text" : ""
                }`}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
