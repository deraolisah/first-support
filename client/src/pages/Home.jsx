import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  PhoneCall,
  ShieldCheck,
  Clock3,
  Play,
  Pause,
  Plus,
  Dot,
  ChevronDown,
  ChevronRight
} from "lucide-react";


/* ---------- Sample call data ---------- */
const SAMPLE_CALLS = {
  plumbing: {
    label: "Plumbing",
    jobTitle: "Water heater is leaking",
    caller: "Avery: + (1) 527-315-****",
    address: "18 Maple Lane",
    note: "Today after 3 PM requested",
    action: "Lee to call Avery back",
    audio: "/audio/plumbing-call.mp3",
    duration: "0:25",
    transcript:
      "“Hi, this is Avery at 18 Maple Lane. My water heater is leaking onto the garage floor. I’m available after 3 PM today—please have someone call me back.”",
    nextStep:
      "The receptionist captures the leak details, marks it as urgent, and texts the job to Lee with a callback reminder for after 3 PM.",
  },
  hvac: {
    label: "HVAC",
    jobTitle: "AC is blowing warm air",
    caller: "Jordan: +(1) 503-939-****",
    address: "42 Cedar Court",
    note: "Home now — prefers morning",
    action: "Dispatch requested for tomorrow AM",
    audio: "/audio/hvac-call.mp3",
    duration: "0:22",
    transcript:
      "“Our AC is running but only blowing warm air. We’re home today and would prefer a morning appointment tomorrow if possible.”",
    nextStep:
      "The receptionist logs the unit type, confirms the preferred window, and routes the ticket to the on-call HVAC technician.",
  },
  garage: {
    label: "Garage doors",
    jobTitle: "Garage door won’t close",
    caller: "Morgan: +(1) 483-112-****",
    address: "7 Birch Street",
    note: "Door stuck halfway open",
    action: "After-hours callback scheduled",
    audio: "/audio/garage-call.mp3",
    duration: "0:19",
    transcript:
      "“The garage door stopped halfway down and won’t move. We’re worried about leaving it open overnight.”",
    nextStep:
      "The receptionist flags it as an after-hours safety issue, captures the address, and schedules a priority callback.",
  },
};

/* ---------- Reusable audio player ---------- */
function CallAudioPlayer({ src, durationLabel }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0); // 0–100
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTime = () => {
      setCurrentTime(audio.currentTime);
      if (audio.duration && Number.isFinite(audio.duration)) {
        setProgress((audio.currentTime / audio.duration) * 100);
      }
    };
    const onMeta = () => {
      if (audio.duration && Number.isFinite(audio.duration)) {
        setDuration(audio.duration);
      }
    };
    const onEnd = () => {
      setIsPlaying(false);
      setProgress(0);
      setCurrentTime(0);
    };

    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("loadedmetadata", onMeta);
    audio.addEventListener("ended", onEnd);

    return () => {
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("loadedmetadata", onMeta);
      audio.removeEventListener("ended", onEnd);
    };
  }, [src]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  const formatTime = (secs) => {
    if (!Number.isFinite(secs) || secs <= 0) return durationLabel || "0:00";
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <div className="">
      <audio ref={audioRef} src={src} preload="metadata" />

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? "Pause sample call" : "Play sample call"}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-yellow text-navy cursor-pointer"
        >
          {isPlaying ? <Pause size={16} /> : <Play size={16} className="ml-0.5 fill-navy" />}
        </button>

        <div className="flex-1">
          <div className="flex items-center justify-between text-xs font-semibold text-navy">
            <span>Hear the call</span>
            <span className="text-slate-500 tabular-nums">
              {isPlaying || currentTime > 0
                ? `${formatTime(currentTime)} / ${formatTime(duration || 25)}`
                : durationLabel || "0:25"}
            </span>
          </div>

          {/* Progress bar */}
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-navy">
            <div
              className="h-full rounded-full bg-blue-600 transition-[width] duration-150"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}


