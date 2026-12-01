
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function BookingFinder() {
  const router = useRouter();

  const [location, setLocation] = useState("Steinberg am See");
  const [guestType, setGuestType] = useState("Chalet-Gast");

  const locations = [
    {
      name: "Steinberg am See",
      subtitle: "Wellness am See",
      icon: "⌂",
    },
    {
      name: "Marktredwitz",
      subtitle: "Individuelle Behandlungen",
      icon: "✦",
    },
  ];

  const guests = [
    {
      name: "Chalet-Gast",
      subtitle: "Gast in unserer Ferienanlage",
      icon: "⌂",
    },
    {
      name: "Externer Gast",
      subtitle: "Besuch für eine Behandlung",
      icon: "♡",
    },
  ];

  const isSteinberg = location === "Steinberg am See";

  function handleFind() {
    if (isSteinberg) {
      router.push("/retreats/steinberg-am-see");
    } else {
      router.push("/retreats/marktredwitz");
    }
  }

  const optionClass = (selected: boolean) =>
    `relative flex min-h-[76px] items-center gap-3 rounded-xl border px-3 py-3 text-left transition-all duration-300 sm:px-4 ${
      selected
        ? "border-[#76551F] bg-white shadow-[0_5px_20px_rgba(70,51,31,0.10)]"
        : "border-[#76551F]/20 bg-[#F5F0E7] hover:border-[#76551F]/60 hover:bg-white"
    }`;

  return (
    <section
      id="booking"
      className="relative w-full overflow-hidden bg-[#F5F0E7] py-10 sm:py-14"
    >
      {/* Decorative background details */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border border-[#76551F]/20"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-5 -top-12 h-48 w-48 rounded-full border border-[#76551F]/20"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-20 h-64 w-64 rounded-full border border-[#76551F]/15"
      />

      {/* Main content */}
      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="relative overflow-hidden rounded-2xl border border-[#76551F]/20 bg-[#F5F0E7] p-5 sm:p-7 lg:p-9">

          {/* Subtle decorative accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-[#76551F]/[0.06] to-transparent"
          />

          <div className="relative">
            {/* Header */}
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <div className="mb-2 flex items-center gap-2">
                  <span className="h-px w-6 bg-[#76551F]" />

                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#76551F]">
                    Ihre Wellness-Reise
                  </p>
                </div>

                <h2 className="font-serif text-2xl text-[#46331F] sm:text-3xl">
                  Wohin dürfen wir Sie begleiten?
                </h2>

                <p className="mt-2 max-w-lg text-xs leading-5 text-[#46331F]/75 sm:text-sm">
                  Wählen Sie Ihren Standort und Ihre Gästekategorie, um Ihr
                  persönliches Ayurveda-Erlebnis zu entdecken.
                </p>
              </div>
            </div>

            {/* Selection area */}
            <div
              className={`mt-6 grid gap-6 ${
                isSteinberg ? "md:grid-cols-2" : "md:grid-cols-1"
              }`}
            >
              {/* Location */}
              <div>
                <div className="mb-3 flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-[#46331F] text-[10px] font-semibold text-[#F5F0E7]">
                    01
                  </span>

                  <h3 className="text-xs font-semibold text-[#46331F]">
                    Wählen Sie Ihren Standort
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {locations.map((place) => {
                    const selected = location === place.name;

                    return (
                      <button
                        key={place.name}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setLocation(place.name)}
                        className={optionClass(selected)}
                      >
                        <span
                          className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg font-serif text-xl ${
                            selected
                              ? "bg-[#76551F]/10 text-[#76551F]"
                              : "bg-[#76551F]/10 text-[#46331F]"
                          }`}
                        >
                          {place.icon}
                        </span>

                        <span className="min-w-0">
                          <span className="block text-xs font-semibold leading-4 text-[#46331F]">
                            {place.name}
                          </span>

                          <span className="mt-1 block text-[10px] text-[#46331F]/65">
                            {place.subtitle}
                          </span>
                        </span>

                        {selected && (
                          <span className="absolute right-2 top-2 text-[10px] text-[#76551F]">
                            ✓
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Guest type - Only visible for Steinberg am See */}
              {isSteinberg && (
                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-[#46331F] text-[10px] font-semibold text-[#F5F0E7]">
                      02
                    </span>

                    <h3 className="text-xs font-semibold text-[#46331F]">
                      Ihre Gästekategorie
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {guests.map((guest) => {
                      const selected = guestType === guest.name;

                      return (
                        <button
                          key={guest.name}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => setGuestType(guest.name)}
                          className={optionClass(selected)}
                        >
                          <span
                            className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg font-serif text-xl ${
                              selected
                                ? "bg-[#76551F]/10 text-[#76551F]"
                                : "bg-[#76551F]/10 text-[#46331F]"
                            }`}
                          >
                            {guest.icon}
                          </span>

                          <span className="min-w-0">
                            <span className="block text-xs font-semibold text-[#46331F]">
                              {guest.name}
                            </span>

                            <span className="mt-1 block text-[10px] text-[#46331F]/65">
                              {guest.subtitle}
                            </span>
                          </span>

                          {selected && (
                            <span className="absolute right-2 top-2 text-[10px] text-[#76551F]">
                              ✓
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom action */}
            <div className="mt-6 flex flex-col gap-3 border-t border-[#76551F]/20 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[11px] text-[#46331F]">
                <span className="font-semibold text-[#46331F]">
                  {location}
                </span>

                {isSteinberg && (
                  <>
                    <span className="mx-2 text-[#76551F]">|</span>
                    {guestType}
                  </>
                )}
              </p>

              <button
                type="button"
                onClick={handleFind}
                className="group inline-flex min-h-11 items-center justify-center gap-4 rounded-full bg-[#46331F] px-6 py-3 text-xs font-semibold text-[#F5F0E7] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#76551F]"
              >
                Mein Ayurveda-Erlebnis finden

                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
