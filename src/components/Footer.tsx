
import Link from "next/link";
import {
  FaInstagram,
  FaFacebookF,
} from "react-icons/fa";

const footerGroups = [
  {
    title: "Entdecken",
    links: [
      ["Unsere Standorte", "#locations"],
      ["Online-Beratung", "/online"],
      ["Ayurveda-Retreats", "/retreats/germany"],
      ["Lernen & Journal", "#learn"],
    ],
  },
  {
    title: "Kontakt",
    links: [
      ["Schreiben Sie uns auf WhatsApp", "https://wa.me/+491759479619"],
      ["Info@purana-ayurveda.de", "mailto:info@purana-ayurveda.de"],
      ["Kontakt", "/contact"],
    ],
  },
  {
    title: "Informationen",
    links: [
      ["Über Purana", "/about"],
      ["Impressum", "/impressum"],
      ["Datenschutzerklärung", "/privacy"],
      ["Allgemeine Geschäftsbedingungen", "/terms"],
    ],
  },
];

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/purana_ayurveda.de/",
    icon: FaInstagram,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/19YdnrdkwP/",
    icon: FaFacebookF,
  },
];

export default function Footer() {
  return (
    <footer
      id="about"
      className="relative isolate overflow-hidden bg-[#46331F] text-[#F5F0E7]"
    >
      {/* Background image */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-30 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://okdasvnzxootmbzyicrq.supabase.co/storage/v1/object/public/Booking-Images/IMages/footer-bg.jpeg')",
        }}
      />

      {/* Deep brown gradient overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20"
        style={{
          background:
            "linear-gradient(180deg, rgba(70,51,31,0.91) 0%, rgba(70,51,31,0.94) 35%, rgba(70,51,31,0.96) 70%, rgba(55,39,24,0.98) 100%)",
        }}
      />

      {/* Soft central warm glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at 50% 30%, rgba(118,85,31,0.20) 0%, transparent 70%)",
        }}
      />

      {/* Decorative background details */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full border border-[#76551F]/30"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full border border-[#76551F]/20"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-[#76551F]/20 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">

        {/* Main footer */}
        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-10 lg:py-20">

          {/* Brand column */}
          <div className="max-w-sm">
            <Link
              href="/"
              aria-label="Purana Ayurveda Startseite"
              className="group inline-flex flex-col"
            >
              <span className="font-serif text-3xl tracking-[0.12em] text-[#F5F0E7] transition-colors group-hover:text-[#D8BC83]">
                PURANA
              </span>

              <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.38em] text-[#D8BC83]">
                Ayurveda & Wohlbefinden
              </span>
            </Link>

            <p className="mt-6 max-w-xs text-sm leading-7 text-[#F5F0E7]/75">
              Wohlbefinden, verwurzelt in Tradition. Fürsorge, die sich an
              Ihrem Alltag orientiert. Entdecken Sie mit der Weisheit des
              Ayurveda einen ausgeglicheneren Lebensstil.
            </p>

            {/* Social links */}
            <div className="mt-7">
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D8BC83]">
                Begleiten Sie uns auf unserem Weg
              </p>

              <div className="flex gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="grid h-10 w-10 place-items-center rounded-full border border-[#F5F0E7]/30 bg-[#F5F0E7]/10 text-lg text-[#F5F0E7] transition-all duration-300 hover:-translate-y-1 hover:border-[#76551F] hover:bg-[#76551F] hover:text-[#F5F0E7]"
                    >
                      <Icon />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Footer link groups */}
          {footerGroups.map((group) => (
            <div key={group.title}>
              <h3 className="mb-5 font-serif text-lg text-[#F5F0E7]">
                {group.title}
              </h3>

              <div className="mb-5 h-px w-10 bg-[#76551F]" />

              <ul className="space-y-3.5">
                {group.links.map(([label, href]) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="group inline-flex items-center gap-2 text-sm text-[#F5F0E7]/75 transition-colors duration-200 hover:text-[#D8BC83]"
                    >
                      <span className="h-1 w-1 rounded-full bg-[#76551F]/90 transition-all duration-200 group-hover:scale-150 group-hover:bg-[#D8BC83]" />

                      <span>{label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Wellness statement */}
        <div className="border-t border-[#F5F0E7]/20 py-7">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <p className="font-serif text-base italic text-[#F5F0E7]">
              &ldquo;Ein natürlicher Weg zurück zu mehr Balance.&rdquo;
            </p>

            <a
              href="#top"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#D8BC83] transition-colors hover:text-[#F5F0E7]"
            >
              Nach oben

              <span aria-hidden="true" className="text-base">
                ↑
              </span>
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col justify-between gap-3 border-t border-[#F5F0E7]/15 py-5 text-xs text-[#F5F0E7]/60 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Purana Ayurveda. Alle Rechte vorbehalten.
          </p>
        </div>
      </div>
    </footer>
  );
}
