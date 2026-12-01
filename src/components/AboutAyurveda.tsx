
import Image from "next/image";
import {
  ArrowDown,
  Leaf,
  Wind,
  Flame,
  Droplets,
  Mountain,
  Heart,
  Flower2,
  Sparkles,
  BookOpen,
  Sun,
} from "lucide-react";

const backgroundImage =
  "https://okdasvnzxootmbzyicrq.supabase.co/storage/v1/object/public/Booking-Images/IMages/footer-bg.jpeg";

const elements = [
  {
    name: "Äther",
    sanskrit: "Akasha",
    description: "Raum, Offenheit und die Grundlage aller Existenz.",
    icon: Sparkles,
    color: "#D8BC83",
  },
  {
    name: "Luft",
    sanskrit: "Vayu",
    description: "Bewegung, Leichtigkeit und Kommunikation.",
    icon: Wind,
    color: "#B99A68",
  },
  {
    name: "Feuer",
    sanskrit: "Agni",
    description: "Transformation, Energie und Verdauung.",
    icon: Flame,
    color: "#D8BC83",
  },
  {
    name: "Wasser",
    sanskrit: "Jala",
    description: "Nährung, Verbindung und Anpassungsfähigkeit.",
    icon: Droplets,
    color: "#B99A68",
  },
  {
    name: "Erde",
    sanskrit: "Prithvi",
    description: "Stabilität, Struktur und Beständigkeit.",
    icon: Mountain,
    color: "#D8BC83",
  },
];

const doshas = [
  {
    name: "Vata",
    subtitle: "Das Prinzip der Bewegung",
    description:
      "Vata verbindet die Elemente Äther und Luft. Es steht für Bewegung, Nervensystem, Kreativität und die Dynamik des Lebens.",
    qualities: ["Bewegung", "Kreativität", "Nervensystem"],
    color: "#A88B5D",
    number: "01",
  },
  {
    name: "Pitta",
    subtitle: "Das Prinzip der Transformation",
    description:
      "Pitta verbindet Feuer und Wasser. Es steht für Stoffwechsel, Verdauung, Energie und geistige Erkenntnis.",
    qualities: ["Verdauung", "Stoffwechsel", "Klarheit"],
    color: "#76551F",
    number: "02",
  },
  {
    name: "Kapha",
    subtitle: "Das Prinzip der Stabilität",
    description:
      "Kapha verbindet Erde und Wasser. Es steht für Stabilität, Immunität, Ausdauer und Regeneration.",
    qualities: ["Stabilität", "Kraft", "Regeneration"],
    color: "#8A7658",
    number: "03",
  },
];

const traditions = [
  {
    number: "01",
    title: "Pflanzenheilkunde",
    text: "Die Anwendung einheimischer Heilpflanzen und natürlicher Rezepturen zur Unterstützung des Wohlbefindens.",
  },
  {
    number: "02",
    title: "Chirurgie & Traumatologie",
    text: "Traditionelles Wissen über Verletzungen, körperliche Beschwerden und therapeutische Versorgung.",
  },
  {
    number: "03",
    title: "Regeneration",
    text: "Entgiftungs-, Aufbau- und Verjüngungskonzepte zur Förderung des natürlichen Gleichgewichts.",
  },
  {
    number: "04",
    title: "Präventivmedizin",
    text: "Individuelle Lebensstilberatung und frühzeitige Aufmerksamkeit für körperliche Veränderungen.",
  },
  {
    number: "05",
    title: "Ganzheitliche Gesundheit",
    text: "Die Verbindung von körperlichem Wohlbefinden, geistiger Balance und spiritueller Lebensführung.",
  },
];

const heritageFigures = [
  {
    name: "Pulastya Rishi",
    title: "Der Weise und Wissensbewahrer",
    image:
      "https://okdasvnzxootmbzyicrq.supabase.co/storage/v1/object/public/Booking-Images/IMages/Pulastya-Blog.jpg",
    text: "Nach sri-lankischer Überlieferung gilt Pulastya Rishi als einer der bedeutenden Träger kosmischen, medizinischen und spirituellen Wissens. Sein Name ist eng mit der überlieferten Wissenslinie der Insel verbunden.",
  },
  {
    name: "König Ravana",
    title: "Der Gelehrtenkönig",
    image:
      "https://okdasvnzxootmbzyicrq.supabase.co/storage/v1/object/public/Booking-Images/IMages/ayu4.jpeg",
    text: "In der traditionellen Überlieferung Sri Lankas wird König Ravana als Gelehrter und Meisterheiler verehrt. Ihm werden umfassende Kenntnisse in Pflanzenheilkunde, Diagnostik und traditionellen Heilverfahren zugeschrieben.",
  },
];

