
const retreatCategories = [
  {
    number: "01",
    title: "Retreats in Deutschland",
    description: "Mini-Retreats im Chalet · Retreats in ganz Deutschland",
    href: "#germany",
    accent: "Deutschland",
  },
  {
    number: "02",
    title: "Retreats & Panchakarma in Sri Lanka",
    description: "Panchakarma · von uns organisierte Retreats",
    href: "#sri-lanka",
    accent: "Sri Lanka",
  },
];

export default function RetreatsHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#F5F0E7] text-[#46331F]">
      {/* Hintergrundbild */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-30 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://okdasvnzxootmbzyicrq.supabase.co/storage/v1/object/public/Booking-Images/IMages/chalets.webp')",
        }}
      />

      {/* Warmer cremefarbener Farbverlauf */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20"
        style={{
          background:
            "linear-gradient(90deg, #F5F0E7 0%, rgba(245,240,231,0.98) 20%, rgba(245,240,231,0.94) 40%, rgba(245,240,231,0.78) 58%, rgba(245,240,231,0.30) 80%, rgba(245,240,231,0.12) 100%)",
        }}
      />

      {/* Cremefarbener Verlauf am unteren Rand */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-[#F5F0E7] via-[#F5F0E7]/80 to-transparent"
      />

      {/* Dekorative Details */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-40 -z-10 h-[520px] w-[520px] rounded-full border border-[#76551F]/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-28 -z-10 h-[400px] w-[400px] rounded-full border border-dashed border-[#D8BC83]/40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-36 -left-28 -z-10 h-[400px] w-[400px] rounded-full bg-[#D8BC83]/15 blur-3xl"
      />

      {/* Hero-Inhalt */}
      <div className="relative mx-auto max-w-7xl px-5 pb-12 pt-16 sm:px-8 sm:pt-24 lg:pb-16 lg:pt-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          {/* Hauptinhalt */}
          <div className="relative z-10">
            {/* Kleine Überschrift */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#76551F]/20 bg-[#FAF7F0]/75 px-4 py-2 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#76551F]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#46331F]">
                Purana Ayurveda Retreats
              </span>
            </div>

            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.24em] text-[#76551F]">
              Deutschland · Sri Lanka
            </p>

            {/* Hauptüberschrift */}
            <h1 className="mt-4 max-w-3xl font-serif text-5xl font-normal leading-[1.08] tracking-tight text-[#46331F] sm:text-6xl lg:text-7xl">
              Eine Auszeit für
              <span className="mt-1 block italic text-[#76551F]">
                Körper und Geist.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-sm leading-7 text-[#665033]/90 sm:text-base sm:leading-8">
              Wählen Sie ein Retreat ganz in Ihrer Nähe in Deutschland oder
              reisen Sie nach Sri Lanka, um traditionelles Panchakarma oder
              eines unserer sorgfältig organisierten Retreats zu erleben.
              Entdecken Sie Raum, um zur Ruhe zu kommen, neue Kraft zu schöpfen
              und Ihr inneres Gleichgewicht wiederzufinden.
            </p>

            {/* Retreat-Highlight */}
            <div className="mt-8 flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#D8BC83]/70 bg-[#D8BC83]/20">
                <span className="h-2 w-2 rounded-full bg-[#76551F]" />
              </div>

              <div>
                <p className="font-serif text-xl text-[#46331F] sm:text-2xl">
                  Zwei Reiseziele
                </p>
                <p className="mt-1 text-xs text-[#76664F]">
                  Ein Weg zu mehr Wohlbefinden.
                </p>
              </div>
            </div>

            {/* Schaltflächen zu den Reisezielen */}
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href="#germany"
                className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#46331F] px-7 py-4 text-sm font-semibold text-[#F5F0E7] shadow-lg shadow-[#46331F]/15 transition-all hover:-translate-y-0.5 hover:bg-[#76551F]"
              >
                Deutschland entdecken
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>

              <a
                href="#sri-lanka"
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-[#46331F]/30 bg-[#FAF7F0]/65 px-7 py-4 text-sm font-semibold text-[#46331F] backdrop-blur-sm transition-all hover:border-[#46331F] hover:bg-[#EDE3D2]"
              >
                Sri Lanka entdecken
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          {/* Infokarte zu den Reisezielen */}
          <div className="relative hidden lg:block">
            <div className="relative ml-auto max-w-[390px] overflow-hidden rounded-[28px] border border-[#F5F0E7]/30 bg-[#46331F]/90 p-8 text-[#F5F0E7] shadow-[0_20px_70px_rgba(70,51,31,0.20)] backdrop-blur-md">
              <div
                aria-hidden="true"
                className="absolute -right-16 -top-16 h-52 w-52 rounded-full border border-[#D8BC83]/25"
              />
              <div
                aria-hidden="true"
                className="absolute -right-8 -top-8 h-36 w-36 rounded-full border border-[#D8BC83]/25"
              />

              <div className="relative">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D8BC83]">
                  Finden Sie Ihr Retreat
                </p>

                <h2 className="mt-5 max-w-xs font-serif text-3xl font-normal leading-tight sm:text-4xl text-[#D8BC83]">
                  Ein neuer Weg, zu sich selbst zu finden.
                </h2>

                <p className="mt-4 text-sm leading-7 text-[#F5F0E7]/75">
                  Von erholsamen Auszeiten in Deutschland bis hin zu
                  traditionellen Ayurveda-Erlebnissen in Sri Lanka – finden Sie
                  den Ort, der sich für Sie richtig anfühlt.
                </p>

                <div className="my-7 h-px bg-[#F5F0E7]/20" />

                <div className="space-y-5">
                  <a
                    href="#germany"
                    className="group flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-[#D8BC83]">
                        01 · Deutschland
                      </p>
                      <p className="mt-1 font-serif text-xl">
                        Retreats ganz in Ihrer Nähe
                      </p>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D8BC83]/40 text-[#D8BC83] transition-all group-hover:bg-[#D8BC83] group-hover:text-[#46331F]">
                      ↗
                    </span>
                  </a>

                  <div className="h-px bg-[#F5F0E7]/15" />

                  <a
                    href="#sri-lanka"
                    className="group flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-[#D8BC83]">
                        02 · Sri Lanka
                      </p>
                      <p className="mt-1 font-serif text-xl">
                        Panchakarma & Retreats
                      </p>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D8BC83]/40 text-[#D8BC83] transition-all group-hover:bg-[#D8BC83] group-hover:text-[#46331F]">
                      ↗
                    </span>
                  </a>
                </div>

                <div className="mt-8 flex items-center gap-3 border-t border-[#F5F0E7]/20 pt-6">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D8BC83]" />
                  <p className="text-xs tracking-wide text-[#F5F0E7]/65">
                    Tradition · Achtsamkeit · Wohlbefinden
                  </p>
                </div>
              </div>
            </div>

            {/* Dekorativer Akzent */}
            <div
              aria-hidden="true"
              className="absolute -bottom-6 -left-6 -z-10 h-28 w-28 rounded-bl-[60px] border-b border-l border-[#76551F]/50"
            />
          </div>
        </div>

        {/* Links zu den Reisezielen */}
        <div className="relative z-10 mt-16 grid gap-4 border-t border-[#46331F]/15 pt-8 sm:mt-20 sm:grid-cols-2 sm:pt-10">
          {retreatCategories.map((category) => (
            <a
              key={category.number}
              href={category.href}
              className="group rounded-2xl border border-[#D8BC83]/70 bg-[#FAF7F0]/80 p-5 shadow-[0_8px_30px_rgba(70,51,31,0.05)] backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-[#76551F]/50 hover:bg-[#FAF7F0] sm:p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs tracking-[0.2em] text-[#76551F]">
                    {category.number}
                  </span>

                  <h2 className="mt-3 font-serif text-xl leading-snug text-[#46331F] transition-colors group-hover:text-[#76551F] sm:text-2xl">
                    {category.title}
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-[#76664F]">
                    {category.description}
                  </p>
                </div>

                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#76551F]/25 text-lg text-[#76551F] transition duration-300 group-hover:border-[#46331F] group-hover:bg-[#46331F] group-hover:text-[#F5F0E7]">
                  ↗
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Akzent am unteren Rand */}
      <div className="relative h-1 bg-gradient-to-r from-[#46331F] via-[#76551F] to-[#D8BC83]" />
    </section>
  );
}
