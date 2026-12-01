
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const menus = {
  treatments: [
    {
      title: "Steinberg am See",
      description: "Behandlungen, Tages-Retreats und private Chalet-Retreats",
      href: "/retreats/steinberg-am-see",
    },
    {
      title: "Marktredwitz",
      description: "Persönliche Ayurveda-Betreuung",
      href: "/retreats/marktredwitz",
    },
    {
      title: "Retreats in Deutschland",
      description: "Private Retreats und Gruppen-Retreats",
      href: "/retreats/germany",
    },
  ],
  online: [
    {
      title: "Online-Beratung & Wellness",
      description: "Individuelle Online-Sitzungen",
      href: "/online",
    },
    {
      title: "E-Books",
      description: "Detox- und saisonale Ratgeber",
      href: "/online/ebooks",
    },
  ],
  learn: [
    {
      title: "Kostenloser Dosha-Test",
      description: "Entdecke deine Konstitution",
      href: "/en/dosha-quiz",
    },
    {
      title: "Podcast",
      description: "Gespräche mit Lakshani",
      href: "/learn/podcast",
    },
    {
      title: "Veranstaltungen und Seminare",
      description: "Live-Online-Sitzungen",
      href: "/learn/member-seminars",
    },
  ],
};

type MenuName = keyof typeof menus;

