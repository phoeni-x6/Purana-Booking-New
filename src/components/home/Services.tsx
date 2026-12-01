
import styles from "./Services.module.css";

const services = [
  {
    number: "01",
    title: "Behandlungen & Retreats",
    text: "Traditionelle Ayurveda-Therapien und individuelle Betreuung in Deutschland.",
    href: "/retreats/steinberg-am-see",
    image:
      "https://okdasvnzxootmbzyicrq.supabase.co/storage/v1/object/public/Booking-Images/IMages/DSC_7259_auswahl.jpg",
  },
  {
    number: "02",
    title: "Online-Beratung",
    text: "Persönliche Beratung und Begleitung durch erfahrene Ayurveda-Praktiker.",
    href: "/online",
    image:
      "https://okdasvnzxootmbzyicrq.supabase.co/storage/v1/object/public/Booking-Images/IMages/pic.jfif",
  },
  {
    number: "03",
    title: "Detox für zu Hause",
    text: "Sanfte, begleitete Programme für mehr Balance und Wohlbefinden im Alltag.",
    href: "/online/gentle-reset",
    image:
      "https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=900&q=85",
  },
  {
    number: "04",
    title: "Erholsame Retreats",
    text: "Gönnen Sie sich eine bewusste Auszeit in Deutschland oder Sri Lanka.",
    href: "/retreats/germany",
    image:
      "https://okdasvnzxootmbzyicrq.supabase.co/storage/v1/object/public/Booking-Images/IMages/DSC_7207_auswahl.jpg",
  },
  {
    number: "05",
    title: "Regelmäßige Gesundheitsvorsorge",
    text: "Ayurveda setzt auf Vorbeugung: Gesundheit zu erhalten und das Wohlbefinden langfristig zu stärken.",
    href: "/packages-series",
    image:
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=900&q=85",
  },
  {
    number: "06",
    title: "Kostenlos Ayurveda entdecken",
    text: "Erfahren Sie mehr über Doshas, ayurvedische Rituale, Podcasts und inspirierende Beiträge.",
    href: "/online/ebooks",
    image:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=900&q=85",
  },
];

