
export default function RetreatContact() {
  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden bg-[#F5F0E7] px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="relative isolate overflow-hidden rounded-[30px] bg-[#46331F] shadow-[0_24px_70px_rgba(70,51,31,0.18)]">
          {/* Hintergrundfotografie */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-20 bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://okdasvnzxootmbzyicrq.supabase.co/storage/v1/object/public/Booking-Images/Steinberg/DSC_7209_auswahl.jpg')",
            }}
          />

          {/* Warme fotografische Überlagerung */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-r from-[#302216]/95 via-[#46331F]/85 to-[#46331F]/55"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-t from-[#302216]/50 via-transparent to-transparent"
          />

          {/* Dekorative Ringe */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 -top-36 h-[480px] w-[480px] rounded-full border border-[#F5F0E7]/15"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-20 h-[350px] w-[350px] rounded-full border border-dashed border-[#D8BC83]/30"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 left-[35%] h-72 w-72 rounded-full bg-[#76551F]/35 blur-3xl"
          />

          <div className="relative grid gap-12 p-7 sm:p-10 md:grid-cols-[1fr_auto] md:items-center md:gap-14 md:p-14 lg:p-20">
            {/* Haupttext */}
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-3 rounded-full border border-[#F5F0E7]/20 bg-white/10 px-4 py-2 backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D8BC83]" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F5F0E7]">
                  Planen Sie Ihr Retreat mit uns
                </span>
              </div>

              <p className="mt-9 font-serif text-lg italic text-[#D8BC83]">
                Ihre Reise beginnt mit einem persönlichen Gespräch.
              </p>

              <h2 className="mt-3 max-w-xl font-serif text-4xl leading-[1.12] tracking-tight text-[#F5F0E7] sm:text-5xl lg:text-6xl">
                Sie sind noch unsicher, welches Retreat
                <span className="mt-2 block italic text-[#D8BC83]">
                  am besten zu Ihnen passt?
                </span>
              </h2>

              <p className="mt-7 max-w-lg text-sm leading-8 text-[#F5F0E7]/80 sm:text-base">
                Jede Reise zu mehr Wohlbefinden ist einzigartig. Erzählen Sie
                uns von Ihren Wünschen und Vorstellungen. Unser Team unterstützt
                Sie dabei, das Retreat zu finden, das am besten zu Ihren
                Interessen und Bedürfnissen passt.
              </p>

              {/* Persönliche Beratung */}
              <div className="mt-9 flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#D8BC83]/40 bg-[#D8BC83]/10">
                  <span className="h-2 w-2 rounded-full bg-[#D8BC83]" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#F5F0E7]">
                    Persönliche Beratung durch unser Team
                  </p>
                  <p className="mt-1 text-xs text-[#F5F0E7]/60">
                    Wir helfen Ihnen, das passende Erlebnis zu finden.
                  </p>
                </div>
              </div>
            </div>

            {/* Kontaktkarte */}
            <div className="relative w-full rounded-[24px] border border-[#D8BC83]/30 bg-[#FAF7F0]/95 p-6 text-[#46331F] shadow-2xl backdrop-blur-xl sm:p-8 md:w-[280px] lg:w-[310px]">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#76551F]">
                  Kontakt aufnehmen
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EDE3D2] text-lg text-[#76551F]">
                  ↗
                </span>
              </div>

              <h3 className="mt-5 font-serif text-2xl leading-snug text-[#46331F]">
                Gemeinsam finden wir Ihr
                <span className="block italic text-[#76551F]">
                  perfektes Retreat.
                </span>
              </h3>

              <p className="mt-3 text-xs leading-6 text-[#76664F]">
                Wählen Sie, wie Sie mit uns in Kontakt treten möchten.
              </p>

              <div className="my-6 h-px bg-[#D8BC83]/50" />

              <div className="space-y-3">
                <a
                  href="https://wa.me/+491759479619"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-12 w-full items-center justify-between gap-3 rounded-full bg-[#46331F] px-5 py-4 text-sm font-semibold text-[#F5F0E7] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#76551F] hover:shadow-lg"
                >
                  <span>Per WhatsApp schreiben</span>
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    ↗
                  </span>
                </a>

                <a
                  href="/contact"
                  className="group flex min-h-12 w-full items-center justify-between gap-3 rounded-full border border-[#76551F]/25 px-5 py-4 text-sm font-semibold text-[#46331F] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#76551F] hover:bg-[#EDE3D2]/70"
                >
                  <span>E-Mail senden</span>
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </a>
              </div>

              <p className="mt-6 text-center text-[10px] leading-5 text-[#76664F]">
                Wir freuen uns darauf, von Ihnen zu hören.
              </p>

              <div className="absolute -bottom-1 left-8 right-8 h-1 rounded-full bg-gradient-to-r from-[#46331F] via-[#D8BC83] to-[#76551F]" />
            </div>
          </div>

          {/* Akzent am unteren Rand */}
          <div className="relative h-1 bg-gradient-to-r from-[#46331F] via-[#D8BC83] to-[#76551F]" />
        </div>
      </div>
    </section>
  );
}
