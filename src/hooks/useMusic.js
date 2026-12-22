import { useCallback, useEffect, useRef, useState } from "react";
import clairDeLune from "../assets/music/clair-de-lune.mp3";
import gymnopedie from "../assets/music/gymnopedie.mp3";
import nocturneOp9 from "../assets/music/nocturne-op9-no1.mp3";
import nocturneOp15 from "../assets/music/nocturne-op15-no1.mp3";

// Enregistrements libres de droits (domaine public / CC0, via Wikimedia Commons
// et Musopen), hébergés localement : aucun appel à un service externe.
export const TRACKS = [
  {
    id: "clair-de-lune",
    title: "Clair de Lune",
    artist: "Claude Debussy",
    src: clairDeLune,
  },
  {
    id: "gymnopedie",
    title: "Gymnopédie n° 1",
    artist: "Erik Satie — Robin Alciatore",
    src: gymnopedie,
  },
  {
    id: "nocturne-op9",
    title: "Nocturne op. 9 n° 1",
    artist: "Frédéric Chopin — Musopen",
    src: nocturneOp9,
  },
  {
    id: "nocturne-op15",
    title: "Nocturne op. 15 n° 1",
    artist: "Frédéric Chopin — Musopen",
    src: nocturneOp15,
  },
];

const FADE_IN_MS = 600;
const FADE_OUT_MS = 320;
const TARGET_VOLUME = 0.85;

