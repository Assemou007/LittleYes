import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { makeInviteLink, makeWhatsAppLink } from "../lib/invite.js";
import { BRAND } from "../lib/content.js";
import { responsesEnabledFor } from "../lib/respond.js";

function WhatsAppIcon() {
  return (
    <svg
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function ShareOptionsIcon() {
  return (
    <svg
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" />
    </svg>
  );
}

export default function SharePanel({ invite, onEdit }) {
  const [status, setStatus] = useState("");
  const [qrOpen, setQrOpen] = useState(false);
  const [qrData, setQrData] = useState("");
  const [canNativeShare] = useState(
    () =>
      typeof navigator !== "undefined" &&
      typeof navigator.share === "function",
  );

  const link = makeInviteLink(invite);
  const whatsappLink = makeWhatsAppLink(invite);

  useEffect(() => {
    if (!qrOpen || qrData) return undefined;
    let alive = true;
    QRCode.toDataURL(link, {
      margin: 1,
      width: 440,
      errorCorrectionLevel: "M",
      color: { dark: "#3f1320", light: "#fff8ef" },
    })
      .then((url) => {
        if (alive) setQrData(url);
      })
      .catch(() => {
        if (alive) setQrOpen(false);
      });
    return () => {
      alive = false;
    };
  }, [qrOpen, qrData, link]);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setStatus("Lien copié ! Vous pouvez le coller dans WhatsApp.");
    } catch {
      setStatus(
        "La copie automatique n'est pas disponible. Copiez l'adresse affichée ci-dessus.",
      );
    }
  };

  const nativeShare = async () => {
    try {
      await navigator.share({
        title: BRAND,
        text: `J'ai une petite question pour toi, ${invite.recipient} 💌`,
        url: link,
      });
    } catch (error) {
      if (error.name !== "AbortError") {
        setStatus(
          "Le partage n'a pas abouti. Essayez « Copier le lien » ou WhatsApp.",
        );
      }
    }
  };

  return (
    <div className="share-panel">
      <div className="share-panel__rule" aria-hidden="true">
        <span>♥</span>
      </div>

      <p className="eyebrow-row justify-center">
        <span className="eyebrow-rule" aria-hidden="true" />
        L'invitation est prête
        <span className="eyebrow-rule eyebrow-rule--right" aria-hidden="true" />
      </p>

      <h2 className="share-panel__title">Envoyez-la à {invite.recipient}</h2>
      <p className="share-panel__text">
        Un lien personnel, rien que pour {invite.recipient}. La carte s'ouvrira,
        votre mot apparaîtra… et il faudra choisir entre « Oui » et « Non ».
      </p>

      <div className="share-panel__actions">
        <a
          className="btn-primary"
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon />
          Partager sur WhatsApp
        </a>
        <button className="btn-outline" type="button" onClick={copyLink}>
          Copier le lien
        </button>
      </div>

      <p className="share-panel__link" title={link}>
        {link}
      </p>

      <p className="status" role="status">
        {status}
      </p>

      {qrOpen && (
        <div className="share-qr">
          {qrData ? (
            <img
              className="share-qr__img"
              src={qrData}
              alt={`QR code du lien vers l'invitation pour ${invite.recipient}`}
            />
          ) : (
            <p className="share-qr__wait">Création du QR code…</p>
          )}
          <p className="share-qr__caption">
            Scannez ce code pour ouvrir la carte sur un téléphone.
          </p>
        </div>
      )}

      <div className="share-panel__more">
        <button
          className="link-soft"
          type="button"
          aria-expanded={qrOpen}
          onClick={() => setQrOpen((open) => !open)}
        >
          {qrOpen ? "Masquer le QR code" : "Afficher le QR code"}
        </button>
        {canNativeShare && (
          <button className="link-soft" type="button" onClick={nativeShare}>
            <ShareOptionsIcon />
            Autres options de partage
          </button>
        )}
        <button className="link-soft" type="button" onClick={onEdit}>
          Modifier l'invitation
        </button>
      </div>

      <p className="share-panel__note">
        La carte tient dans le lien. Seule votre adresse e-mail, si vous l'avez
        donnée, est gardée sur le serveur pour recevoir la réponse.
      </p>
      {responsesEnabledFor(invite) && (
        <p className="share-panel__note">
          Les réponses « Oui » et « Non » vous seront transmises par e-mail.
        </p>
      )}
    </div>
  );
}
