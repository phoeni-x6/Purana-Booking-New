
import Image from "next/image";
import Link from "next/link";

const retreats = [
  {
    location: "DEUTSCHLAND",
    number: "01",
    title: "Retreats in Deutschland",
    description:
      "Von privaten Mini-Retreats im Chalet Resort Steinberg am See bis hin zu Gruppen-Retreats mit Yoga, Behandlungen und Meditation – entdecken Sie Rasayana-, Detox- und Erneuerungs-Retreats in ganz Deutschland.",
    image:
      "https://okdasvnzxootmbzyicrq.supabase.co/storage/v1/object/public/Booking-Images/Retreats/Germany/germany_retreats.webp",
    imageText: "Ein erholsames Retreat in Deutschland",
    href: "/retreats/germany",
    linkText: "Retreats in Deutschland entdecken",
    tag: "ENTSPANNEN & AUFTANKEN",
  },
  {
    location: "SRI LANKA",
    number: "02",
    title: "Retreats & Panchakarma in Sri Lanka",
    description:
      "Erleben Sie traditionelles Panchakarma in unserem Ayurveda-Zentrum in Sri Lanka sowie wohltuende Retreats, die von unserem Team mit viel Sorgfalt organisiert werden.",
    image:
      "https://okdasvnzxootmbzyicrq.supabase.co/storage/v1/object/public/Booking-Images/Retreats/SriLanka/retreat_srilanka.jpg",
    imageText: "Traditionelles Ayurveda in Sri Lanka",
    href: "/retreats/germany",
    linkText: "Sri Lanka entdecken",
    tag: "TRADITION & ERNEUERUNG",
  },
];

export default function Retreats() {
  return (
    <section
      id="retreats"
      className="relative scroll-mt-24 overflow-hidden bg-[#F5F0E7] py-20 md:py-28"
    >
      {/* Dekorative Hintergrunddetails */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full border border-[#76551F]/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full border border-[#46331F]/10"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">

        {/* Abschnittsüberschrift */}
        <div className="mb-12 grid gap-6 md:mb-16 md:grid-cols-2 md:items-end">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-9 bg-[#76551F]" />
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#76551F]">
                Entdecken Sie unsere Retreats
              </p>
            </div>

            <h2 className="max-w-xl font-serif text-4xl leading-[1.15] tracking-tight text-[#46331F] sm:text-5xl lg:text-6xl">
              Eine Auszeit für
              <span className="block italic text-[#76551F]">
                Körper und Geist.
              </span>
            </h2>
          </div>

          <div className="flex flex-col justify-end md:items-end">
            <p className="max-w-md text-sm leading-7 text-[#6B5B48] md:text-right">
              Lassen Sie den Alltag hinter sich und finden Sie durch
              traditionelles Ayurveda, achtsame Erlebnisse und eine
              erholsame Umgebung zurück zu sich selbst.
            </p>

            <div className="mt-5 flex items-center gap-2 text-[#46331F]">
              <span className="h-px w-8 bg-[#76551F]" />
              <span className="font-serif text-sm italic">
                Finden Sie Ihren Ort der Ruhe
              </span>
            </div>
          </div>
        </div>

        {/* Retreat-Karten mit großflächigen Bildern */}
        <div className="grid gap-6 md:grid-cols-2">
          {retreats.map((retreat) => (
            <article
              key={retreat.location}
              className="group relative isolate min-h-[520px] overflow-hidden rounded-[26px] bg-[#46331F] shadow-[0_15px_40px_rgba(70,51,31,0.12)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_25px_55px_rgba(70,51,31,0.20)] sm:min-h-[580px]"
            >
              {/* Hintergrundbild der gesamten Karte */}
              <Image
                src={retreat.image}
                alt={retreat.imageText}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
              />

              {/* Sanfte Bildverläufe */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#46331F] via-[#46331F]/45 to-transparent opacity-95" />

              <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-transparent" />

              {/* Obere Beschriftungen */}
              <div className="absolute left-6 right-6 top-6 flex items-center justify-between sm:left-8 sm:right-8 sm:top-8">
                <span className="rounded-full border border-white/30 bg-[#46331F]/40 px-4 py-2 text-[9px] font-semibold tracking-[0.2em] text-white backdrop-blur-md">
                  {retreat.location}
                </span>

                <span className="font-serif text-3xl italic text-white/80">
                  {retreat.number}
                </span>
              </div>

              {/* Inhalt im unteren Bereich */}
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-9">

                <div className="mb-4 flex items-center gap-3">
                  <span className="h-px w-8 bg-[#76551F]" />
                  <span className="text-[9px] font-bold tracking-[0.23em] text-[#D8BC83]">
                    {retreat.tag}
                  </span>
                </div>

                <h3 className="max-w-lg font-serif text-3xl leading-tight text-white sm:text-4xl lg:text-[42px]">
                  {retreat.title}
                </h3>

                <p className="mt-4 max-w-lg text-sm leading-7 text-white/80">
                  {retreat.description}
                </p>

                <Link
                  href={retreat.href}
                  className="mt-7 inline-flex items-center gap-3 text-sm font-semibold text-[#F5F0E7] transition-colors duration-300 hover:text-[#D8BC83]"
                >
                  {retreat.linkText}

                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 transition-all duration-300 group-hover:translate-x-1 group-hover:border-[#76551F] group-hover:bg-[#76551F] group-hover:text-[#F5F0E7]">
                    →
                  </span>
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Abschließender Hinweis */}
        <div className="mt-12 flex flex-col items-center justify-center gap-3 text-center sm:flex-row">
          <span className="h-px w-8 bg-[#76551F]" />
          <p className="font-serif text-sm italic text-[#6B5B48]">
            Wo auch immer Sie Ihre Auszeit verbringen – nehmen Sie sich Zeit für Ihr Wohlbefinden.
          </p>
          <span className="h-px w-8 bg-[#76551F]" />
        </div>
      </div>
    </section>
  );
}
