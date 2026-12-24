import { useRef, useState, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { motion, useReducedMotion } from "framer-motion";
import "@fontsource/great-vibes/latin.css";
import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-700.css";
import "./style.css";
import { wedding as w } from "./config/weddingConfig";
import { Countdown, DateCard, localDate, names, start } from "./DateCard";

document.title = names + " | Wedding Invitation";
Object.entries(w.theme).forEach(([key, value]) =>
  document.documentElement.style.setProperty("--" + key, value),
);
const initials = [w.bride, w.groom]
  .map((s) => Array.from(s.trim())[0])
  .join("");
const show = w.show;
const directions =
  w.mapsUrl ||
  "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(w.venue + ", " + w.address);

function Envelope({
  opening,
  onOpen,
}: {
  opening: boolean;
  onOpen: () => void;
}) {
  return (
    <button
      className={"envelope " + (opening ? "opening" : "")}
      aria-label="Tap to open invitation"
      onClick={onOpen}
    >
      <span className="door left" />
      <span className="door right" />
      {[-1, 1].map((side) => (
        <svg
          key={side}
          className={"ribbon " + (side === 1 ? "east" : "west")}
          viewBox="0 0 250 230"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id={"thread" + side}
              x2="0"
              y2="1"
              gradientUnits="userSpaceOnUse"
              gradientTransform="scale(7)"
              spreadMethod="reflect"
            >
              <stop stopColor="#825228" />
              <stop offset=".5" stopColor="#ffe6a3" />
              <stop offset="1" stopColor="#bc894b" />
            </linearGradient>
          </defs>
          <path
            fill="none"
            stroke={"url(#thread" + side + ")"}
            strokeWidth="6"
            d="M-5 110 Q130 121 250 114 M-5 124 Q160 116 250 115 C110 -47 28 124 250 115 Q111 109 93 206 M250 115 Q190 123 164 189"
          />
        </svg>
      ))}
      <span className="wax">{initials}</span>
      <span className="caption">
        <span
          className="names"
          style={{ fontSize: Math.min(8.7, 130 / names.length) + "cqw" }}
        >
          {names}
        </span>
        <span className="prompt">Tap to Open</span>
      </span>
    </button>
  );
}

function Section({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.section
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >
      <div className="divider" aria-hidden="true">
        ❦
      </div>
      {children}
    </motion.section>
  );
}

function Invitation({ replay }: { replay: () => void }) {
  return (
    <>
      <header className="hero">
        <div className="script monogram">{initials}</div>
        <small>Together with our families</small>
        <p>We invite you to celebrate our wedding</p>
        <h1 className="names">
          {w.bride}
          <span>{w.brideParents}</span>
          <i>&amp;</i>
          {w.groom}
          <span>{w.groomParents}</span>
        </h1>
        <a href="#details" className="scroll">
          <small>Scroll</small>
          <span>⌄</span>
        </a>
      </header>
      <div id="details">
        {show.message && w.message && (
          <Section>
            <p className="message">{w.message}</p>
          </Section>
        )}
        {show.date && (
          <Section>
            <DateCard />
          </Section>
        )}
        {show.countdown && (
          <Section>
            <Countdown />
          </Section>
        )}
        {show.photo && w.photo && (
          <Section>
            <img className="photo" loading="lazy" src={w.photo} alt={names} />
          </Section>
        )}
        {show.events && w.events.length > 0 && (
          <Section>
            <h2>Program Timeline</h2>
            {w.events.map((event, i) => (
              <article key={i}>
                <strong>{event.title}</strong>
                <p>
                  {localDate(event.date, event.time).toFormat(
                    "ccc, MMM d, yyyy · h:mm a",
                  )}
                </p>
                {event.location}
              </article>
            ))}
          </Section>
        )}
        {show.venue && (
          <Section>
            <h2>Wedding Venue</h2>
            <strong>{w.venue}</strong>
            <p>{w.address}</p>
            <p>{start.toFormat("MMMM d, yyyy · h:mm a")}</p>
            {w.mapsEmbedUrl && (
              <iframe
                loading="lazy"
                title="Venue map"
                src={w.mapsEmbedUrl}
                className="mt-5 w-full h-52"
              />
            )}
            <a
              className="action"
              href={directions}
              rel="noreferrer"
              target="_blank"
            >
              Get Directions
            </a>
          </Section>
        )}
        {show.transportation && w.transportation && (
          <Section>
            <h2>Transportation</h2>
            <p className="whitespace-pre-line">{w.transportation}</p>
          </Section>
        )}
        {show.wishes && w.whatsapp && (
          <Section>
            <h2>Send Your Wishes</h2>
            <a
              className="action"
              href={"https://wa.me/" + w.whatsapp.replace(/\D/g, "")}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>
          </Section>
        )}
        <Section>
          <p>{w.closing}</p>
          <h2 className="names mt-6">{names}</h2>
          <div className="monogram script">{initials} ♡</div>
          {show.replay && (
            <button className="action" onClick={replay}>
              Replay Invitation
            </button>
          )}
        </Section>
      </div>
      <footer />
    </>
  );
}

function App() {
  const [phase, setPhase] = useState<"closed" | "opening" | "open">("closed");
  const [playing, setPlaying] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);
  const reduce = useReducedMotion();
  function play() {
    audio.current?.play().catch(() => setPlaying(false));
  }
  function open() {
    if (phase !== "closed") return;
    play();
    setPhase("opening");
    setTimeout(
      () => {
        setPhase("open");
        document.querySelector("main")?.focus();
      },
      reduce ? 0 : 2200,
    );
  }
  function replay() {
    audio.current?.pause();
    if (audio.current) audio.current.currentTime = 0;
    window.scrollTo({ top: 0, behavior: "instant" });
    history.replaceState(null, "", location.pathname + location.search);
    setPhase("closed");
    requestAnimationFrame(() =>
      document.querySelector<HTMLButtonElement>(".envelope")?.focus(),
    );
  }
  return (
    <div className={"book " + phase}>
      <main tabIndex={-1} inert={phase !== "open"}>
        {phase !== "closed" && <Invitation replay={replay} />}
      </main>
      {phase !== "open" && (
        <Envelope opening={phase === "opening"} onOpen={open} />
      )}
      {show.music && w.music && (
        <>
          <audio
            ref={audio}
            src={w.music}
            loop
            preload="none"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          />
          {phase === "open" && (
            <button
              className="music"
              aria-label={playing ? "Pause music" : "Play music"}
              onClick={() => (playing ? audio.current?.pause() : play())}
            >
              {playing ? "Ⅱ" : "♫"}
            </button>
          )}
        </>
      )}
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
