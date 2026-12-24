import { useEffect, useState } from "react";
import usdtQr from "../assets/usdt-qr.svg";

const USDT_ADDRESS = "0x902e5E8751CE7DdF9c7903BB7FB3ed965BbcAfca";
const MOOV_NUMBER = "0160101460";

const LINKS = [
  {
    label: "GitHub",
    href: "https://github.com/Assemou007",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.27-.01-1.17-.02-2.12-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18.92-.26 1.91-.39 2.89-.39.98 0 1.97.13 2.89.39 2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.27 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/calos-assemou",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.59 0 4.25 2.36 4.25 5.43v6.31ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61590299736308",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.41 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.01 1.79-4.67 4.53-4.67 1.31 0 2.68.23 2.68.23v2.95h-1.51c-1.49 0-1.96.93-1.96 1.88v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07Z" />
      </svg>
    ),
  },
  {
    label: "E-mail",
    href: "mailto:calosai007@gmail.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    ),
  },
];

function CopyButton({ value, label, copiedLabel, className }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button type="button" onClick={copy} className={className}>
      {copied ? copiedLabel : label}
    </button>
  );
}

function DonationModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    function onKey(e) {
      if (e.key === "Escape") onClose();
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Soutenir le projet"
        className="relative max-h-[90vh] w-full max-w-sm overflow-y-auto rounded-2xl border border-gold-300/25 bg-[#1b140e] p-5 text-left text-cream-100/80 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer"
          className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-gold-300/20 text-lg text-cream-100/70 transition-colors hover:border-gold-300/50 hover:text-gold-300"
        >
          ×
        </button>
        <h2 className="pr-8 font-display text-lg text-cream-50">
          Soutenir le projet
        </h2>

        <div className="mt-4 rounded-xl border border-gold-300/20 bg-black/25 p-4 text-[0.75rem] leading-relaxed text-cream-100/75">
          <p className="font-semibold text-cream-50">
            Mobile Money — Bénin (Moov)
          </p>
          <p className="mt-2 font-mono text-[0.9rem] text-cream-100/90">
            01 60 10 14 60
          </p>
          <CopyButton
            value={MOOV_NUMBER}
            label="Copier le numéro"
            copiedLabel="Numéro copié"
            className="btn-outline mt-3 text-[0.68rem]"
          />
          <p className="mt-3 text-cream-100/55">
            Envoyez le montant par Moov Money au Bénin.
          </p>
        </div>

        <div className="mt-3 rounded-xl border border-gold-300/20 bg-black/25 p-4 text-[0.75rem] leading-relaxed text-cream-100/75">
          <p className="font-semibold text-cream-50">
            USDT — BNB Smart Chain (BEP-20)
          </p>
          <img
            src={usdtQr}
            alt="QR code de l'adresse USDT"
            className="mx-auto mt-3 h-44 w-44 rounded-xl bg-white p-2"
          />
          <p className="mt-2 break-all font-mono text-[0.7rem] text-cream-100/90">
            {USDT_ADDRESS}
          </p>
          <CopyButton
            value={USDT_ADDRESS}
            label="Copier l'adresse"
            copiedLabel="Adresse copiée"
            className="btn-outline mt-3 text-[0.68rem]"
          />
          <p className="mt-3 text-cream-100/55">
            Envoyez uniquement de l'USDT sur le réseau BNB Smart Chain
            (BEP-20). Un autre réseau ou une autre crypto seront perdus.
          </p>
        </div>
      </div>
    </div>
  );
}

export function SupportDock() {
  const [donationOpen, setDonationOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setDonationOpen(true)}
        className="support-dock"
        aria-haspopup="dialog"
        aria-label="Soutenir le projet"
      >
        <span className="support-dock__heart" aria-hidden="true">
          ♥
        </span>
        <span>Soutenir</span>
        <span className="hidden sm:inline">le projet</span>
      </button>
      <DonationModal
        open={donationOpen}
        onClose={() => setDonationOpen(false)}
      />
    </>
  );
}

export default function Footer() {
  return (
    <footer className="relative z-10 mt-auto border-t border-gold-300/10 px-5 py-6 text-cream-100/70 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <span className="font-display text-base text-cream-50">
            Un petit Oui
          </span>
          <span className="text-[0.72rem] text-cream-100/55">
            Créé par Calos Assemou — fait avec ♥
          </span>
        </div>

        <div className="flex items-center gap-2">
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={link.label}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold-300/20 text-cream-100/70 transition-colors hover:border-gold-300/50 hover:text-gold-300"
            >
              <span className="h-5 w-5">{link.icon}</span>
            </a>
          ))}
        </div>
      </div>

      <p className="mx-auto mt-5 max-w-7xl border-t border-gold-300/10 pt-4 text-center text-[0.7rem] text-cream-100/45">
        Une invitation qui vient du cœur ♥
      </p>
    </footer>
  );
}