const menuLabels: Record<MenuName, string> = {
  treatments: "Behandlungen & Retreats",
  online: "Online-Wohlbefinden",
  learn: "Weitere Dienstleistungen",
};

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState<MenuName | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const router = useRouter();

  // Authentication status
  const [userName, setUserName] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [signingOut, setSigningOut] = useState(false);
  const [authError, setAuthError] = useState("");

  function closeMenus() {
    setOpenMenu(null);
    setMobileOpen(false);
  }

  // Fetch customer's first name from profiles table
  useEffect(() => {
    const supabase = createClient();
    let active = true;

    async function loadUserName(userId: string | undefined) {
      if (!userId) {
        if (active) setUserName(null);
        return;
      }

      const { data, error } = await supabase
        .from("profiles")
        .select("first_name")
        .eq("id", userId)
        .single();

      if (!active) return;

      if (!error && data?.first_name) {
        setUserName(data.first_name);
      } else {
        setUserName(null);
      }
    }

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      const userId = session?.user?.id;

      if (!userId) {
        setUserName(null);
        setAuthLoading(false);
        return;
      }

      // Defer profile query until after the auth callback
      setTimeout(() => {
        if (active) {
          loadUserName(userId);
        }
      }, 0);
    });

    async function initializeAuth() {
      const { data, error } = await supabase.auth.getUser();

      if (!active) return;

      if (error || !data.user) {
        setUserName(null);
      } else {
        await loadUserName(data.user.id);
      }

      if (active) {
        setAuthLoading(false);
      }
    }

    initializeAuth();

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  // Sign out
  async function handleSignOut() {
    if (signingOut) return;

    setSigningOut(true);
    setAuthError("");

    const supabase = createClient();

    const { error } = await supabase.auth.signOut();

    if (error) {
      setAuthError("Abmelden nicht möglich. Bitte versuche es erneut.");
      setSigningOut(false);
      return;
    }

    setUserName(null);
    closeMenus();

    router.replace("/");
    router.refresh();
  }

  return (
    <>
      <style>{`
        .purana-sticky-wrapper {
          position: sticky;
          top: 0;
          z-index: 1000;
          width: 100%;
        }

        /* Utility bar */
        .purana-utility-bar {
          background: #46331F;
          color: #F5F0E7;
        }

        .purana-utility-inner {
          width: 100%;
          max-width: 1280px;
          min-height: 30px;
          margin: 0 auto;
          padding: 5px 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .purana-utility-inner p,
        .purana-utility-links a {
          margin: 0;
          font-size: 11px;
        }

        .purana-utility-links {
          display: flex;
          align-items: center;
          gap: 18px;
        }

        .purana-utility-links a {
          color: inherit;
          text-decoration: none;
          transition: color .2s;
        }

        .purana-utility-links a:hover {
          color: #D8BC83;
        }

        /* Main navigation */
        .purana-nav-shell {
          position: relative;
          width: 100%;
          background: #F5F0E7;
          color: #46331F;
          border-bottom: 1px solid rgba(118, 85, 31, .18);
          box-shadow: 0 3px 12px rgba(70, 51, 31, .05);
        }

        .purana-nav-inner {
          width: 100%;
          max-width: 1280px;
          min-height: 76px;
          margin: 0 auto;
          padding: 12px 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
        }

        /* Logo */
        .purana-logo {
          width: 140px;
          height: 48px;
          flex: 0 0 140px;
          display: flex;
          align-items: center;
          overflow: hidden;
        }

        .purana-logo img {
          display: block;
          width: 100%;
          max-height: 48px;
          object-fit: contain;
          object-position: left center;
        }

        /* Mobile menu toggle */
        .purana-menu-toggle {
          display: none;
          align-items: center;
          justify-content: center;
          width: 42px;
          height: 42px;
          border: 1px solid rgba(118, 85, 31, .25);
          border-radius: 50%;
          background: transparent;
          color: #46331F;
          font-size: 21px;
          cursor: pointer;
          transition: background .2s, color .2s;
        }

        .purana-menu-toggle:hover {
          background: #EDE3D2;
          color: #76551F;
        }

        /* Navigation links */
        .purana-navigation {
          display: flex;
          flex: 1 1 auto;
          align-items: center;
          justify-content: flex-end;
          gap: 2px;
          min-width: 0;
        }

        .purana-nav-link,
        .purana-dropdown-trigger {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          padding: 12px 10px;
          border: 0;
          border-radius: 999px;
          background: transparent;
          color: #46331F;
          font-family: inherit;
          font-size: 13px;
          line-height: 1.4;
          text-decoration: none;
          white-space: nowrap;
          cursor: pointer;
          transition: background .2s, color .2s;
        }

        .purana-nav-link:hover,
        .purana-dropdown-trigger:hover,
        .purana-dropdown-trigger.is-open {
          background: #EDE3D2;
          color: #76551F;
        }

        /* Dropdown */
        .purana-dropdown {
          position: relative;
          flex: 0 0 auto;
        }

        .purana-dropdown-panel {
          position: absolute;
          top: calc(100% + 12px);
          left: 0;
          z-index: 1100;
          width: 310px;
          padding: 12px;
          border: 1px solid rgba(118, 85, 31, .2);
          border-radius: 16px;
          background: #FAF7F0;
          box-shadow: 0 18px 40px rgba(70, 51, 31, .14);
        }

        .purana-dropdown-heading {
          padding: 8px 10px 10px;
          color: #76551F;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: .16em;
          text-transform: uppercase;
        }

        .purana-dropdown-item {
          display: block;
          padding: 11px 10px;
          border-radius: 10px;
          text-decoration: none;
          transition: background .2s;
        }

        .purana-dropdown-item:hover {
          background: #EDE3D2;
        }

        .purana-dropdown-item strong {
          display: block;
          color: #46331F;
          font-size: 13px;
          font-weight: 600;
        }

        .purana-dropdown-item span {
          display: block;
          margin-top: 4px;
          color: #76664F;
          font-size: 11px;
          line-height: 1.6;
        }

        /* Language selector */
        .purana-language {
          display: flex;
          align-items: center;
          gap: 7px;
          padding: 0 8px;
          font-size: 11px;
          white-space: nowrap;
          color: #46331F;
        }

        .purana-language a {
          color: #76664F;
          text-decoration: none;
          transition: color .2s;
        }

        .purana-language a:hover {
          color: #76551F;
        }

        /* Authentication */
        .purana-auth-links {
          display: flex;
          align-items: center;
          gap: 9px;
          margin-left: 5px;
          flex: 0 0 auto;
        }

        .purana-login-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 42px;
          padding: 10px 15px;
          border: 1px solid transparent;
          border-radius: 999px;
          background: transparent;
          color: #46331F;
          font-size: 13px;
          font-weight: 600;
          text-decoration: none;
          white-space: nowrap;
          transition: all .2s;
        }

        .purana-login-button:hover {
          border-color: rgba(118, 85, 31, .25);
          background: #EDE3D2;
          color: #76551F;
        }

        .purana-signup-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          min-height: 44px;
          padding: 11px 20px;
          border: 1px solid #76551F;
          border-radius: 999px;
          background: #76551F;
          color: #F5F0E7;
          font-family: inherit;
          font-size: 13px;
          font-weight: 700;
          text-decoration: none;
          white-space: nowrap;
          cursor: pointer;
          transition: all .25s;
        }

        .purana-signup-button:hover {
          border-color: #46331F;
          background: #46331F;
          color: #F5F0E7;
          transform: translateY(-1px);
        }

        .purana-signup-button span {
          transition: transform .2s;
        }

        .purana-signup-button:hover span {
          transform: translateX(3px);
        }

        .purana-signup-button:disabled {
          cursor: wait;
          opacity: .65;
          transform: none;
        }

        /* Authentication error */
        .purana-auth-error {
          position: absolute;
          right: 20px;
          top: calc(100% + 8px);
          z-index: 1200;
          padding: 10px 14px;
          border: 1px solid #76551F;
          border-radius: 10px;
          background: #FAF7F0;
          color: #76551F;
          font-size: 12px;
          box-shadow: 0 5px 15px rgba(70, 51, 31, .08);
        }

        @media (min-width: 768px) {
          .purana-navigation {
            display: flex !important;
          }

          .purana-menu-toggle {
            display: none !important;
          }
        }

        /* Tablet */
        @media (max-width: 1100px) and (min-width: 768px) {
          .purana-nav-inner {
            gap: 7px;
            padding-left: 14px;
            padding-right: 14px;
          }

          .purana-logo {
            width: 95px;
            flex-basis: 95px;
          }

          .purana-nav-link,
          .purana-dropdown-trigger {
            padding: 10px 6px;
            font-size: 11px;
            gap: 4px;
          }

          .purana-language {
            padding: 0 4px;
            gap: 4px;
          }

          .purana-auth-links {
            gap: 3px;
            margin-left: 0;
          }

          .purana-login-button {
            padding: 9px 9px;
            font-size: 11px;
          }

          .purana-signup-button {
            padding: 10px 12px;
            font-size: 11px;
          }
        }

        /* Mobile */
        @media (max-width: 767px) {
          .purana-nav-inner {
            min-height: 68px;
            padding: 10px 18px;
          }

          .purana-logo {
            width: 125px;
            height: 44px;
            flex-basis: 125px;
          }

          .purana-menu-toggle {
            display: inline-flex;
          }

          .purana-navigation {
            display: none;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            z-index: 1050;
            max-height: calc(100vh - 110px);
            overflow-y: auto;
            flex-direction: column;
            align-items: stretch;
            justify-content: flex-start;
            gap: 3px;
            padding: 14px 18px 20px;
            border-top: 1px solid rgba(118, 85, 31, .2);
            background: #F5F0E7;
            box-shadow: 0 15px 25px rgba(70, 51, 31, .12);
          }

          .purana-navigation.is-mobile-open {
            display: flex;
          }

          .purana-nav-link,
          .purana-dropdown-trigger {
            width: 100%;
            min-height: 43px;
            justify-content: space-between;
            padding: 12px 14px;
            font-size: 14px;
            text-align: left;
          }

          .purana-dropdown {
            width: 100%;
          }

          .purana-dropdown-panel {
            position: static;
            width: 100%;
            margin: 4px 0 8px;
            padding: 8px;
            box-shadow: none;
          }

          .purana-language {
            padding: 12px 14px;
          }

          .purana-auth-links {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px;
            margin: 8px 0 0;
            padding-top: 14px;
            border-top: 1px solid rgba(118, 85, 31, .2);
          }

          .purana-login-button,
          .purana-signup-button {
            width: 100%;
            min-height: 46px;
            justify-content: center;
          }

          .purana-utility-inner {
            padding: 6px 12px;
          }

          .purana-utility-inner p,
          .purana-utility-links a {
            font-size: 9px;
          }

          .purana-utility-links {
            gap: 9px;
          }

          .purana-auth-error {
            position: static;
            margin-top: 10px;
          }
        }

        @media (max-width: 390px) {
          .purana-utility-inner p {
            max-width: 145px;
            line-height: 1.4;
          }

          .purana-utility-links {
            gap: 7px;
          }

          .purana-utility-links a {
            font-size: 8px;
          }
        }
      `}</style>

      <div className="purana-sticky-wrapper">
        {/* Utility bar */}
        <div className="purana-utility-bar">
          <div className="purana-utility-inner">
            <p>
              <span
                aria-hidden="true"
                style={{
                  display: "inline-block",
                  width: 18,
                  height: 1,
                  background: "#D8BC83",
                  verticalAlign: "middle",
                  marginRight: 8,
                }}
              />
              Traditionelles Wissen. Persönliches Wohlbefinden.
            </p>

            <div className="purana-utility-links">
              <Link href="https://bookeo.com/purana-ayurveda/buyvoucher">
                Geschenkgutscheine
              </Link>
              <Link href="https://nivartana.com/">Nivartana-Shop</Link>
              <a href="https://wa.me/+491759479619">WhatsApp ↗</a>
            </div>
          </div>
        </div>

        {/* Main navigation */}
        <header className="purana-nav-shell">
          <div className="purana-nav-inner">
            {/* Logo */}
            <Link
              href="/"
              className="purana-logo"
              aria-label="Purana Ayurveda Startseite"
              onClick={closeMenus}
            >
              <img
                src="https://okdasvnzxootmbzyicrq.supabase.co/storage/v1/object/public/Booking-Images/purana_logo.webp"
                alt="Purana Ayurveda"
              />
            </Link>

            {/* Mobile menu button */}
            <button
              type="button"
              className="purana-menu-toggle"
              aria-label={
                mobileOpen ? "Navigation schließen" : "Navigation öffnen"
              }
              aria-expanded={mobileOpen}
              aria-controls="purana-navigation"
              onClick={() => {
                setMobileOpen((current) => !current);
                setOpenMenu(null);
              }}
            >
              {mobileOpen ? "×" : "☰"}
            </button>

            <nav
              id="purana-navigation"
              className={`purana-navigation ${
                mobileOpen ? "is-mobile-open" : ""
              }`}
            >
              <Link
                href="/"
                className="purana-nav-link"
                onClick={closeMenus}
              >
                Startseite
              </Link>

              {/* Dropdown menus */}
              {(Object.keys(menus) as MenuName[]).map((name) => (
                <div className="purana-dropdown" key={name}>
                  <button
                    type="button"
                    className={`purana-dropdown-trigger ${
                      openMenu === name ? "is-open" : ""
                    }`}
                    aria-expanded={openMenu === name}
                    onClick={() =>
                      setOpenMenu((current) =>
                        current === name ? null : name
                      )
                    }
                  >
                    {menuLabels[name]}
                    <span aria-hidden="true">
                      {openMenu === name ? "⌃" : "⌄"}
                    </span>
                  </button>

                  {openMenu === name && (
                    <div className="purana-dropdown-panel">
                      <div className="purana-dropdown-heading">
                        {menuLabels[name]}
                      </div>

                      {menus[name].map((item) => (
                        <Link
                          href={item.href}
                          key={item.title}
                          className="purana-dropdown-item"
                          onClick={closeMenus}
                        >
                          <strong>{item.title}</strong>
                          <span>{item.description}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {/* About Us */}
              <Link
                href="/about"
                className="purana-nav-link"
                onClick={closeMenus}
              >
                Über uns
              </Link>

              {/* About Ayurveda */}
              <Link
                href="/about-ayurveda"
                className="purana-nav-link"
                onClick={closeMenus}
              >
                Über Ayurveda
              </Link>

              {/* Language selector 
              <div className="purana-language">
                <strong>EN</strong>
                <span style={{ color: "rgba(118, 85, 31, .35)" }}>|</span>
                <Link href="/de" onClick={closeMenus}>
                  DE
                </Link>
              </div> */}

              {/* Authentication */}
              <div className="purana-auth-links">
                {authLoading ? (
                  <span className="purana-login-button">
                    Wird geladen...
                  </span>
                ) : userName ? (
                  <>
                    <span
                      className="purana-login-button"
                      style={{ cursor: "default" }}
                    >
                      Hallo, {userName}
                    </span>

                    <button
                      type="button"
                      className="purana-signup-button"
                      onClick={handleSignOut}
                      disabled={signingOut}
                    >
                      {signingOut ? "Abmeldung läuft..." : "Abmelden"}
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      href="/login"
                      className="purana-login-button"
                      onClick={closeMenus}
                    >
                      Anmelden
                    </Link>

                    <Link
                      href="/signup"
                      className="purana-signup-button"
                      onClick={closeMenus}
                    >
                      Registrieren
                      <span aria-hidden="true">→</span>
                    </Link>
                  </>
                )}
              </div>

              {authError && (
                <p className="purana-auth-error" role="alert">
                  {authError}
                </p>
              )}
            </nav>
          </div>
        </header>
      </div>
    </>
  );
}