/* ---------- Main Home component ---------- */
const Home = () => {
  const [activeTrade, setActiveTrade] = useState("plumbing");
  const [showTranscript, setShowTranscript] = useState(false);
  const [showNextStep, setShowNextStep] = useState(false);

  const call = SAMPLE_CALLS[activeTrade];

  return (
    <main className="">
      {/* ---------- Hero ---------- */}
      <section className="grid min-h-[570px] grid-cols-1 md:grid-cols-[1.1fr_0.9fr] items-center gap-8 md:gap-10 py-12 md:py-20">
        {/* Left column */}
        <div>
          <h1 className="mb-4 md:mb-6 text-center md:text-left text-4xl md:text-5xl leading-tight tracking-tight text-navy lg:text-6xl">
            Every call deserves a
            <br />
            <span className="text-gold">first response.</span>
          </h1>

          <p className="max-w-lg mx-auto md:mx-0 text-center md:text-left text-base leading-relaxed text-muted">
            Meet the AI receptionist that answers your business calls, captures new
            opportunities and helps your team stay focused on the work that matters.
          </p>

          <div className="mt-4 flex items-center justify-center md:justify-start gap-4 md:gap-6">
            <a href="/register" className="inline-flex items-center gap-2 rounded-lg bg-yellow px-4 py-3 text-sm font-bold text-navy no-underline">
              Get started 
              <ArrowUpRight size={17} />
            </a>
            <a href="#how-it-works" className="flex items-center gap-2 text-sm font-bold text-navy no-underline">
              How it works
            </a>
          </div>

          {/* <div className="mt-10 max-w-md flex items-center gap-2 text-xs text-soft">
            <ShieldCheck size={16} /> Built for service businesses. Designed around your
            workflow. Always ready to answer.
          </div> */}
        </div>

        {/* Right column — Sample call preview */}
        <div className="relative grid min-h-[390px] place-items-center bg-cream/50 pt-10 p-4 overflow-hidden rounded-3xl max-md:min-h-[350px]" aria-label="Illustrative call activity card">
          {/* Orbits */}
          <div className="absolute h-80 w-80 rounded-full border border-orbit" />
          <div className="absolute h-[440px] w-[440px] rounded-full border border-orbit" />

          {/* Call card */}
          <div className="relative z-10 w-full min-w-[80%] max-w-md rounded-3xl bg-navy p-6 pb-6.25 shadow-xl ring-1 ring-slate-200/70" aria-label="Sample AI receptionist call">
            {/* Industry tabs */}
            <div className="relative z-10 mb-4 inline-flex rounded-full bg-slate-100 p-1">
              {Object.entries(SAMPLE_CALLS).map(([key, item]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setActiveTrade(key);
                    setShowTranscript(false);
                    setShowNextStep(false);
                  }}
                  className={`rounded-full px-4 py-2 text-xs transition font-alt ${
                    activeTrade === key
                      ? "bg-navy text-white shadow font-bold"
                      : "text-slate-600 hover:text-slate-900 hover:bg-navy/10 font-medium"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            {/* Card header */}
            <div className="flex items-center justify-between font-alt">
              <div className="flex items-center justify-between text-[10.5px] tracking-widest text-cream">
                <span className="mr-2 mb-px inline-block h-2 w-2 rounded-full bg-yellow" />
                AI-POWERED RECEPTIONIST
              </div>
              <div className="flex items-center gap-2 text-cream text-[11px]">
                24 / 7
              </div>
            </div>

            {/* Job details */}
            <div className="mt-4">
              <h3 className="font-alt text-xl font-bold text-white">
                {call.jobTitle}
              </h3>
              <p className="mt-2 text-sm text-slate-100 no-underline@">{call.caller}</p>
              <p className="mt-0.5 text-sm text-slate-100 no-underline!">{call.address}</p>

              <div className="mt-4 space-y-1">
                <p className="text-sm font-semibold text-gray-500">{call.note}</p>
                <p className="text-sm font-semibold text-white">{call.action}</p>
              </div>
            </div>

            <div className="mt-4 flex flex-col w-full rounded-xl p-2.5 pr-3 border border-cream bg-slate-200">
              {/* Audio player */}
              <CallAudioPlayer
                key={activeTrade} // resets player state when tab changes
                src={call.audio}
                durationLabel={call.duration}
              />

              {/* Transcript toggle */}
              <button
                type="button"
                onClick={() => setShowTranscript((v) => !v)}
                className="mt-4 flex w-full items-center justify-between text-xs text-navy transition hover:text-slate-500"
              >
                <span className="flex items-center gap-2">
                  <Dot size={12} strokeWidth={8} className={`fill-navy transition-all duration-100 ${showTranscript ? "rotate-90" : ""}`} />
                  Transcript
                </span>
                <ChevronRight size={14} className={`transition-transform ${showTranscript ? "rotate-90" : ""}`} />
              </button>

              {showTranscript && (
                <p className="mt-2 rounded-lg bg-white p-3 text-xs leading-relaxed text-slate-500">
                  {call.transcript}
                </p>
              )}

              {/* What happens next toggle */}
              <button
                type="button"
                onClick={() => setShowNextStep((v) => !v)}
                className="mt-4 flex w-full items-center justify-between text-xs text-navy transition hover:text-slate-500"
              >
                <span className="flex items-center gap-2">
                  <Dot size={12} strokeWidth={8} className={`fill-navy transition-all duration-100 ${showNextStep ? "rotate-90" : ""}`} />
                  What happens next?
                </span>
                <ChevronRight size={14} className={`transition-transform ${showNextStep ? "rotate-90" : ""}`} />
              </button>

              {showNextStep && (
                <p className="mt-2.5 rounded-lg bg-white p-3 text-xs leading-relaxed text-slate-600">
                  {call.nextStep}
                </p>
              )}
            </div>
          </div>

          <p className="relative z-10 mt-3 text-center text-[11px] text-slate-400">
            Real sample from an AI-answered call · no setup required
          </p>
        </div>
      </section>


      {/* ---------- Trust strip ---------- */}
      <section id="product" className="flex items-center justify-center gap-6 bg-strip py-6 text-xs font-bold font-alt tracking-widest text-strip-text max-md:flex-wrap max-md:gap-3 max-md:text-[11px]">
        <span>ONE RECEPTIONIST</span>
        <i className="h-1 w-1 rounded-full bg-yellow" />
        <span>MORE CALLS ANSWERED</span>
        <i className="h-1 w-1 rounded-full bg-yellow" />
        <span>BETTER CUSTOMER HANDOFFS</span>
      </section>

      {/* ---------- Intro ---------- */}
      <section id="how-it-works" className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end md:p-8 pt-16">
        <div>
          <span className="text-[11px] font-extrabold font-alt tracking-widest text-kicker">HOW IT WORKS</span>
          <h2 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight">
            From first ring
            to next step.
          </h2>
        </div>
        <p className="text-sm leading-relaxed text-muted">
          First Ring Support helps businesses handle inbound calls with an AI
          receptionist that follows your instructions, captures the details and routes
          the conversation to the right next step.
        </p>
      </section>

      {/* ---------- Feature grid ---------- */}
      <section id="integrations" className="grid grid-cols-3 gap-5 pb-24 pt-5 max-md:grid-cols-1 max-md:pb-16">
        <article className="rounded-2xl border border-line p-7">
          <PhoneCall className="h-6 w-6 text-gold mb-2" />
          <h3 className="font-display text-lg font-bold">Answer every opportunity</h3>
          <p className="text-sm leading-relaxed text-muted">
            Handle incoming enquiries and after-hours calls with a receptionist configured for your business.
          </p>
        </article>

        <article className="rounded-2xl border border-line p-7">
          <ShieldCheck className="h-6 w-6 text-gold mb-2" />
          <h3 className="font-display text-lg font-bold">Stay in control</h3>
          <p className="text-sm leading-relaxed text-muted">
            Set the information your receptionist can use and define when a person should take over.
          </p>
        </article>

        <article className="rounded-2xl border border-line p-7">
          <Clock3 className="h-6 w-6 text-gold mb-2" />
          <h3 className="font-display text-lg font-bold">Keep work moving</h3>
          <p className="text-sm leading-relaxed text-muted">
            Capture customer details and connect supported workflows with the tools your team already uses.
          </p>
        </article>
      </section>
    </main>
  );
}
export default Home;