export function useMusic() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isUnavailable, setIsUnavailable] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const audioRef = useRef(null);
  const frameRef = useRef(0);
  const tokenRef = useRef(0);
  const attemptRef = useRef(0);
  const playingRef = useRef(false);
  const userStoppedRef = useRef(false);
  const trackIndexRef = useRef(0);
  const playRef = useRef(null);

  const track = TRACKS[trackIndex];
  trackIndexRef.current = trackIndex;

  // Crée l'élément audio une seule fois.
  const getAudio = useCallback(() => {
    if (audioRef.current) return audioRef.current;

    const audio = new Audio();
    // Le MP3 ne se télécharge pas en même temps que le reste de la page :
    // play() le charge dès que le site est prêt.
    audio.preload = "none";
    audio.loop = false;
    audio.playsInline = true;
    audio.setAttribute("playsinline", "");
    audio.volume = 0;
    audio.addEventListener("error", () => {
      setIsUnavailable(true);
      setIsPlaying(false);
      playingRef.current = false;
    });
    // À la fin d'un morceau, on passe automatiquement au suivant.
    audio.addEventListener("ended", () => {
      if (userStoppedRef.current) return;
      const nextIndex = (trackIndexRef.current + 1) % TRACKS.length;
      setTrackIndex(nextIndex);
      playRef.current?.(nextIndex);
    });
    audioRef.current = audio;
    return audio;
  }, []);

  const fadeTo = useCallback((audio, target, duration) => {
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    const token = tokenRef.current + 1;
    tokenRef.current = token;
    const startVolume = audio.volume;
    const startTime = performance.now();

    return new Promise((resolve) => {
      const step = (now) => {
        if (tokenRef.current !== token) {
          resolve(false);
          return;
        }
        const progress =
          duration <= 0 ? 1 : Math.min(1, (now - startTime) / duration);
        audio.volume = Math.max(
          0,
          Math.min(1, startVolume + (target - startVolume) * progress),
        );
        if (progress < 1) {
          frameRef.current = requestAnimationFrame(step);
        } else {
          frameRef.current = 0;
          resolve(true);
        }
      };
      frameRef.current = requestAnimationFrame(step);
    });
  }, []);

  const stop = useCallback(async () => {
    const audio = audioRef.current;
    userStoppedRef.current = true;
    playingRef.current = false;
    setIsPlaying(false);
    if (!audio) return;
    await fadeTo(audio, 0, FADE_OUT_MS);
    if (!playingRef.current) audio.pause();
  }, [fadeTo]);

  const play = useCallback(
    async (index) => {
      const audio = getAudio();
      const selected = TRACKS[index];

      if (!selected) return;

      const attempt = attemptRef.current + 1;
      attemptRef.current = attempt;
      userStoppedRef.current = false;

      setIsUnavailable(false);
      if (audio.src !== new URL(selected.src, window.location.href).href) {
        audio.pause();
        audio.src = selected.src;
        audio.currentTime = 0;
      }

      audio.volume = 0;
      playingRef.current = true;
      try {
        await audio.play();
        if (attempt !== attemptRef.current) return;
        setIsPlaying(true);
        await fadeTo(audio, TARGET_VOLUME, FADE_IN_MS);
      } catch (error) {
        if (attempt !== attemptRef.current) return;
        playingRef.current = false;
        setIsPlaying(false);
        if (!error || error.name !== "NotAllowedError") {
          // NotAllowedError est normal : le navigateur attend une interaction.
          setIsUnavailable(true);
        }
      }
    },
    [fadeTo, getAudio],
  );
  playRef.current = play;

  const toggle = useCallback(() => {
    if (playingRef.current) {
      stop();
    } else {
      play(trackIndex);
    }
  }, [play, stop, trackIndex]);

  const changeTrack = useCallback(
    (direction) => {
      const nextIndex =
        (trackIndex + direction + TRACKS.length) % TRACKS.length;
      const wasPlaying = playingRef.current;
      setTrackIndex(nextIndex);

      if (wasPlaying || !userStoppedRef.current) {
        play(nextIndex);
      } else {
        // L'utilisateur a coupé le son : on prépare juste le morceau choisi.
        const audio = audioRef.current;
        if (audio) {
          audio.pause();
          audio.src = TRACKS[nextIndex].src;
          audio.currentTime = 0;
        }
        setIsUnavailable(false);
      }
    },
    [play, trackIndex],
  );

  const next = useCallback(() => changeTrack(1), [changeTrack]);
  const previous = useCallback(() => changeTrack(-1), [changeTrack]);

  // Lecture automatique dès que la page est chargée, sans retarder son affichage.
  useEffect(() => {
    let timer = 0;
    let idle = 0;
    const start = () => {
      if ("requestIdleCallback" in window) {
        idle = window.requestIdleCallback(() => play(0), { timeout: 1200 });
      } else {
        timer = window.setTimeout(() => play(0), 300);
      }
    };
    if (document.readyState === "complete") {
      start();
    } else {
      window.addEventListener("load", start, { once: true });
    }
    return () => {
      window.removeEventListener("load", start);
      if (idle) window.cancelIdleCallback(idle);
      window.clearTimeout(timer);
    };
  }, [play]);

  // Dès la première interaction de l'utilisateur (clic, touche, toucher),
  // on lance la musique. C'est le seul moyen sur mobile quand le navigateur
  // bloque la lecture automatique.
  useEffect(() => {
    const startOnGesture = (event) => {
      if (userStoppedRef.current || playingRef.current) return;
      if (
        event.target instanceof Element &&
        event.target.closest(".music-dock")
      ) {
        return;
      }
      play(trackIndex);
    };

    // touchend et click sont nécessaires sur iOS : Safari ne compte pas
    // touchstart comme une interaction autorisant le son.
    const events = [
      "pointerdown",
      "pointerup",
      "keydown",
      "touchstart",
      "touchend",
      "click",
    ];
    events.forEach((name) =>
      window.addEventListener(name, startOnGesture, {
        capture: true,
        passive: true,
      }),
    );

    return () => {
      events.forEach((name) =>
        window.removeEventListener(name, startOnGesture, { capture: true }),
      );
    };
  }, [play, trackIndex]);

  useEffect(() => {
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      tokenRef.current += 1;
      attemptRef.current += 1;
      const audio = audioRef.current;
      if (audio) {
        audio.pause();
        audio.removeAttribute("src");
        audio.load();
        audioRef.current = null;
      }
    };
  }, []);

  return {
    isPlaying,
    isUnavailable,
    toggle,
    next,
    previous,
    track,
    trackIndex,
    trackCount: TRACKS.length,
  };
}
