export default function Topbar({ music }) {
  const label = music.isPlaying
    ? "Couper la musique"
    : music.isUnavailable
      ? "Son non disponible"
      : "Activer la musique";

  return (
    <header className="topbar">
      <a
        className="brand group flex items-center gap-3"
        href="./"
        aria-label="Un petit Oui, accueil"
      >
        <span className="brand-seal" aria-hidden="true">
          ♥
        </span>
        <span className="flex flex-col leading-none">
          <span className="brand-name font-royal text-[0.7rem] font-semibold tracking-[0.2em] text-cream-50 sm:text-[0.8rem]">
            UN PETIT OUI
          </span>
          <span className="mt-1.5 hidden font-royal text-[0.42rem] tracking-[0.32em] text-gold-300/70 sm:block">
            INVITATION DU CŒUR
          </span>
        </span>
      </a>

      <div className="music-dock-wrap">
        <div className="music-dock" role="group" aria-label="Musique d'ambiance">
          <button
            className="music-arrow"
            type="button"
            aria-label="Morceau précédent"
            title="Morceau précédent"
            onClick={music.previous}
          >
            <span aria-hidden="true">‹</span>
          </button>

          <button
            className="music-toggle"
            id="soundToggle"
            type="button"
            aria-pressed={music.isPlaying}
            aria-label={`${label} — ${music.track.title}`}
            title={`${music.track.title} — ${music.track.artist}`}
            onClick={music.toggle}
          >
            <span className="music-toggle__icon" aria-hidden="true">
              ♫
            </span>
            <span className="hidden sm:inline">
              {music.isPlaying
                ? "Couper la musique"
                : music.isUnavailable
                  ? "Son indisponible"
                  : "Activer la musique"}
            </span>
            <span className="music-toggle__label-mobile sm:hidden">
              Musique
            </span>
            <span
              className={`music-bars ${music.isPlaying ? "is-playing" : ""}`}
              aria-hidden="true"
            >
              <span />
              <span />
              <span />
            </span>
          </button>

          <button
            className="music-arrow"
            type="button"
            aria-label="Morceau suivant"
            title="Morceau suivant"
            onClick={music.next}
          >
            <span aria-hidden="true">›</span>
          </button>
        </div>
        <p className="music-dock__title" aria-live="polite">
          {music.track.title} · {music.trackIndex + 1}/{music.trackCount}
        </p>
      </div>
      <span className="topbar__line" aria-hidden="true" />
    </header>
  );
}
