
const steps = [
  {
    number: "01",
    title: "Online buchen",
    description:
      "Wählen Sie eine Beratung oder ein Programm, das zu Ihren Bedürfnissen passt, und bezahlen Sie sicher online.",
    label: "Ihr erster Schritt",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth="1.6">
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18M8 14h3M8 17h6" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Formular ausfüllen",
    description:
      "Füllen Sie vor Ihrer ersten Beratung einen kurzen Gesundheitsfragebogen aus.",
    label: "Gut vorbereitet",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth="1.6">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
        <path d="M14 2v6h6M8 13h8M8 17h6M8 9h2" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Lernen Sie Ihre Fachkraft kennen",
    description:
      "Tauschen Sie sich in einer persönlichen Online-Beratung per Video mit Ihrer Ayurveda-Fachkraft aus.",
    label: "Persönliche Begleitung",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth="1.6">
        <rect x="3" y="5" width="13" height="14" rx="2" />
        <path d="m16 10 5-3v10l-5-3" />
        <circle cx="9.5" cy="10" r="2" />
        <path d="M6.5 16a3 3 0 0 1 6 0" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Zu Hause weitermachen",
    description:
      "Greifen Sie über Ihr Gästeportal auf Ihre Videos, Texte und Ihren Ernährungsplan zu.",
    label: "Wohlbefinden im Alltag",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth="1.6">
        <path d="M3 10.5 12 3l9 7.5" />
        <path d="M5.5 9v11h13V9M9 20v-6h6v6" />
        <path d="M15.5 5.9V4h3v4.5" />
      </svg>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-[#F5F0E7] text-[#46331F]"
    >
      {/* Dekorativer Hintergrund */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-10 h-72 w-72 rounded-full border border-[#76551F]/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 top-24 h-48 w-48 rounded-full border border-[#76551F]/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-white/50 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 py-16 sm:py-20 lg:px-8 lg:py-24">
        {/* Überschrift */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D8BC83]/50 bg-white/60 px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-[#76551F]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#76551F] sm:text-xs">
              Ihre Reise mit Purana
            </span>
          </div>

          <h2 className="mt-5 font-serif text-3xl leading-tight text-[#46331F] sm:text-4xl lg:text-5xl">
            Einfache Schritte.
            <span className="block italic text-[#76551F]">
              Bewusster leben.
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#76664F] sm:text-base">
            Ihr Weg zum Ayurveda muss nicht kompliziert sein.
            Wir begleiten Sie Schritt für Schritt – von Ihrer ersten
            Buchung bis zur Integration Ihres Programms in den Alltag.
          </p>
        </div>

        {/* Schritte */}
        <div className="relative mt-12 lg:mt-16">
          {/* Verbindungslinie auf Desktop-Geräten */}
          <div
            aria-hidden="true"
            className="absolute left-[12.5%] right-[12.5%] top-9 hidden border-t border-dashed border-[#D8BC83]/70 lg:block"
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <article
                key={step.number}
                className="group relative overflow-hidden rounded-[24px] border border-[#76551F]/20 bg-[#46331F] p-6 text-[#FAF7F0] shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#D8BC83]/60 hover:shadow-xl hover:shadow-[#46331F]/15 sm:p-7"
              >
                {/* Banner-Hintergrund mit braunem Fade */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{
                    backgroundImage:
                      "url('https://okdasvnzxootmbzyicrq.supabase.co/storage/v1/object/public/Booking-Images/IMages/footer-bg.jpeg')",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-b from-[#46331F]/75 via-[#46331F]/90 to-[#2D2015]/95"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-tr from-[#76551F]/20 via-transparent to-transparent"
                />

                {/* Karteninhalt */}
                <div className="relative z-10">
                  {/* Nummer und Icon */}
                  <div className="relative flex items-center justify-between">
                    <span className="relative z-10 flex h-[72px] w-[72px] items-center justify-center rounded-2xl border border-[#D8BC83]/40 bg-[#F5F0E7]/10 text-[#E8D4A8] backdrop-blur-sm transition duration-300 group-hover:border-[#D8BC83] group-hover:bg-[#D8BC83]/20">
                      {step.icon}
                    </span>

                    <span className="font-serif text-3xl text-[#D8BC83]/70 transition-colors group-hover:text-[#D8BC83]">
                      {step.number}
                    </span>
                  </div>

                  {/* Inhalt des Schritts */}
                  <div className="mt-6">
                    <span className="text-[9px] font-bold uppercase tracking-[0.17em] text-[#D8BC83]">
                      {step.label}
                    </span>

                    <h3 className="mt-2 font-serif text-xl text-[#FAF7F0] sm:text-2xl">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-[#FAF7F0]/75">
                      {step.description}
                    </p>
                  </div>

                  {/* Dekorativer Akzent am unteren Rand */}
                  <div className="mt-6 flex items-center gap-2">
                    <span className="h-1 w-8 rounded-full bg-[#D8BC83] transition-all duration-300 group-hover:w-12" />
                    <span className="h-1 w-1 rounded-full bg-[#D8BC83]/70" />
                    <span className="h-1 w-1 rounded-full bg-[#FAF7F0]/40" />
                  </div>
                </div>

                {/* Verbindungslinie für Mobilgeräte und Tablets */}
                {index < steps.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-5 left-1/2 hidden h-5 border-l border-dashed border-[#76551F]/40 sm:block lg:hidden"
                  />
                )}
              </article>
            ))}
          </div>
        </div>

        {/* Abschließender Bereich */}
        <div className="relative mt-8 overflow-hidden rounded-[24px] bg-[#46331F] p-6 text-[#FAF7F0] sm:flex sm:items-center sm:justify-between sm:gap-5 sm:p-8">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#46331F] via-[#46331F]/95 to-[#76551F]/70"
          />

          <div className="relative z-10 flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D8BC83]/30 bg-[#D8BC83]/15 text-[#D8BC83]">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-5 w-5"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <path d="M12 21s-7-4.4-7-11V5l7-2 7 2v5c0 6.6-7 11-7 11Z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </span>

            <div>
              <h3 className="font-serif text-xl sm:text-2xl">
                Bereit, Ihre Reise zu beginnen?
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-6 text-[#FAF7F0]/75">
                Wählen Sie die Beratung oder das Programm, das sich für Sie
                richtig anfühlt, und machen Sie den ersten Schritt zu einer
                bewussteren Alltagsroutine.
              </p>
            </div>
          </div>

          <a
            href="/contact"
            className="group relative z-10 mt-5 inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-[#D8BC83] px-6 py-3.5 text-sm font-semibold text-[#46331F] transition hover:bg-[#E9D9B5] sm:mt-0"
          >
            Beratungen entdecken
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>
      </div>

      {/* Markenakzent */}
      <div className="h-1.5 bg-gradient-to-r from-[#46331F] via-[#D8BC83] to-[#76551F]" />
    </section>
  );
}
