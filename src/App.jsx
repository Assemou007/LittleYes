import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Background from "./components/Background.jsx";
import Experience from "./components/Experience.jsx";
import FloatingDecor from "./components/FloatingDecor.jsx";
import Footer, { SupportDock } from "./components/Footer.jsx";
import Home from "./components/Home.jsx";
import Topbar from "./components/Topbar.jsx";
import { useMusic } from "./hooks/useMusic.js";
import { usePrefersReducedMotion } from "./hooks/usePrefersReducedMotion.js";
import { getTheme } from "./lib/content.js";
import { makeInviteLink, readInviteFromUrl } from "./lib/invite.js";

const HOME_TITLE = "Un petit Oui — Une invitation à un date";

export default function App() {
  const [invite, setInvite] = useState(() => readInviteFromUrl());
  const [view, setView] = useState(() =>
    readInviteFromUrl() ? "invite" : "home",
  );
  const [created, setCreated] = useState(false);
  const [homeTheme, setHomeTheme] = useState("noel");
  const focusHomeRef = useRef(false);
  const firstViewRef = useRef(true);
  const reducedMotion = usePrefersReducedMotion();
  const music = useMusic();
  const decor = getTheme(
    view === "invite" && invite ? invite.theme : homeTheme,
  ).decor;

  useEffect(() => {
    document.title =
      view === "invite" && invite
        ? `Une invitation pour ${invite.recipient} — Un petit Oui`
        : HOME_TITLE;
  }, [view, invite]);

  useEffect(() => {
    if (firstViewRef.current) {
      firstViewRef.current = false;
      return;
    }
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }, [view, reducedMotion]);

  useEffect(() => {
    if (view === "home") focusHomeRef.current = false;
  }, [view]);

  useEffect(() => {
    const handlePopState = () => {
      const next = readInviteFromUrl();
      if (next) {
        setInvite(next);
        setView("invite");
      } else {
        setInvite(null);
        setView("home");
      }
      setCreated(false);
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const handleCreate = (data) => {
    if (!data || !data.recipient) return;
    window.history.pushState({}, "", makeInviteLink(data));
    setInvite(data);
    setCreated(true);
    setView("invite");
  };

  const handleEdit = () => {
    window.history.pushState({}, "", window.location.pathname);
    focusHomeRef.current = true;
    setInvite(null);
    setCreated(false);
    setView("home");
  };

  return (
    <div className="site-shell">
      <Background />
      <FloatingDecor kind={decor} />
      <Topbar music={music} />

      <main className="relative z-10 flex flex-1 flex-col">
        <AnimatePresence mode="wait" initial={false}>
          {view === "home" || !invite ? (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="flex w-full flex-1 flex-col"
            >
              <Home
                onCreate={handleCreate}
                autoFocus={focusHomeRef.current}
                theme={homeTheme}
                onThemeChange={setHomeTheme}
              />
            </motion.div>
          ) : (
            <motion.div
              key={`invite-${invite.recipient}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="w-full"
            >
              <Experience
                invite={invite}
                created={created}
                onEdit={handleEdit}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
      <SupportDock />
    </div>
  );
}