export default function Services() {
  return (
    <section className="relative isolate overflow-hidden bg-[#F5F0E7] py-24 md:py-28">

      {/* Full section background image */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-30 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://okdasvnzxootmbzyicrq.supabase.co/storage/v1/object/public/Booking-Images/IMages/footer-bg.jpeg')",
        }}
      />

      {/* Warm cream fade overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20"
        style={{
          background:
            "linear-gradient(180deg, rgba(245,240,231,0.88) 0%, rgba(245,240,231,0.91) 30%, rgba(245,240,231,0.94) 65%, rgba(245,240,231,0.97) 100%)",
        }}
      />

      {/* Soft central glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at 50% 35%, rgba(255,250,240,0.35) 0%, transparent 70%)",
        }}
      />

      {/* Background decorations */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full border border-[#76551F]/20"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-0 h-96 w-96 rounded-full border border-[#76551F]/20"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">

        {/* Section heading */}
        <div className="mb-14 grid items-end gap-8 lg:grid-cols-[1fr_0.65fr]">

          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-[#76551F]" />

              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#76551F] sm:text-xs">
                Ayurveda an einem Ort entdecken
              </p>
            </div>

            <h2 className="max-w-3xl font-serif text-4xl leading-tight tracking-tight text-[#46331F] sm:text-5xl md:text-6xl">
              Ein wenig mehr Balance,
              <span className="mt-2 block italic text-[#76551F]">
                in jedem Lebensbereich.
              </span>
            </h2>
          </div>

          <div className="relative pb-2 lg:pl-8">
            <div className="absolute left-0 top-0 hidden h-full w-px bg-gradient-to-b from-[#76551F] to-transparent lg:block" />

            <p className="max-w-md text-sm leading-8 text-[#46331F]/75 sm:text-base">
              Finden Sie Ihren persönlichen Weg zu mehr Wohlbefinden – mit
              achtsamer Betreuung, traditionellem Wissen und Angeboten, die
              ganz auf Sie abgestimmt sind.
            </p>

            <div className="mt-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#76551F]">
              <span className="h-px w-8 bg-[#76551F]" />
              Entdecken Sie unsere Angebote
            </div>
          </div>
        </div>
      </div>

      {/* Infinite services slider */}
      <div className="relative">

        {/* Left fade */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#F5F0E7] to-transparent sm:w-24 lg:w-36" />

        {/* Right fade */}
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#F5F0E7] to-transparent sm:w-24 lg:w-36" />

        <div className={`${styles.marquee} overflow-hidden`}>

          <div className={`${styles.track} flex w-max gap-5 px-3`}>

            {/* First set */}
            {services.map((service) => (
              <a
                href={service.href}
                key={service.number}
                className={`${styles.card} group relative isolate flex h-[400px] w-[285px] flex-col justify-between overflow-hidden rounded-2xl border border-[#F5F0E7]/15 bg-[#46331F] p-7 shadow-md transition-all duration-500 hover:shadow-2xl sm:h-[430px] sm:w-[340px] sm:p-8`}
              >

                {/* Background image */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -z-20 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                  style={{
                    backgroundImage: `url('${service.image}')`,
                  }}
                />

                {/* Image overlay */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 bg-gradient-to-b from-[#46331F]/25 via-[#46331F]/50 to-[#2D2115]/95"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 bg-gradient-to-br from-[#76551F]/15 via-transparent to-[#46331F]/30"
                />

                {/* Top content */}
                <div className="flex items-center justify-between">

                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#76551F]/70 bg-[#76551F]/30 font-serif text-xl italic text-[#F5F0E7] backdrop-blur-sm transition duration-500 group-hover:rotate-12 group-hover:bg-[#76551F]/50">
                    {service.number}
                  </span>

                  <span className="font-serif text-3xl italic text-[#F5F0E7]/70">
                    {service.number}
                  </span>
                </div>

                {/* Bottom content */}
                <div>
                  <div className="mb-5 h-px w-10 bg-[#76551F] transition-all duration-500 group-hover:w-20" />

                  <h3 className="max-w-xs font-serif text-3xl leading-tight text-[#F5F0E7]">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#F5F0E7]/80">
                    {service.text}
                  </p>

                  <div className="mt-7 flex items-center justify-between border-t border-[#F5F0E7]/25 pt-5">

                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F5F0E7]">
                      Angebot entdecken
                    </span>

                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#76551F]/70 text-lg text-[#F5F0E7] transition-all duration-300 group-hover:border-[#76551F] group-hover:bg-[#76551F] group-hover:text-white">
                      ↗
                    </span>
                  </div>
                </div>
              </a>
            ))}

            {/* Duplicate set for seamless looping */}
            {services.map((service) => (
              <a
                href={service.href}
                key={`duplicate-${service.number}`}
                aria-hidden="true"
                tabIndex={-1}
                className={`${styles.card} group relative isolate flex h-[400px] w-[285px] flex-col justify-between overflow-hidden rounded-2xl border border-[#F5F0E7]/15 bg-[#46331F] p-7 shadow-md transition-all duration-500 hover:shadow-2xl sm:h-[430px] sm:w-[340px] sm:p-8`}
              >

                {/* Background image */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -z-20 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                  style={{
                    backgroundImage: `url('${service.image}')`,
                  }}
                />

                {/* Image overlay */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 bg-gradient-to-b from-[#46331F]/25 via-[#46331F]/50 to-[#2D2115]/95"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 bg-gradient-to-br from-[#76551F]/15 via-transparent to-[#46331F]/30"
                />

                {/* Top content */}
                <div className="flex items-center justify-between">

                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#76551F]/70 bg-[#76551F]/30 font-serif text-xl italic text-[#F5F0E7]">
                    {service.number}
                  </span>

                  <span className="font-serif text-3xl italic text-[#F5F0E7]/70">
                    {service.number}
                  </span>
                </div>

                {/* Bottom content */}
                <div>
                  <div className="mb-5 h-px w-10 bg-[#76551F]" />

                  <h3 className="max-w-xs font-serif text-3xl leading-tight text-[#F5F0E7]">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#F5F0E7]/80">
                    {service.text}
                  </p>

                  <div className="mt-7 flex items-center justify-between border-t border-[#F5F0E7]/25 pt-5">

                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F5F0E7]">
                      Angebot entdecken
                    </span>

                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#76551F]/70 text-lg text-[#F5F0E7]">
                      ↗
                    </span>
                  </div>
                </div>
              </a>
            ))}

          </div>
        </div>
      </div>

      {/* Slider footer */}
      <div className="relative mx-auto mt-12 flex max-w-7xl items-center justify-between gap-5 px-5 sm:px-8">

        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-[#76551F]" />
          <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#46331F]/70 sm:text-[10px]">
            Unsere Angebote
          </span>
        </div>

        <span className="font-serif text-lg italic text-[#76551F]">
          Tradition · Natur · Balance
        </span>

        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#76551F]" />
          <span className="text-[9px] uppercase tracking-[0.18em] text-[#46331F]/70">
            Entdecken
          </span>
        </div>
      </div>

    </section>
  );
}
