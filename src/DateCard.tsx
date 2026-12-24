import { useEffect, useRef, useState, type PointerEvent } from "react";
import { DateTime } from "luxon";
import { wedding as w } from "./config/weddingConfig";

// Accepts 12-hour ("08:30 PM") and 24-hour ("20:30") times.
export const localDate = (date: string, time: string) => {
  const value = time.replace(/\s/g, "").toUpperCase();
  return DateTime.fromFormat(
    date + " " + value,
    /[AP]M$/.test(value) ? "yyyy-MM-dd h:mma" : "yyyy-MM-dd H:mm",
    { zone: w.timezone, locale: "en-US" },
  );
};
export const start = localDate(w.date, w.time);
export const names = w.bride + " & " + w.groom;

function save() {
  const stamp = (dt: DateTime) => dt.toUTC().toFormat("yyyyMMdd'T'HHmmss'Z'");
  const escape = (s: string) =>
    s.replace(/[\\,;]/g, "\\$&").replace(/\r?\n/g, "\\n");
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Wedding//Invitation//EN",
    "BEGIN:VEVENT",
    "UID:" + stamp(start) + "-" + encodeURIComponent(names) + "@wedding.local",
    "DTSTAMP:" + stamp(DateTime.now()),
    "DTSTART:" + stamp(start),
    "DTEND:" + stamp(start.plus({ hours: w.durationHours })),
    "SUMMARY:" + escape(names + " — Wedding"),
    "LOCATION:" + escape(w.venue + ", " + w.address),
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ];
  const link = document.createElement("a");
  link.href = URL.createObjectURL(
    new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" }),
  );
  link.download = "wedding.ics";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}

export function Countdown() {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  const left = Math.ceil((start.toMillis() - now) / 1000);
  if (left <= 0) return <h2>Our forever has begun!</h2>;
  return (
    <>
      <h2>Counting Down to Forever</h2>
      <div className="flex justify-evenly mt-6">
        {[86400, 3600, 60, 1].map((unit, i) => (
          <div key={unit}>
            <strong className="block text-3xl tabular-nums">
              {String(
                Math.floor(left / unit) % [Infinity, 24, 60, 60][i],
              ).padStart(2, "0")}
            </strong>
            <small>{["Days", "Hours", "Minutes", "Seconds"][i]}</small>
          </div>
        ))}
      </div>
    </>
  );
}

export function DateCard() {
  const [open, reveal] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const touched = useRef(new Set<number>());
  useEffect(() => {
    const ctx = canvas.current!.getContext("2d")!;
    const gradient = ctx.createLinearGradient(0, 0, 500, 400);
    [
      w.theme.dark,
      w.theme.green,
      "#81a595",
      w.theme.green,
      w.theme.dark,
    ].forEach((color, i) => gradient.addColorStop(i / 4, color));
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 500, 460);
    ctx.fillStyle = "#ffedbd";
    for (let i = 0; i < 20000; i++) {
      ctx.globalAlpha = Math.random() * 0.7;
      ctx.fillRect(
        Math.random() * 500,
        Math.random() * 460,
        Math.random() * 3,
        2,
      );
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "destination-out";
  }, []);
  function scratch(e: PointerEvent<HTMLCanvasElement>) {
    const c = e.currentTarget;
    if (e.type === "pointerdown") c.setPointerCapture(e.pointerId);
    if (!c.hasPointerCapture(e.pointerId) || open) return;
    const rect = c.getBoundingClientRect(),
      x = ((e.clientX - rect.left) * 500) / rect.width,
      y = ((e.clientY - rect.top) * 460) / rect.height;
    const ctx = c.getContext("2d")!;
    ctx.beginPath();
    ctx.arc(x, y, 46, 0, Math.PI * 2);
    ctx.fill();
    for (let a = 10; a < 500; a += 20)
      for (let b = 10; b < 460; b += 20) {
        if (
          Math.hypot(a - x, b - y) < 46 &&
          Math.abs(a - 250) < Math.min(220, 470 - b)
        )
          touched.current.add(a + b * 500);
      }
    if (touched.current.size > 125) reveal(true);
  }
  return (
    <>
      <h2 aria-live="polite">
        {open ? "Our forever begins" : "Scratch to Reveal"}
      </h2>
      <svg width="0" height="0" aria-hidden="true">
        <defs>
          <clipPath id="heart" clipPathUnits="objectBoundingBox">
            <path d="M.5 .98 C.39 .87 0 .58 0 .29 C0 .01 .32 -.1 .5 .15 C.68 -.1 1 .01 1 .29 C1 .58 .61 .87 .5 .98" />
          </clipPath>
        </defs>
      </svg>
      <div className="heart">
        <div aria-hidden={!open}>
          {start.toFormat("cccc")}
          <strong className="block text-xl">
            {start.toFormat("MMMM d, yyyy")}
          </strong>
          {start.toFormat("h:mm a")}
        </div>
        <canvas
          width="500"
          height="460"
          ref={canvas}
          aria-hidden="true"
          className={open ? "revealed" : ""}
          onPointerDown={scratch}
          onPointerMove={scratch}
        />
      </div>
      <button className="action" onClick={() => (open ? save() : reveal(true))}>
        {open ? "Save the Date" : "Reveal Date"}
      </button>
    </>
  );
}