export default function AboutAyurveda() {
  return (
    <main className="overflow-hidden bg-[#F5F0E7] text-[#46331F]">
      {/* HERO */}
      <section className="relative flex min-h-[85vh] items-center overflow-hidden bg-[#46331F]">
        <Image
          src="https://okdasvnzxootmbzyicrq.supabase.co/storage/v1/object/public/Booking-Images/IMages/booknowcard-bg.jpg"
          alt="Ruhige Ayurveda-Wellness-Atmosphäre"
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#302216]/95 via-[#46331F]/80 to-[#46331F]/25" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-28 md:px-12">
          <div className="max-w-3xl">
            <div className="mb-7 flex items-center gap-3 text-sm uppercase tracking-[0.3em] text-[#D8BC83]">
              <span className="h-px w-10 bg-[#D8BC83]" />
              Über Ayurveda
            </div>

            <h1 className="font-serif text-5xl leading-[1.1] text-[#FAF7F0] md:text-7xl lg:text-8xl">
              Die uralte
              <br />
              <span className="italic text-[#D8BC83]">
                Wissenschaft
              </span>
              <br />
              des Lebens
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-[#FAF7F0]/90 md:text-lg">
              Eine jahrtausendealte Heiltradition, die den Menschen als
              Einheit von Körper, Geist, Seele und Natur versteht.
              Entdecken Sie die Wurzeln des Ayurveda und Sri Lankas
              einzigartiges medizinisches Erbe.
            </p>

            <a
              href="#ursprung"
              className="mt-10 inline-flex items-center gap-4 border border-[#D8BC83] px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF7F0] transition hover:bg-[#D8BC83] hover:text-[#46331F]"
            >
              Die Geschichte entdecken
              <ArrowDown size={16} />
            </a>
          </div>
        </div>

        <div className="absolute bottom-8 right-8 hidden text-xs font-medium uppercase tracking-[0.3em] text-[#FAF7F0]/90 md:block">
          Wissen · Natur · Harmonie
        </div>
      </section>

      {/* INTRODUCTION */}
      <section id="ursprung" className="px-6 py-24 md:px-12 md:py-36">
        <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-2 md:items-center">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#76551F]">
              01 — Ursprung & Philosophie
            </span>

            <h2 className="mt-6 font-serif text-4xl leading-tight text-[#46331F] md:text-6xl">
              Mehr als Medizin.
              <br />
              <span className="italic text-[#8A7658]">
                Eine Lebensphilosophie.
              </span>
            </h2>

            <div className="mt-8 space-y-5 text-base leading-8 text-[#76664F]">
              <p>
                Ayurveda, bekannt als „Die Wissenschaft des Lebens“,
                ist eines der ältesten ganzheitlichen Gesundheitssysteme
                der Welt.
              </p>

              <p>
                Während seine Ursprünge im alten Indien liegen,
                entwickelte sich Sri Lanka über Jahrtausende hinweg
                zu einem eigenständigen Zentrum ayurvedischer Heilkunst.
                Hier entstand und bewahrte sich die Tradition des
                <strong className="text-[#76551F]"> Hela Wedakama.</strong>
              </p>

              <p>
                Ayurveda betrachtet den Menschen nicht isoliert,
                sondern als Teil eines größeren natürlichen Ganzen.
                Gesundheit entsteht durch Harmonie zwischen Körper,
                Geist, Seele und Umwelt.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="relative h-[520px] overflow-hidden rounded-t-full">
              <Image
                src="https://okdasvnzxootmbzyicrq.supabase.co/storage/v1/object/public/Booking-Images/IMages/heroimg.jpg"
                alt="Natürliche Ayurveda-Heilpflanzen"
                fill
                className="object-cover"
              />
            </div>

            <div className="absolute -bottom-7 -left-5 flex h-36 w-36 flex-col items-center justify-center rounded-full bg-[#46331F] text-center text-[#FAF7F0] shadow-xl">
              <Leaf size={25} className="mb-2 text-[#D8BC83]" />
              <span className="font-serif text-xl italic">Ayurveda</span>
              <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#FAF7F0]/80">
                Wissen des Lebens
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* FIVE ELEMENTS */}
      <section
        className="relative isolate overflow-hidden bg-[#46331F] px-6 py-24 text-[#FAF7F0] md:px-12 md:py-32"
        style={{
          backgroundImage: `linear-gradient(rgba(54, 38, 25, 0.93), rgba(54, 38, 25, 0.96)), url('${backgroundImage}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#D8BC83]">
              02 — Pancha Mahabhuta
            </span>

            <h2 className="mt-6 font-serif text-4xl leading-tight text-[#FAF7F0] md:text-6xl">
              Die fünf Elemente
              <br />
              <span className="italic text-[#D8BC83]">
                des Ayurveda
              </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-[#FAF7F0]/85">
              Ayurveda lehrt, dass alles Leben aus fünf universellen
              Elementen besteht. Ihre individuelle Verbindung bildet
              die Grundlage unserer körperlichen und geistigen Konstitution.
            </p>
          </div>

          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {elements.map((element, index) => {
              const Icon = element.icon;

              return (
                <div
                  key={element.name}
                  className="group border border-[#D8BC83]/30 bg-[#302216]/85 p-7 transition duration-300 hover:-translate-y-2 hover:bg-[#46331F]"
                >
                  <span className="text-xs font-semibold tracking-[0.2em] text-[#D8BC83]">
                    0{index + 1}
                  </span>

                  <Icon
                    size={37}
                    strokeWidth={1.3}
                    className="my-10"
                    style={{ color: element.color }}
                  />

                  <h3 className="font-serif text-3xl text-[#FAF7F0]">
                    {element.name}
                  </h3>

                  <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D8BC83]">
                    {element.sanskrit}
                  </p>

                  <p className="mt-5 text-sm leading-7 text-[#FAF7F0]/80">
                    {element.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* THREE DOSHAS */}
      <section
        className="relative isolate overflow-hidden px-6 py-24 md:px-12 md:py-32"
        style={{
          backgroundImage: `linear-gradient(rgba(245, 240, 231, 0.95), rgba(245, 240, 231, 0.97)), url('${backgroundImage}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="grid gap-12 md:grid-cols-2 md:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#76551F]">
                03 — Tridosha
              </span>

              <h2 className="mt-6 font-serif text-4xl leading-tight text-[#46331F] md:text-6xl">
                Die drei Doshas
                <br />
                <span className="italic text-[#8A7658]">
                  Lebensenergien
                </span>
              </h2>
            </div>

            <p className="max-w-lg text-base leading-8 text-[#76664F]">
              Aus den fünf Elementen entstehen drei grundlegende
              Funktionsprinzipien. Vata, Pitta und Kapha beeinflussen
              unterschiedliche körperliche und geistige Prozesse.
              Ihr individuelles Gleichgewicht ist ein zentrales
              Konzept des Ayurveda.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {doshas.map((dosha) => (
              <div
                key={dosha.name}
                className="relative overflow-hidden border border-[#46331F]/15 bg-[#FAF7F0]/95 p-8 md:p-10"
              >
                <span
                  className="absolute right-6 top-4 font-serif text-7xl opacity-15"
                  style={{ color: dosha.color }}
                >
                  {dosha.number}
                </span>

                <div
                  className="mb-8 h-1 w-14"
                  style={{ backgroundColor: dosha.color }}
                />

                <h3 className="font-serif text-5xl text-[#46331F]">
                  {dosha.name}
                </h3>

                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#76551F]">
                  {dosha.subtitle}
                </p>

                <p className="mt-7 text-sm leading-8 text-[#76664F]">
                  {dosha.description}
                </p>

                <div className="mt-8 flex flex-wrap gap-2">
                  {dosha.qualities.map((quality) => (
                    <span
                      key={quality}
                      className="border border-[#D8BC83] bg-[#F5F0E7] px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-[#665033]"
                    >
                      {quality}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-8 border-t border-[#46331F]/20 pt-10 md:grid-cols-2">
            <div>
              <h3 className="font-serif text-2xl text-[#76551F]">
                Prakriti & Vikriti
              </h3>

              <p className="mt-4 text-sm leading-8 text-[#76664F]">
                Prakriti beschreibt die angeborene individuelle
                Konstitution eines Menschen. Vikriti hingegen zeigt
                den aktuellen Zustand und mögliche Abweichungen
                vom natürlichen Gleichgewicht.
              </p>
            </div>

            <div className="flex items-center gap-5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#46331F] text-[#D8BC83]">
                <Heart size={29} />
              </div>

              <p className="font-serif text-xl italic leading-relaxed text-[#76551F]">
                Das Ziel ist es, das natürliche Gleichgewicht zu
                unterstützen und den Menschen in Einklang mit seiner
                individuellen Konstitution zu bringen.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SRI LANKA HERITAGE */}
      <section className="relative bg-[#46331F] text-[#FAF7F0]">
        <div className="grid md:grid-cols-2">
          <div className="relative min-h-[450px] md:min-h-[700px]">
            <Image
              src="https://okdasvnzxootmbzyicrq.supabase.co/storage/v1/object/public/Booking-Images/IMages/mihintale.jfif"
              alt="Historisches Erbe Sri Lankas"
              fill
              className="object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#24180f]/80 via-transparent to-transparent" />

            <div className="absolute bottom-10 left-8 md:left-12">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D8BC83]">
                Das Erbe einer Insel
              </span>
              <p className="mt-3 font-serif text-3xl text-white md:text-4xl">
                Sri Lanka
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-center px-8 py-20 md:px-16 lg:px-24">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#D8BC83]">
              04 — Medizinisches Erbe
            </span>

            <h2 className="mt-6 font-serif text-4xl leading-tight text-[#FAF7F0] md:text-5xl">
              Sri Lanka –
              <br />
              <span className="italic text-[#D8BC83]">
                Ein Zentrum alten Wissens
              </span>
            </h2>

            <p className="mt-8 text-sm leading-8 text-[#FAF7F0]/85">
              Sri Lankas medizinisches Erbe wird durch bedeutende
              archäologische Funde dokumentiert. Dazu gehören die
              historischen Krankenhausanlagen von Mihintale, die zu
              den ältesten bekannten medizinischen Einrichtungen
              der Welt zählen.
            </p>

            <p className="mt-5 text-sm leading-8 text-[#FAF7F0]/85">
              Die Anlagen geben Einblicke in ein organisiertes
              Gesundheitssystem mit spezialisierten Behandlungsräumen,
              medizinischen Instrumenten, pflanzlichen Heilmitteln
              und präventiver Versorgung.
            </p>

            <p className="mt-5 text-sm leading-8 text-[#FAF7F0]/85">
              Sie spiegeln eine Kultur wider, in der Medizin,
              Ethik, Spiritualität und Mitgefühl eng miteinander
              verbunden waren.
            </p>

            <div className="mt-10 flex items-center gap-4 border-t border-[#FAF7F0]/20 pt-7">
              <BookOpen className="shrink-0 text-[#D8BC83]" size={27} />
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF7F0]">
                Jahrtausende medizinischer Überlieferung
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* HELA WEDAKAMA */}
      <section
        className="relative isolate overflow-hidden px-6 py-24 md:px-12 md:py-32"
        style={{
          backgroundImage: `linear-gradient(rgba(245, 240, 231, 0.94), rgba(245, 240, 231, 0.97)), url('${backgroundImage}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="grid gap-14 md:grid-cols-2 md:items-center">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#76551F]">
                05 — Die indigene Heiltradition
              </span>

              <h2 className="mt-6 font-serif text-4xl leading-tight text-[#46331F] md:text-6xl">
                Hela
                <br />
                <span className="italic text-[#8A7658]">
                  Wedakama
                </span>
              </h2>

              <p className="mt-8 text-base leading-8 text-[#76664F]">
                In der sri-lankischen Überlieferung gilt Hela
                Wedakama als eine Heiltradition mit sehr alten
                Ursprüngen, die teilweise auf mehr als 10.000 Jahre
                zurückgeführt werden. Dieses indigene Heilsystem
                entwickelte und bewahrte eine eigene Identität
                neben dem Ayurveda.
              </p>

              <p className="mt-5 text-base leading-8 text-[#76664F]">
                Sein Wissen verbindet die Natur, den menschlichen
                Körper und traditionelle Heilmethoden zu einem
                ganzheitlichen Verständnis von Gesundheit.
              </p>
            </div>

            <div className="relative h-[470px] overflow-hidden">
              <Image
                src="https://okdasvnzxootmbzyicrq.supabase.co/storage/v1/object/public/Booking-Images/Retreats/SriLanka/retreat_srilanka.jpg"
                alt="Traditionelle Heilpflanzen und Kräuter"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[#46331F]/10" />
            </div>
          </div>

          <div className="mt-20">
            <h3 className="font-serif text-3xl text-[#46331F] md:text-4xl">
              Die Säulen des Hela Wedakama
            </h3>

            <div className="mt-10 grid gap-px bg-[#46331F]/20 sm:grid-cols-2 lg:grid-cols-5">
              {traditions.map((item) => (
                <div
                  key={item.number}
                  className="bg-[#FAF7F0] p-7 transition hover:bg-white"
                >
                  <span className="text-sm font-semibold text-[#76551F]">
                    {item.number}
                  </span>

                  <h4 className="mt-8 font-serif text-xl text-[#76551F]">
                    {item.title}
                  </h4>

                  <p className="mt-4 text-sm leading-7 text-[#76664F]">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ANCIENT KNOWLEDGE LINEAGE */}
      <section
        className="relative isolate overflow-hidden bg-[#EDE3D2] px-6 py-24 md:px-12 md:py-32"
        style={{
          backgroundImage: `linear-gradient(rgba(237, 227, 210, 0.93), rgba(237, 227, 210, 0.96)), url('${backgroundImage}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#76551F]">
              06 — Die heilige Wissenslinie
            </span>

            <h2 className="mt-6 font-serif text-4xl leading-tight text-[#46331F] md:text-6xl">
              Von Pulastya Rishi
              <br />
              <span className="italic text-[#8A7658]">
                zu König Ravana
              </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-[#76664F]">
              Nach sri-lankischer Überlieferung wurde das Wissen
              traditioneller Heilkunst über Generationen hinweg
              weitergegeben und von bedeutenden Persönlichkeiten
              bewahrt.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2">
            {heritageFigures.map((figure) => (
              <div
                key={figure.name}
                className="group overflow-hidden bg-[#FAF7F0]"
              >
                <div className="relative h-[390px] overflow-hidden">
                  <Image
                    src={figure.image}
                    alt={figure.name}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#24180f]/90 via-[#24180f]/20 to-transparent" />

                  <div className="absolute bottom-7 left-8">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D8BC83]">
                      {figure.title}
                    </p>
                    <h3 className="mt-2 font-serif text-4xl text-white">
                      {figure.name}
                    </h3>
                  </div>
                </div>

                <div className="p-8 md:p-10">
                  <p className="text-sm leading-8 text-[#76664F]">
                    {figure.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 border-t border-[#46331F]/20 pt-10 text-center">
            <p className="mx-auto max-w-3xl font-serif text-xl italic leading-relaxed text-[#76551F] md:text-2xl">
              Eine Wissenslinie, die in den Erzählungen Sri Lankas
              die Verbindung zwischen kosmischem Wissen,
              Naturheilkunde und menschlichem Wohlbefinden verkörpert.
            </p>
          </div>
        </div>
      </section>

      {/* KING RAVANA */}
      <section
        className="relative isolate overflow-hidden bg-[#46331F] px-6 py-24 text-[#FAF7F0] md:px-12 md:py-32"
        style={{
          backgroundImage: `linear-gradient(rgba(54, 38, 25, 0.94), rgba(54, 38, 25, 0.94)), url('${backgroundImage}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-2 md:items-center">
          <div className="relative order-2 h-[450px] overflow-hidden md:order-1">
            <Image
              src="https://okdasvnzxootmbzyicrq.supabase.co/storage/v1/object/public/Booking-Images/IMages/ayu4.jpeg"
              alt="Traditionelles kulturelles Erbe Sri Lankas"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#24180f]/40 to-transparent" />
          </div>

          <div className="order-1 md:order-2">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#D8BC83]">
              Traditionelle Überlieferung
            </span>

            <h2 className="mt-6 font-serif text-4xl leading-tight text-[#FAF7F0] md:text-6xl">
              König Ravana
              <br />
              <span className="italic text-[#D8BC83]">
                und die Heilkunst
              </span>
            </h2>

            <p className="mt-8 text-sm leading-8 text-[#FAF7F0]/85">
              In der ursprünglichen Heiltradition Sri Lankas,
              bekannt als Hela Wedakama, wird König Ravana
              außergewöhnliche medizinische Meisterschaft
              zugeschrieben. Er wird in der Überlieferung als
              Gelehrtenkönig und Meisterheiler verehrt.
            </p>

            <div className="mt-8 space-y-5">
              {[
                "Pflanzenheilkunde und Toxikologie",
                "Chirurgie und Traumatologie",
                "Kinderheilkunde und geistige Gesundheit",
                "Regenerations- und Verjüngungstherapien",
                "Nadi Pariksha – traditionelle Pulsdiagnose",
              ].map((item, index) => (
                <div
                  key={item}
                  className="flex items-center gap-4 border-b border-[#FAF7F0]/20 pb-4"
                >
                  <span className="text-xs font-semibold text-[#D8BC83]">
                    0{index + 1}
                  </span>
                  <p className="text-sm font-medium tracking-wide text-[#FAF7F0]">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-9 border-l-2 border-[#D8BC83] pl-6">
              <h3 className="font-serif text-2xl italic text-[#D8BC83]">
                Nadi Pariksha
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#FAF7F0]/85">
                Die traditionelle Pulsuntersuchung spielt in
                bestimmten ayurvedischen Diagnoseansätzen eine
                wichtige Rolle. Sie dient der Einschätzung des
                individuellen Gleichgewichts der Doshas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* KING BUDDHADASA */}
      <section className="bg-[#F5F0E7] px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-2 md:items-center">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#76551F]">
              07 — Königliche Ärzte
            </span>

            <h2 className="mt-6 font-serif text-4xl leading-tight text-[#46331F] md:text-6xl">
              König
              <br />
              <span className="italic text-[#8A7658]">
                Buddhadasa
              </span>
            </h2>

            <p className="mt-8 text-base leading-8 text-[#76664F]">
              Eine weitere bedeutende Persönlichkeit der
              traditionellen Medizin Sri Lankas war König
              Buddhadasa, der im 4. Jahrhundert n. Chr. lebte.
              Er gilt als einer der großen Arzt-Könige der Insel
              und als Förderer der einheimischen Heiltradition.
            </p>

            <p className="mt-5 text-base leading-8 text-[#76664F]">
              Ihm wird das medizinische Werk „Sarartha Sangrahaya“
              zugeschrieben, das in historischen Chroniken erwähnt
              wird. Es beschreibt medizinisches Wissen und
              Heilverfahren seiner Zeit und steht für die
              Entwicklung der traditionellen Medizin Sri Lankas.
            </p>

            <p className="mt-5 text-base leading-8 text-[#76664F]">
              Überlieferungen berichten zudem von einer
              medizinischen Versorgung, die während seiner
              Regentschaft auch der Bevölkerung zugänglich war.
            </p>

            <div className="mt-10 flex items-center gap-4 border-t border-[#46331F]/20 pt-7">
              <BookOpen size={30} className="shrink-0 text-[#76551F]" />
              <p className="text-sm font-medium italic text-[#8A7658]">
                Wissen bewahren. Heilen. Generationen verbinden.
              </p>
            </div>
          </div>

          <div className="relative h-[520px] overflow-hidden">
            <Image
              src="https://okdasvnzxootmbzyicrq.supabase.co/storage/v1/object/public/Booking-Images/IMages/ayu5.jpeg"
              alt="Historische Architektur und kulturelles Erbe"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* LIVING TRADITION */}
      <section
        className="relative isolate overflow-hidden bg-[#46331F] px-6 py-28 text-center text-[#FAF7F0] md:px-12 md:py-36"
        style={{
          backgroundImage: `linear-gradient(rgba(54, 38, 25, 0.92), rgba(54, 38, 25, 0.95)), url('${backgroundImage}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full border border-[#D8BC83]/25" />
        <div className="absolute -bottom-40 -right-24 h-96 w-96 rounded-full border border-[#D8BC83]/25" />

        <div className="relative z-10 mx-auto max-w-4xl">
          <Flower2 size={42} strokeWidth={1} className="mx-auto text-[#D8BC83]" />

          <span className="mt-7 block text-xs font-semibold uppercase tracking-[0.3em] text-[#D8BC83]">
            08 — Eine lebendige Tradition
          </span>

          <h2 className="mt-7 font-serif text-4xl leading-tight text-[#FAF7F0] md:text-6xl">
            Ayurveda –
            <br />
            <span className="italic text-[#D8BC83]">
              Wissen für Generationen
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-[#FAF7F0]/85">
            Ayurveda ist eine lebendige Tradition, deren
            Grundprinzipien Menschen bis heute begleiten.
            Das Verständnis der individuellen Konstitution,
            personalisierte Therapiekonzepte, präventive
            Lebensführung und das Leben im Einklang mit
            natürlichen Rhythmen bilden ihre Grundlage.
          </p>

          <div className="mx-auto mt-14 grid max-w-3xl gap-8 sm:grid-cols-3">
            {[
              { icon: Heart, label: "Individuelle Balance" },
              { icon: Leaf, label: "Natürliche Harmonie" },
              { icon: Sun, label: "Bewusstes Leben" },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.label} className="text-center">
                  <Icon
                    size={29}
                    strokeWidth={1.2}
                    className="mx-auto mb-4 text-[#D8BC83]"
                  />
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#FAF7F0]">
                    {item.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PURANA AYURVEDA CLOSING */}
      <section
        className="relative isolate overflow-hidden px-6 py-28 md:px-12 md:py-36"
        style={{
          backgroundImage: `linear-gradient(rgba(245, 240, 231, 0.94), rgba(245, 240, 231, 0.96)), url('${backgroundImage}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="relative z-10 mx-auto grid max-w-7xl gap-14 md:grid-cols-2 md:items-center">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#76551F]">
              Purana Ayurveda
            </span>

            <h2 className="mt-6 font-serif text-4xl leading-tight text-[#46331F] md:text-6xl">
              Eine Brücke
              <br />
              zwischen uralter
              <br />
              <span className="italic text-[#8A7658]">
                Weisheit und Gegenwart.
              </span>
            </h2>

            <p className="mt-8 text-base leading-8 text-[#76664F]">
              Bei Purana Ayurveda wird diese Weisheit achtsam
              bewahrt und verantwortungsvoll in die Gegenwart
              übertragen.
            </p>

            <p className="mt-5 text-base leading-8 text-[#76664F]">
              Durch die Bewahrung und Weitergabe der ayurvedischen
              und Hela-Wedakama-Traditionen Sri Lankas möchten wir
              einen Raum schaffen, in dem jahrtausendealtes Wissen
              und moderne Lebensrealität zusammenfinden.
            </p>

            <p className="mt-5 text-base leading-8 text-[#76664F]">
              Ayurveda bedeutet nicht nur, Krankheit zu behandeln.
              Es bedeutet, die Zusammenhänge des Lebens zu verstehen
              und bewusst im Einklang mit sich selbst und der Natur
              zu leben.
            </p>
          </div>

          <div className="relative">
            <div className="relative h-[550px] overflow-hidden rounded-t-full">
              <Image
                src="https://okdasvnzxootmbzyicrq.supabase.co/storage/v1/object/public/Booking-Images/IMages/p3.jfif"
                alt="Ayurveda und ganzheitliche Entspannung bei Purana Ayurveda"
                fill
                className="object-cover"
              />
            </div>

            <div className="absolute -bottom-6 -right-4 bg-[#D8BC83] px-8 py-7 text-center text-[#46331F] shadow-lg">
              <p className="font-serif text-3xl italic">
                Purana
              </p>
              <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.25em]">
                Ayurveda · Sri Lanka
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
