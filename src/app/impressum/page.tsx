import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Impressum | Purana Ayurveda",
  description: "Impressum und Anbieterkennzeichnung von Purana Ayurveda.",
};

const linkClass =
  "text-[#A66C4E] underline underline-offset-4 transition hover:text-[#C14C38]";

const headingClass = "font-serif text-2xl text-[#354B38]";

function OwnerAddress() {
  return (
    <>
      Liyaniya Kumarage Piumi Sathsarani Lakshani Perera
      <br />
      Bahnhofstraße 14
      <br />
      92431 Neunburg vorm Wald
      <br />
      Deutschland
    </>
  );
}

export default function ImpressumPage() {
  return (
    <div
      lang="de"
      className="min-h-screen bg-[#F7F3EA] px-5 py-20 text-[#514C3D] sm:px-8"
    >
      <div className="mx-auto max-w-3xl">
        <h1 className="font-serif text-4xl leading-tight text-[#354B38] sm:text-5xl">
          Impressum
        </h1>

        <div className="mt-10 space-y-10 border-t border-[#E3D9C6] pt-10 text-sm leading-7 sm:text-base sm:leading-8">
          <section>
            <h2 className={headingClass}>
              Angaben gemäß § 5 DDG (Digitale-Dienste-Gesetz)
            </h2>
            <p className="mt-4">
              Purana Ayurveda
              <br />
              Kleinunternehmen
            </p>
            <address className="mt-4 not-italic">
              Inhaberin:
              <br />
              <OwnerAddress />
            </address>
            <p className="mt-4">
              Telefon:{" "}
              <a href="tel:+491759479619" className={linkClass}>
                +49 175 9479619
              </a>
              <br />
              E-Mail:{" "}
              <a href="mailto:info@nivartana.eu" className={linkClass}>
                info@purana-ayurveda.de
              </a>
            </p>
          </section>

          <section>
            <h2 className={headingClass}>
              Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV
            </h2>
            <address className="mt-4 not-italic">
              <OwnerAddress />
            </address>
          </section>

          <section>
            <h2 className={headingClass}>EU-Streitschlichtung</h2>
            <p className="mt-4">
              Die Europäische Kommission stellt eine Plattform zur
              Online-Streitbeilegung bereit:{" "}
              <a
                href="https://ec.europa.eu/consumers/odr/"
                target="_blank"
                rel="noopener noreferrer"
                className={`${linkClass} break-words`}
              >
                https://ec.europa.eu/consumers/odr/
              </a>
              <br />
              Unsere E-Mail-Adresse finden Sie oben im Impressum.
            </p>
            <p className="mt-4">
              Wir sind nicht bereit oder verpflichtet, an
              Streitbeilegungsverfahren vor einer
              Verbraucherschlichtungsstelle teilzunehmen.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
