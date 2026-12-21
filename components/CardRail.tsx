"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// A horizontal row of cards with previous / next buttons.
// The cards themselves are rendered on the server and passed in as children.
export default function CardRail({
  heading,
  children,
}: {
  heading: ReactNode;
  children: ReactNode;
}) {
  const listRef = useRef<HTMLUListElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const update = () => {
      setCanPrev(list.scrollLeft > 4);
      setCanNext(list.scrollLeft + list.clientWidth < list.scrollWidth - 4);
    };
    // Re-check when the user scrolls, when the rail or any card changes
    // size (fonts loading, window resizing), and when the cards change
    // (picking another day or filter keeps this component mounted).
    const resize = new ResizeObserver(update);
    const watchCards = () => {
      resize.disconnect();
      resize.observe(list);
      list.querySelectorAll(":scope > li").forEach((li) => resize.observe(li));
      update();
    };
    const mutation = new MutationObserver(watchCards);
    mutation.observe(list, { childList: true });
    list.addEventListener("scroll", update, { passive: true });
    watchCards();
    return () => {
      list.removeEventListener("scroll", update);
      resize.disconnect();
      mutation.disconnect();
    };
  }, []);

  function scroll(direction: 1 | -1) {
    const list = listRef.current;
    if (!list) return;
    const card = list.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 16 : 300;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollBy({ left: direction * step, behavior: reduce ? "auto" : "smooth" });
  }

  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between gap-4">
        {heading}
        <div className="flex gap-2">
          <ArrowButton label="Earlier classes" disabled={!canPrev} onClick={() => scroll(-1)}>
            ←
          </ArrowButton>
          <ArrowButton label="Later classes" disabled={!canNext} onClick={() => scroll(1)}>
            →
          </ArrowButton>
        </div>
      </div>
      <ul
        ref={listRef}
        className="-mx-6 mt-4 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 [scrollbar-width:none] sm:mx-0 sm:scroll-px-0 sm:px-0"
      >
        {children}
      </ul>
    </div>
  );
}

function ArrowButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className="grid size-10 place-items-center rounded-full bg-forest text-lg text-card transition-opacity hover:opacity-90 disabled:bg-card disabled:text-muted disabled:opacity-60"
    >
      {children}
    </button>
  );
}
