
"use client";

import { useCallback, useEffect, useState } from "react";

const SESSION_KEY = "purana-dosha-popup-seen";
const QUIZ_URL = "/en/dosha-quiz";

export default function DoshaQuizPopup() {
  const [isOpen, setIsOpen] = useState(false);

  const closePopup = useCallback(() => {
    setIsOpen(false);

    try {
      sessionStorage.setItem(SESSION_KEY, "true");
    } catch {
      // The popup can still close when browser storage is unavailable.
    }
  }, []);

  useEffect(() => {
    let opened = false;

    try {
      if (sessionStorage.getItem(SESSION_KEY) === "true") return;
    } catch {
      // Continue without session storage.
    }

    const handleScroll = () => {
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      if (scrollableHeight <= 0) return;

      const scrollPercentage =
        (window.scrollY / scrollableHeight) * 100;

      if (scrollPercentage >= 50) openPopup();
    };

    const openPopup = () => {
      if (opened) return;

      opened = true;
      setIsOpen(true);

      window.removeEventListener("scroll", handleScroll);
    };

    const timer = setTimeout(openPopup, 10000);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closePopup();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closePopup]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-[#46331F]/75 px-4 py-6 backdrop-blur-[3px] sm:px-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) closePopup();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="dosha-popup-title"
        aria-describedby="dosha-popup-description"
        className="relative grid w-full max-w-[760px] overflow-hidden rounded-[28px] border border-[#D8BC83]/40 bg-[#FAF7F0] shadow-2xl shadow-black/25 sm:grid-cols-[0.88fr_1.12fr]"
      >
        {/* Close button */}
        <button
          type="button"
          onClick={closePopup}
          aria-label="Einladung zum Dosha-Quiz schließen"
          className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#E3D8C5] bg-[#FAF7F0] text-[#46331F] transition hover:rotate-90 hover:bg-[#EDE3D2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#76551F] sm:right-4 sm:top-4"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            className="h-4 w-4"
          >
            <path
              d="m6 6 12 12M18 6 6 18"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </button>

        {/* Decorative brand panel */}
        <div className="relative flex min-h-[190px] flex-col justify-between overflow-hidden bg-[#46331F] p-6 text-[#F5F0E7] sm:min-h-[350px] sm:p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full border border-[#D8BC83]/35"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-5 top-5 h-36 w-36 rounded-full border border-[#F5F0E7]/15"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full border border-[#D8BC83]/25"
          />

          <div className="relative">
            <span className="text-[10px] font-semibold uppercase tracking-[0.23em] text-[#D8BC83] sm:text-xs">
              Purana Ayurveda
            </span>

            <div className="mt-5 flex h-12 w-12 items-center justify-center rounded-full border border-[#D8BC83]/60 text-[#D8BC83]">
              <svg
                aria-hidden="true"
                viewBox="0 0 32 32"
                fill="none"
                className="h-7 w-7"
              >
                <path
                  d="M16 26V13M16 20C9 20 6 16 6 10c7 0 10 4 10 10ZM16 16c0-7 4-10 10-10 0 7-4 10-10 10Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M10 27h12"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>

          <div className="relative mt-8 sm:mt-10">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D8BC83]">
              Vata · Pitta · Kapha
            </p>

            <h2 className="mt-3 max-w-[260px] font-[var(--font-heading)] text-3xl font-normal leading-[1.12] text-[#F5F0E7] sm:text-4xl">
              Entdecken Sie Ihre innere Natur.
            </h2>

            <p className="mt-3 max-w-[260px] text-sm leading-6 text-[#F5F0E7]/75">
              Ein Moment der Selbsterkenntnis, inspiriert vom Ayurveda.
            </p>
          </div>

          <span className="relative mt-6 hidden text-[10px] uppercase tracking-[0.18em] text-[#F5F0E7]/55 sm:block">
            Ihre Reise zu mehr Wohlbefinden beginnt hier
          </span>
        </div>

        {/* Invitation panel */}
        <div className="flex flex-col justify-center p-6 pt-16 sm:p-9 sm:pt-12">
          <div className="mb-5 flex items-center gap-2">
            <span className="h-px w-6 bg-[#76551F]" />
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#76551F]">
              Kostenlos · 2 Minuten · Ohne Anmeldung
            </p>
          </div>

          <h2
            id="dosha-popup-title"
            className="max-w-sm font-[var(--font-heading)] text-3xl font-normal leading-[1.15] text-[#46331F] sm:text-[2.55rem]"
          >
            Entdecken Sie Ihre ayurvedische Konstitution
          </h2>

          <p
            id="dosha-popup-description"
            className="mt-4 text-sm leading-7 text-[#76664F]"
          >
            Beantworten Sie 8 kurze Fragen und erhalten Sie eine erste
            Einschätzung Ihres ayurvedischen Konstitutionstyps – ganz ohne
            E-Mail-Adresse oder Benutzerkonto.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {[
              { name: "Vata", tone: "bg-[#F5F0E7]" },
              { name: "Pitta", tone: "bg-[#EDE3D2]" },
              { name: "Kapha", tone: "bg-[#D8BC83]/35" },
            ].map((item) => (
              <span
                key={item.name}
                className={`rounded-full border border-[#D8BC83]/70 ${item.tone} px-3 py-1.5 text-xs font-medium text-[#46331F]`}
              >
                {item.name}
              </span>
            ))}
          </div>

          <a
            href={QUIZ_URL}
            onClick={() => {
              try {
                sessionStorage.setItem(SESSION_KEY, "true");
              } catch {
                // Navigation should still work without storage.
              }
            }}
            className="mt-7 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-[#46331F] px-6 py-4 text-center text-sm font-semibold text-[#F5F0E7] transition hover:-translate-y-0.5 hover:bg-[#76551F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8BC83] focus-visible:ring-offset-2"
          >
            Kostenloses Quiz starten
            <span aria-hidden="true">→</span>
          </a>

          <button
            type="button"
            onClick={closePopup}
            className="mx-auto mt-5 rounded-sm border-b border-transparent pb-0.5 text-xs text-[#76664F] transition hover:border-[#76551F] hover:text-[#76551F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#76551F]"
          >
            Vielleicht später
          </button>

          <p className="mt-5 text-center text-[10px] leading-5 text-[#76664F]">
            Ein sanfter Einstieg in die Selbsterkenntnis – keine medizinische
            Diagnose.
          </p>
        </div>
      </section>
    </div>
  );
}
