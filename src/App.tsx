import { useEffect, useState } from "react";
import Gate from "./components/Gate";
import Particles from "./components/Particles";
import Countdown from "./components/Countdown";
import RSVP from "./components/RSVP";
import Walima from "./components/Walima";
import EventVenue from "./components/EventVenue";
import { Divider, Frame, FloatingMotifs } from "./components/Ornament";
import { useReveal } from "./hooks/useReveal";

type Variant = "up" | "right" | "zoom" | "flip" | "fade";

function Reveal({
  children,
  variant = "up",
}: {
  children: React.ReactNode;
  variant?: Variant;
}) {
  const { ref, inView } = useReveal();
  return (
    <div
      ref={ref}
      className={`reveal reveal-${variant} ${inView ? "in" : ""}`}
    >
      {children}
    </div>
  );
}

function MusicToggle() {
  const [on, setOn] = useState(true);
  return (
    <button
      aria-label="Toggle ambient music"
      onClick={() => setOn((value) => !value)}
      className="fixed bottom-6 right-5 z-40 grid h-12 w-12 place-items-center rounded-full border border-[#d8b46a]/60 bg-[#0a1024]/70 backdrop-blur-sm"
      style={{ boxShadow: "0 0 22px rgba(216,180,106,0.35)" }}
    >
      <span
        className="absolute inset-0 rounded-full border border-[#f4e2a6]/50"
        style={{ animation: "ringPulse 2.4s ease-out infinite" }}
      />
      <span
        className="grid h-7 w-7 place-items-center rounded-full"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, #1a1206 18%, #d8b46a 22%, #8a6526 70%)",
          animation: on ? "spinSlow 4s linear infinite" : "none",
        }}
      >
        <span className="h-1 w-1 rounded-full bg-[#0a1024]" />
      </span>
    </button>
  );
}

export default function App() {
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("locked", !entered);
    return () => document.body.classList.remove("locked");
  }, [entered]);

  return (
    <>
      <div className="fixed inset-0 z-0" aria-hidden>
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(130% 90% at 50% 0%, #131c44 0%, #0a1024 38%, #05060d 78%)",
          }}
        />
        <div
          className="anim-drift absolute -left-24 top-1/4 h-80 w-80 rounded-full opacity-40 blur-3xl"
          style={{ background: "radial-gradient(circle, #b88a3c55, transparent 70%)" }}
        />
        <div
          className="anim-drift-alt absolute -right-20 top-2/3 h-96 w-96 rounded-full opacity-25 blur-3xl"
          style={{ background: "radial-gradient(circle, #6f86d633, transparent 70%)" }}
        />
      </div>

      <FloatingMotifs />
      <Particles />

      {!entered && <Gate onEnter={() => setEntered(true)} />}
      {entered && <MusicToggle />}
      {entered && <Frame />}

      <main className="relative z-10">
        {/* The invitation begins immediately after the gate. */}
        <section className="relative min-h-screen">
          <Reveal variant="fade">
            <Walima />
          </Reveal>
        </section>

        <section className="relative px-6 py-24">
          <div className="mx-auto max-w-md">
            <Reveal variant="zoom">
              <Countdown />
            </Reveal>
          </div>
        </section>

        <section className="relative px-6 py-24">
          <div className="mx-auto max-w-md">
            <Reveal variant="up">
              <RSVP />
            </Reveal>
          </div>
        </section>

        <section className="relative px-6 py-24">
          <div className="mx-auto max-w-md text-center">
            <Reveal variant="right">
              <p className="label">The Location</p>
              <Divider className="mt-5" />
              <EventVenue
                name="Usman Grand Marquee"
                location="Millat Town, Faisalabad"
              />
            </Reveal>
          </div>
        </section>

        <section className="relative flex min-h-[65vh] items-center justify-center px-6 py-24 text-center">
          <Reveal variant="fade">
            <Divider />
            <h2 className="full-name-line gold-text mt-7 px-1">
              Umer Shafiq &amp; Badla Asghar
            </h2>
            <p className="serif mt-5 text-base italic text-[#c9c1ad]">
              With gratitude · 5th September 2026
            </p>
            <p className="cap mt-10 text-[0.55rem] text-[#7d776a]">
              ✦ &nbsp; Forever &amp; Always &nbsp; ✦
            </p>
          </Reveal>
        </section>
      </main>
    </>
  );
}