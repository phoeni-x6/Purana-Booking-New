
const practitioners = [
  {
    name: "Lakshani Perera",
    role: "Ayurveda-Gesundheitsberaterin · Gründerin von Purana Ayurveda",
    description:
      "Zertifizierte Ayurveda-Ernährungsberaterin mit Wurzeln in der traditionellen Ayurveda-Lehre ihrer srilankischen Familie. Sprachen: Deutsch und Englisch.",
    price: "€45",
    button: "Termin mit Lakshani buchen",
    image:
      "https://okdasvnzxootmbzyicrq.supabase.co/storage/v1/object/public/Booking-Images/IMages/founder.webp",
    photoColor: "bg-[#EDE3D2]",
    featured: true,
    language: "Deutsch und Englisch",
  },
];

const topics = [
  "Ihre ayurvedische Konstitution",
  "Prävention und Wohlbefinden",
  "Ernährung und tägliche Routinen",
];

export default function ConsultationSection() {
  return (
    <section
      id="consultation"
      className="relative isolate overflow-hidden bg-[#F5F0E7] text-[#46331F]"
    >
      {/* Dekorativer Hintergrund */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 h-[520px] w-[520px] rounded-full border border-[#76551F]/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-28 h-[360px] w-[360px] rounded-full border border-dashed border-[#D8BC83]/30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-20 h-[400px] w-[400px] rounded-full bg-[#EDE3D2]/60 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        {/* Abschnittsüberschrift */}
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-3 rounded-full border border-[#76551F]/15 bg-[#FAF7F0]/80 px-4 py-2 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#76551F]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#76551F] sm:text-xs">
                Persönliche Online-Beratungen
              </span>
            </div>

            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-[#8A7658]">
              Traditionelles Wissen · Individuelle Betreuung · Wohlbefinden im Alltag
            </p>

            <h2 className="mt-4 font-serif text-4xl leading-[1.12] tracking-tight text-[#46331F] sm:text-5xl lg:text-6xl">
              Verstehen Sie, was Ihr Körper braucht.
              <span className="mt-2 block italic text-[#76551F]">
                Beginnen Sie mit einem Gespräch.
              </span>
            </h2>

            <p className="mt-7 max-w-2xl text-sm leading-8 text-[#76664F] sm:text-base">
              Entdecken Sie einen vom Ayurveda inspirierten Weg zu mehr
              Wohlbefinden. In einer persönlichen Videoberatung erfahren
              Sie mehr über Ihre Konstitution, Ihre Ernährung und Ihre
              täglichen Gewohnheiten – und erhalten praktische erste
              Schritte, die sich gut in Ihren Alltag integrieren lassen.
            </p>

            {/* Beratungsthemen */}
            <div className="mt-8 flex flex-wrap gap-2.5">
              {topics.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-2 rounded-full border border-[#D8BC83]/60 bg-[#FAF7F0]/85 px-4 py-2.5 text-xs font-medium text-[#46331F] shadow-sm sm:text-sm"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#76551F]" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Informationsbereich zur Beratung */}
          <div className="relative overflow-hidden rounded-[26px] border border-[#D8BC83]/60 bg-[#EDE3D2]/65 p-6 sm:p-8">
            <div
              aria-hidden="true"
              className="absolute -right-12 -top-16 h-48 w-48 rounded-full border border-[#76551F]/10"
            />
            <div
              aria-hidden="true"
              className="absolute -right-4 -top-8 h-32 w-32 rounded-full border border-dashed border-[#D8BC83]/40"
            />

            <div className="relative">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#46331F] text-lg text-[#D8BC83]">
                  <span className="h-2 w-2 rounded-full bg-[#D8BC83]" />
                </div>
                <div>
                  <p className="font-serif text-xl text-[#46331F]">
                    Individuell auf Sie abgestimmt
                  </p>
                  <p className="mt-1 text-xs text-[#76664F]">
                    Unterstützung, die zu Ihrem Alltag passt.
                  </p>
                </div>
              </div>

              <div className="my-6 h-px bg-[#D8BC83]/60" />

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FAF7F0] text-[#76551F]">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-5 w-5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    >
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 7v5l3 2" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#46331F]">
                      45-minütige Beratung
                    </p>
                    <p className="text-xs text-[#76664F]">
                      Ausreichend Zeit, um Ihre Anliegen zu besprechen.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FAF7F0] text-[#76551F]">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-5 w-5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    >
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="m8 5 8 14M16 5 8 19" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#46331F]">
                      Online-Videogespräch
                    </p>
                    <p className="text-xs text-[#76664F]">
                      Nehmen Sie von überall aus teil.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FAF7F0] text-[#76551F]">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-5 w-5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    >
                      <path d="M12 21s7-4 7-11V5l-7-2-7 2v5c0 7 7 11 7 11Z" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#46331F]">
                      Persönliche Begleitung
                    </p>
                    <p className="text-xs text-[#76664F]">
                      Praktische Empfehlungen für Ihren Alltag.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Vorstellung der Berater */}
        <div className="mb-8 mt-20 flex flex-col justify-between gap-4 sm:flex-row sm:items-end lg:mt-24">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#76551F]">
              Lernen Sie unsere Berater kennen
            </p>
            <h3 className="mt-3 font-serif text-3xl text-[#46331F] sm:text-4xl">
              Persönliche Beratung mit Herz und Erfahrung.
            </h3>
            <p className="mt-3 max-w-xl text-sm leading-7 text-[#76664F]">
              Wählen Sie die Fachperson und die Beratungssprache,
              mit denen Sie sich am wohlsten fühlen.
            </p>
          </div>

          <span className="hidden font-serif text-5xl italic text-[#D8BC83]/70 md:block">
            Purana
          </span>
        </div>

        {/* Beraterkarten */}
        <div className="grid gap-7 md:grid-cols-2">
          {practitioners.map((person) => {
            const contactUrl = `/contact?package=${encodeURIComponent(
              `Online-Beratung mit ${person.name}`
            )}`;

            return (
              <article
                key={person.name}
                className={`group relative flex flex-col overflow-hidden rounded-[28px] border bg-[#FAF7F0] shadow-[0_12px_40px_rgba(70,51,31,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(70,51,31,0.12)] ${
                  person.featured
                    ? "border-[#76551F]/40"
                    : "border-[#D8BC83]/60"
                }`}
              >
                {/* Oberer Akzent */}
                <div
                  className={`h-1.5 w-full ${
                    person.featured
                      ? "bg-gradient-to-r from-[#46331F] via-[#76551F] to-[#D8BC83]"
                      : "bg-gradient-to-r from-[#D8BC83] via-[#E9DFCC] to-[#76551F]"
                  }`}
                />

                {/* Profilbereich */}
                <div
                  className={`relative overflow-hidden p-6 sm:p-8 ${
                    person.featured
                      ? "bg-[#EDE3D2]/65"
                      : "bg-[#E9DFCC]/65"
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="absolute -right-12 -top-16 h-48 w-48 rounded-full border border-[#76551F]/10"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute -right-3 -top-7 h-32 w-32 rounded-full border border-dashed border-[#D8BC83]/40"
                  />

                  <div className="relative flex items-center gap-5">
                    {/* Profilbild */}
                    <div
                      className={`relative h-24 w-24 shrink-0 overflow-hidden rounded-[24px] border border-white/70 shadow-sm sm:h-28 sm:w-28 ${person.photoColor}`}
                    >
                      <img
                        src={person.image}
                        alt={person.name}
                        className="h-full w-full object-cover object-center"
                        loading="lazy"
                      />

                      <div className="pointer-events-none absolute inset-2 rounded-[18px] border border-white/60" />

                      <span className="absolute bottom-3 right-3 h-3 w-3 rounded-full border-2 border-white bg-[#76551F]" />
                    </div>

                    <div className="min-w-0 flex-1">
                      {person.featured ? (
                        <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-[#D8BC83]/30 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.15em] text-[#76551F]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#76551F]" />
                          Gründerin & Beraterin
                        </span>
                      ) : (
                        <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-[#76551F]/10 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.15em] text-[#76551F]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#76551F]" />
                          Ayurveda-Fachperson
                        </span>
                      )}

                      <h4 className="font-serif text-xl leading-tight text-[#46331F] sm:text-2xl">
                        {person.name}
                      </h4>

                      <p className="mt-2 text-xs leading-5 text-[#76664F]">
                        {person.role}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Karteninhalt */}
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <p className="text-sm leading-7 text-[#76664F]">
                    {person.description}
                  </p>

                  {/* Beratungssprache */}
                  <div className="mt-6 flex flex-wrap items-center gap-2 rounded-xl border border-[#D8BC83]/50 bg-white/50 px-4 py-3">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-4 w-4 shrink-0 text-[#76551F]"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    >
                      <circle cx="12" cy="12" r="9" />
                      <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
                    </svg>
                    <span className="text-xs text-[#76664F]">
                      Beratungssprache:
                    </span>
                    <span className="text-xs font-semibold text-[#46331F]">
                      {person.language}
                    </span>
                  </div>

                  {/* Preis */}
                  <div className="mt-auto pt-8">
                    <div className="mb-5 flex items-end justify-between gap-3">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8A7658]">
                          Ihre Beratung
                        </p>
                        <div className="mt-1 flex items-baseline gap-2">
                          <span className="font-serif text-4xl text-[#46331F]">
                            {person.price}
                          </span>
                          <span className="text-xs text-[#76664F]">
                            / 45 Min.
                          </span>
                        </div>
                      </div>

                      <a
                        href={contactUrl}
                        className="mb-1 text-xs font-semibold text-[#76551F] underline decoration-[#D8BC83] underline-offset-4 transition hover:text-[#46331F]"
                      >
                        Profil ansehen
                      </a>
                    </div>

                    <a
                      href={contactUrl}
                      className={`group/button flex w-full items-center justify-center gap-3 rounded-full px-5 py-4 text-center text-sm font-semibold transition duration-300 ${
                        person.featured
                          ? "bg-[#46331F] text-[#FAF7F0] hover:bg-[#76551F]"
                          : "border border-[#76551F]/40 bg-transparent text-[#46331F] hover:border-[#76551F] hover:bg-[#EDE3D2]/70"
                      }`}
                    >
                      {person.button}
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        className="h-4 w-4 transition-transform duration-300 group-hover/button:translate-x-1"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      >
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Rechtlicher Hinweis */}
        <div className="relative mt-10 overflow-hidden rounded-[24px] border border-[#D8BC83]/60 bg-[#EDE3D2]/65 p-6 sm:p-7">
          <div
            aria-hidden="true"
            className="absolute -right-10 -top-16 h-40 w-40 rounded-full border border-[#76551F]/10"
          />

          <div className="relative flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#46331F] text-[#D8BC83]">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-5 w-5"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 11v5M12 7h.01" />
              </svg>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-[#46331F]">
                Ein wichtiger Hinweis zu Ihrer Beratung
              </h4>
              <p className="mt-2 max-w-4xl text-xs leading-7 text-[#76664F] sm:text-sm">
                Diese Beratungen bieten ayurvedische Empfehlungen zu
                Gesundheitsvorsorge, Ernährung und täglichen Routinen.
                Sie stellen keine medizinische Diagnose oder Behandlung
                dar und ersetzen nicht die Beratung durch Ihre Ärztin
                oder Ihren Arzt.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Dekorativer Markenabschluss */}
      <div className="relative h-1.5 bg-gradient-to-r from-[#46331F] via-[#D8BC83] to-[#76551F]" />
    </section>
  );
}
