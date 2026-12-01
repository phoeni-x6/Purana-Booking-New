
"use client";

import Link from "next/link";

type ComingSoonProps = {
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  features: string[];
};

export default function ComingSoon({
  eyebrow,
  title,
  highlight,
  description,
  features,
}: ComingSoonProps) {
  return (
    <main className="coming-soon-page">
      <style>{`
        .coming-soon-page {
          min-height: 78vh;
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 90px 24px;
          background: #F5F0E7;
          color: #46331F;
          isolation: isolate;
        }

        .coming-soon-page::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -2;
          background-image:
            linear-gradient(
              135deg,
              rgba(245, 240, 231, .94) 0%,
              rgba(245, 240, 231, .88) 45%,
              rgba(245, 240, 231, .78) 100%
            ),
            url("https://okdasvnzxootmbzyicrq.supabase.co/storage/v1/object/public/Booking-Images/IMages/footer-bg.jpeg");
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
        }

        .coming-soon-page::after {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          pointer-events: none;
          background:
            radial-gradient(
              circle at 85% 15%,
              rgba(118, 85, 31, .10),
              transparent 35%
            ),
            linear-gradient(
              180deg,
              rgba(245, 240, 231, .15),
              rgba(245, 240, 231, .55)
            );
        }

        .coming-soon-decoration {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          z-index: -1;
        }

        .coming-soon-decoration.top {
          width: 430px;
          height: 430px;
          top: -210px;
          right: -100px;
          border: 1px solid rgba(118, 85, 31, .16);
          box-shadow:
            0 0 0 35px rgba(118, 85, 31, .025),
            0 0 0 75px rgba(118, 85, 31, .02);
        }

        .coming-soon-decoration.bottom {
          width: 350px;
          height: 350px;
          bottom: -190px;
          left: -100px;
          border: 1px solid rgba(118, 85, 31, .16);
          box-shadow:
            0 0 0 35px rgba(118, 85, 31, .025),
            0 0 0 75px rgba(118, 85, 31, .02);
        }

        .coming-soon-content {
          position: relative;
          z-index: 1;
          width: 100%;
          max-width: 850px;
          text-align: center;
        }

        .coming-soon-icon {
          width: 78px;
          height: 78px;
          margin: 0 auto 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(118, 85, 31, .35);
          border-radius: 50%;
          background: rgba(245, 240, 231, .8);
          color: #76551F;
          box-shadow: 0 8px 25px rgba(70, 51, 31, .08);
          backdrop-filter: blur(8px);
        }

        .coming-soon-icon svg {
          width: 35px;
          height: 35px;
        }

        .coming-soon-eyebrow {
          margin-bottom: 18px;
          color: #76551F;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: .22em;
          text-transform: uppercase;
        }

        .coming-soon-title {
          margin: 0;
          color: #46331F;
          font-family: "Lora", Georgia, serif;
          font-size: clamp(42px, 7vw, 76px);
          font-weight: 500;
          line-height: 1.12;
          letter-spacing: -.04em;
        }

        .coming-soon-highlight {
          display: block;
          color: #76551F;
          font-style: italic;
        }

        .coming-soon-description {
          max-width: 590px;
          margin: 24px auto 0;
          color: #76664F;
          font-size: 16px;
          line-height: 1.9;
        }

        .coming-soon-divider {
          width: 75px;
          height: 2px;
          margin: 32px auto;
          background: #D8BC83;
        }

        .coming-soon-features {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 12px;
          margin: 0 auto 38px;
          padding: 0;
          list-style: none;
        }

        .coming-soon-features li {
          padding: 10px 16px;
          border: 1px solid rgba(118, 85, 31, .25);
          border-radius: 999px;
          background: rgba(250, 247, 240, .8);
          color: #46331F;
          font-size: 12px;
          backdrop-filter: blur(6px);
          transition: all .25s ease;
        }

        .coming-soon-features li:hover {
          border-color: #D8BC83;
          background: #FAF7F0;
          transform: translateY(-2px);
        }

        .coming-soon-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          min-height: 52px;
          padding: 14px 26px;
          border: 1px solid #46331F;
          border-radius: 999px;
          background: #46331F;
          color: #FAF7F0;
          font-size: 13px;
          font-weight: 600;
          text-decoration: none;
          transition: all .25s ease;
        }

        .coming-soon-button:hover {
          transform: translateY(-3px);
          border-color: #76551F;
          background: #76551F;
          box-shadow: 0 8px 22px rgba(70, 51, 31, .15);
        }

        .coming-soon-note {
          margin-top: 22px;
          color: #8A7658;
          font-size: 11px;
          letter-spacing: .04em;
        }

        @media (max-width: 600px) {
          .coming-soon-page {
            min-height: 75vh;
            padding: 70px 20px;
          }

          .coming-soon-title {
            font-size: 46px;
          }

          .coming-soon-description {
            font-size: 14px;
          }

          .coming-soon-features {
            gap: 8px;
          }

          .coming-soon-features li {
            font-size: 11px;
            padding: 9px 12px;
          }
        }
      `}</style>

      <div
        aria-hidden="true"
        className="coming-soon-decoration top"
      />

      <div
        aria-hidden="true"
        className="coming-soon-decoration bottom"
      />

      <div className="coming-soon-content">
        <div className="coming-soon-icon">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 21c-4-2.2-7-6-7-10.5C5 6 8 3 12 3s7 3 7 7.5c0 4.5-3 8.3-7 10.5Z" />
            <path d="M12 21V8" />
            <path d="M12 15c-2.5-1-4-2.5-5-4" />
            <path d="M12 12c2.5-1 4-2.5 5-4" />
          </svg>
        </div>

        <p className="coming-soon-eyebrow">{eyebrow}</p>

        <h1 className="coming-soon-title">
          {title}
          <span className="coming-soon-highlight">{highlight}</span>
        </h1>

        <p className="coming-soon-description">{description}</p>

        <div className="coming-soon-divider" />

        <ul className="coming-soon-features">
          {features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>

        <Link href="/" className="coming-soon-button">
          Explore Purana Ayurveda <span aria-hidden="true">→</span>
        </Link>

        <p className="coming-soon-note">
          A little more time. A lot more wellbeing.
        </p>
      </div>
    </main>
  );
}
