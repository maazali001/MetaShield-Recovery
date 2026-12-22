"use client";

import { useState, MouseEvent } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  XCircle,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  MessageCircle,
  Mail,
  Sparkles,
  Lock,
  Send,
  Clock,
  Activity,
  Layers,
  FileCheck2,
} from "lucide-react";
import { siteConfig } from "../data/siteConfig";

const marqueeItems = [
  "Instagram",
  "Facebook",
  "WhatsApp Business",
  "Threads",
  "Business Manager",
  "Ad Accounts",
  "Meta Verified",
];

const howItWorksSteps = [
  {
    step: "01",
    title: "Send your case",
    desc: "Tell us the platform, what the login screen says and when it started. No passwords.",
  },
  {
    step: "02",
    title: "We review and quote",
    desc: "An honest assessment, a fixed price and a timeline. If we can't help, we say so.",
  },
  {
    step: "03",
    title: "We file officially",
    desc: "We prepare the appeal, documents and any verification Meta requires.",
  },
  {
    step: "04",
    title: "You get updates",
    desc: "We keep you informed on WhatsApp or email until the case closes.",
  },
];

const metrics = [
  { label: "Password Requests", value: "0", note: "Zero credential sharing" },
  { label: "Appeal Workflow", value: "4 Steps", note: "Synced dossier tracking" },
  { label: "Quote Model", value: "Fixed", note: "Scope agreed upfront" },
  { label: "Filing Channels", value: "Official", note: "No blackhat shortcuts" },
];

// Cursor-following spotlight + 3D tilt card
function SpotlightCard({
  children,
  className = "",
  tilt = false,
}: {
  children: React.ReactNode;
  className?: string;
  tilt?: boolean;
}) {
  const [pos, setPos] = useState({ x: 0, y: 0, opacity: 0, rx: 0, ry: 0 });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = tilt ? ((y - rect.height / 2) / rect.height) * -6 : 0;
    const ry = tilt ? ((x - rect.width / 2) / rect.width) * 6 : 0;
    setPos({ x, y, opacity: 1, rx, ry });
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={() => setPos((p) => ({ ...p, opacity: 0, rx: 0, ry: 0 }))}
      style={{
        transform: tilt
          ? `perspective(950px) rotateX(${pos.rx}deg) rotateY(${pos.ry}deg)`
          : undefined,
      }}
      className={`glass-card overflow-hidden transition-transform duration-200 ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: pos.opacity,
          background: `radial-gradient(440px circle at ${pos.x}px ${pos.y}px, rgba(56,189,248,0.22), transparent 45%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

export default function Home() {
  const [platform, setPlatform] = useState("Instagram");
  const [issue, setIssue] = useState(siteConfig.issues[0]);
  const [activeSlide, setActiveSlide] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [name, setName] = useState("");
  const [service, setService] = useState(siteConfig.pricing[0].title);
  const [desc, setDesc] = useState("");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const totalSlides = siteConfig.caseTimeline.length;
  const currentCase = siteConfig.caseTimeline[activeSlide];
  const progressPercent =
    totalSlides > 1 ? (activeSlide / (totalSlides - 1)) * 100 : 100;

  const prefillAndScroll = (selectedService?: string, customNote?: string) => {
    if (selectedService) setService(selectedService);
    if (customNote) setDesc(customNote);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hi ${siteConfig.brandName},\n\nName: ${name || "N/A"}\nService: ${service}\nDetails: ${desc || "Need assistance with my Meta account."}`;
    window.open(
      `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  const directWhatsAppUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
    `Hi ${siteConfig.brandName}, I want to discuss a Meta recovery case.`
  )}`;

  return (
    <div className="relative min-h-screen bg-[#020407] text-gray-100 selection:bg-cyan-500/30">
      {/* Top Scroll Progress Beam */}
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-[70] h-[2.5px] origin-left bg-gradient-to-r from-blue-500 via-cyan-300 to-emerald-400 shadow-[0_0_16px_rgba(56,189,248,0.9)]"
      />

      {/* Ambient Layers */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="noise-overlay absolute inset-0 z-10" />
        <div className="bg-grid absolute inset-0" />
        <motion.div
          animate={{ x: [0, 80, -45, 0], y: [0, -55, 35, 0], scale: [1, 1.1, 0.95, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-60 left-1/4 h-[600px] w-[600px] rounded-full bg-blue-600/20 blur-[160px]"
        />
        <motion.div
          animate={{ x: [0, -65, 45, 0], y: [0, 50, -35, 0], scale: [1, 0.94, 1.1, 1] }}
          transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-0 right-1/4 h-[520px] w-[520px] rounded-full bg-emerald-500/10 blur-[160px]"
        />
        <div className="absolute left-1/2 top-0 h-[440px] w-[920px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[130px]" />
      </div>

      {/* Floating Glass Navbar */}
      <header className="sticky top-3 z-50 px-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/10 bg-[#04070f]/75 px-5 py-3 shadow-[0_16px_45px_-12px_rgba(0,0,0,0.85)] backdrop-blur-2xl">
          <a href="#" className="flex items-center gap-2.5 text-base font-bold tracking-tight">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-500/35 to-cyan-400/20 text-cyan-300 ring-1 ring-cyan-400/45">
              <ShieldCheck className="h-4 w-4" />
            </span>
            <span>{siteConfig.brandName}</span>
          </a>
          <nav className="hidden items-center gap-7 text-xs font-medium tracking-wide text-gray-300 md:flex">
            <a href="#services" className="nav-link transition hover:text-white">Services</a>
            <a href="#how-it-works" className="nav-link transition hover:text-white">How it works</a>
            <a href="#pricing" className="nav-link transition hover:text-white">Pricing</a>
            <a href="#team" className="nav-link transition hover:text-white">Team</a>
            <a href="#faq" className="nav-link transition hover:text-white">FAQ</a>
          </nav>
          <a
            href="#contact"
            className="btn-shimmer rounded-full bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-400 px-5 py-2 text-xs font-semibold text-black shadow-lg shadow-cyan-500/25 transition hover:scale-105"
          >
            Send your case
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative mx-auto max-w-5xl px-6 pb-20 pt-28 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-300 shadow-[0_0_30px_-6px_rgba(16,185,129,0.5)] backdrop-blur-md"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
          {siteConfig.tagline}
          <Sparkles className="h-3.5 w-3.5 opacity-85" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08 }}
          className="text-4xl font-extrabold leading-[1.06] tracking-[-0.035em] sm:text-6xl lg:text-[78px]"
        >
          Your Meta account,{" "}
          <span className="animate-gradient-text bg-gradient-to-r from-blue-400 via-cyan-200 to-emerald-300 bg-clip-text text-transparent">
            back online.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16 }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-gray-400 sm:text-lg"
        >
          Disabled, suspended or hacked Instagram, Facebook or WhatsApp account? We prepare your case properly and file it through Meta&apos;s official appeal channels.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24 }}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >
          <a
            href="#contact"
            className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black shadow-[0_12px_38px_-8px_rgba(255,255,255,0.5)] transition hover:scale-105"
          >
            Send your case <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="#pricing"
            className="rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-xl transition hover:scale-105 hover:border-cyan-400/45 hover:bg-white/10"
          >
            See pricing
          </a>
        </motion.div>

        {/* Floating Telemetry Strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.32 }}
          className="animate-float-slow mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4"
        >
          {metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-left backdrop-blur-xl"
            >
              <p className="text-[10px] uppercase tracking-widest text-gray-500">{m.label}</p>
              <p className="mt-1 text-lg font-extrabold text-cyan-300 tabular-nums">{m.value}</p>
              <p className="text-[11px] text-gray-400">{m.note}</p>
            </div>
          ))}
        </motion.div>

        <div className="mx-auto mt-8 flex max-w-xl flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-gray-400">
          <span className="inline-flex items-center gap-1.5">
            <Activity className="h-3.5 w-3.5 text-cyan-400" /> Official Appeal Channels
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Lock className="h-3.5 w-3.5 text-emerald-400" /> Zero Passwords Needed
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-blue-400" /> Fixed Upfront Quotes
          </span>
        </div>

        <p className="mt-4 text-[11px] text-gray-500">
          Independent service, not affiliated with Meta. Meta makes every final decision, so results can&apos;t be guaranteed.
        </p>
      </section>

      {/* Scrolling Marquee */}
      <div className="relative overflow-hidden border-y border-white/10 bg-white/[0.02] py-4 backdrop-blur-md">
        <div className="animate-marquee gap-12 text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
          {[...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="flex items-center gap-3 whitespace-nowrap px-4">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(56,189,248,0.9)]" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Interactive 2-Step Case Checker */}
      <section className="mx-auto max-w-4xl px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <SpotlightCard className="rounded-3xl p-8 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                What is happening with your account?
              </h2>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 text-[11px] font-medium text-cyan-300">
                <Layers className="h-3.5 w-3.5" /> Interactive Triage
              </span>
            </div>
            <p className="mt-1.5 text-sm text-gray-400">
              Two quick questions and we&apos;ll point you to the right service.
            </p>

            <div className="mt-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                1. Platform
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {siteConfig.platforms.map((p) => (
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    key={p}
                    onClick={() => setPlatform(p)}
                    className={`rounded-full px-5 py-2 text-sm font-medium transition ${
                      platform === p
                        ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-black font-semibold shadow-lg shadow-cyan-500/30"
                        : "border border-white/10 bg-white/5 text-gray-300 hover:border-white/25 hover:bg-white/10"
                    }`}
                  >
                    {p}
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="mt-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                2. What do you see when you log in?
              </p>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {siteConfig.issues.map((item) => (
                  <motion.button
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    key={item}
                    onClick={() => setIssue(item)}
                    className={`rounded-xl border px-4 py-3 text-left text-sm transition ${
                      issue === item
                        ? "border-cyan-400/75 bg-cyan-500/15 text-white shadow-md shadow-cyan-950/60"
                        : "border-white/10 bg-white/[0.03] text-gray-300 hover:border-white/25"
                    }`}
                  >
                    {item}
                  </motion.button>
                ))}
              </div>
            </div>

            <button
              onClick={() =>
                prefillAndScroll(
                  "Other / custom case",
                  `Platform: ${platform}\nIssue: ${issue}\n`
                )
              }
              className="btn-shimmer mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-7 py-3 text-sm font-semibold text-black shadow-lg shadow-cyan-500/30 transition hover:scale-[1.02]"
            >
              Send this case <ArrowRight className="h-4 w-4" />
            </button>
          </SpotlightCard>
        </motion.div>
      </section>

      {/* Services Grid */}
      <section id="services" className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-12 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-400">Services</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">What we help with</h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-gray-400">
            Every case is reviewed first. You get a fixed quote and a realistic timeline before you pay anything.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {siteConfig.services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.06, duration: 0.45 }}
            >
              <SpotlightCard tilt className="h-full rounded-2xl p-6">
                <div className="flex items-center justify-between">
                  <span className="inline-block rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 text-[11px] font-medium text-cyan-300">
                    {s.tag}
                  </span>
                  <FileCheck2 className="h-4 w-4 text-gray-500" />
                </div>
                <h3 className="mt-4 text-lg font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-400">{s.desc}</p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How It Works + Synced Illustrative Case Dossier */}
      <section id="how-it-works" className="mx-auto max-w-6xl px-6 py-24">
        <div className="mb-14 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-400">
            How it works
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            From locked to restored.
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-gray-400">
            Click or hover a step to follow a case from the first message to the final decision.
          </p>
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="relative space-y-4 lg:col-span-6">
            <div className="pointer-events-none absolute bottom-10 left-[38px] top-10 w-px bg-white/10" />
            <motion.div
              className="pointer-events-none absolute left-[38px] top-10 w-px origin-top bg-gradient-to-b from-blue-400 via-cyan-300 to-emerald-400 shadow-[0_0_14px_rgba(56,189,248,0.85)]"
              animate={{ height: `${progressPercent * 0.78}%` }}
              transition={{ type: "spring", stiffness: 210, damping: 28 }}
            />

            {howItWorksSteps.map((item, idx) => {
              const isActive = activeSlide === idx;
              return (
                <motion.button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  onMouseEnter={() => setActiveSlide(idx)}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.99 }}
                  className={`relative flex w-full items-start gap-5 rounded-2xl border p-5 text-left transition ${
                    isActive
                      ? "border-cyan-400/60 bg-cyan-500/12 shadow-[0_14px_38px_-12px_rgba(56,189,248,0.4)]"
                      : "border-white/10 bg-white/[0.02] hover:border-white/20"
                  }`}
                >
                  <span
                    className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold transition ${
                      isActive
                        ? "bg-gradient-to-br from-blue-500 to-cyan-400 text-black ring-4 ring-cyan-400/25"
                        : "border border-white/15 bg-[#070b14] text-gray-400"
                    }`}
                  >
                    {item.step}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-cyan-400">
                        Step {item.step} / 04
                      </span>
                      {isActive && (
                        <motion.span
                          layoutId="activeStepPill"
                          className="rounded-full bg-cyan-400/15 px-2.5 py-0.5 text-[10px] font-medium text-cyan-200"
                        >
                          Active stage
                        </motion.span>
                      )}
                    </div>
                    <h3 className="mt-1 text-base font-semibold text-white">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-gray-400">{item.desc}</p>
                  </div>
                </motion.button>
              );
            })}
          </div>

          <div className="lg:sticky lg:top-24 lg:col-span-6">
            <SpotlightCard className="rounded-3xl p-7 sm:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-xs uppercase tracking-widest text-cyan-400">
                    An illustrative case
                  </p>
                  <h3 className="mt-1 text-xl font-bold">Watch a case unfold.</h3>
                </div>
                <div className="flex items-center gap-2">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.9 }}
                    onClick={() =>
                      setActiveSlide((prev) =>
                        prev === 0 ? totalSlides - 1 : prev - 1
                      )
                    }
                    aria-label="Previous case stage"
                    className="rounded-full border border-white/15 bg-white/5 p-2.5 transition hover:border-cyan-400/50 hover:bg-cyan-500/15"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </motion.button>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setActiveSlide((prev) => (prev + 1) % totalSlides)}
                    aria-label="Next case stage"
                    className="rounded-full border border-white/15 bg-white/5 p-2.5 transition hover:border-cyan-400/50 hover:bg-cyan-500/15"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </motion.button>
                </div>
              </div>

              <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full bg-gradient-to-r from-blue-500 via-cyan-400 to-emerald-400"
                  animate={{
                    width: `${((activeSlide + 1) / totalSlides) * 100}%`,
                  }}
                  transition={{ type: "spring", stiffness: 200, damping: 26 }}
                />
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide}
                  initial={{ opacity: 0, y: 16, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -16, scale: 0.985 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                  className="mt-6 rounded-2xl border border-white/10 bg-[#04070e]/90 p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-medium text-cyan-300">
                      {currentCase.day}
                    </span>
                    <span className="font-mono text-gray-400 tabular-nums">
                      {currentCase.code} · {activeSlide + 1} / {totalSlides}
                    </span>
                  </div>

                  <h4 className="mt-4 text-2xl font-bold tracking-tight text-white">
                    {currentCase.status}
                  </h4>
                  <p className="mt-1 text-sm font-medium text-cyan-300/90">
                    {currentCase.sub}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-gray-400">
                    {currentCase.desc}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-[11px] text-gray-500">
                    <span>Example, not a real client</span>
                    <span className="text-emerald-400/90">Official Meta channel</span>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="mt-5 flex items-center justify-center gap-2">
                {siteConfig.caseTimeline.map((item, idx) => (
                  <button
                    key={item.day}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`Jump to ${item.day}`}
                    className={`h-2 rounded-full transition-all ${
                      activeSlide === idx
                        ? "w-7 bg-cyan-400 shadow-[0_0_10px_rgba(56,189,248,0.75)]"
                        : "w-2 bg-white/20 hover:bg-white/40"
                    }`}
                  />
                ))}
              </div>
            </SpotlightCard>
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-2xl border-emerald-500/25 p-7"
          >
            <h3 className="text-lg font-semibold text-emerald-400">What we do</h3>
            <ul className="mt-4 space-y-3 text-sm text-gray-300">
              {[
                "Use only Meta's official processes.",
                "Quote a fixed price up front.",
                "Never ask for your password.",
                "Tell you plainly if a case is unlikely to succeed.",
              ].map((t) => (
                <li key={t} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" /> {t}
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-2xl border-rose-500/25 p-7"
          >
            <h3 className="text-lg font-semibold text-rose-400">What we don&apos;t do</h3>
            <ul className="mt-4 space-y-3 text-sm text-gray-300">
              {[
                "Claim special access inside Meta.",
                "Hack anyone's account.",
                "Use fake reviews or invented numbers.",
                "Promise results using blackhat methods or glitches.",
              ].map((t) => (
                <li key={t} className="flex items-start gap-2.5">
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" /> {t}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-12 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-400">Pricing</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Flat, clear pricing.</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {siteConfig.pricing.map((plan, i) => (
            <motion.div
              key={plan.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className={plan.featured ? "rotating-border rounded-2xl p-[1.5px]" : ""}
            >
              <SpotlightCard
                tilt
                className="relative z-10 flex h-full flex-col justify-between rounded-[15px] bg-[#050811]/95 p-6"
              >
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <span className="text-xs font-medium text-cyan-400">{plan.badge}</span>
                    <h3 className="mt-2 text-lg font-bold tracking-tight">{plan.title}</h3>
                    <div className="mt-4 flex items-baseline gap-2">
                      <span className="text-3xl font-extrabold tabular-nums">{plan.price}</span>
                      <span className="text-xs text-gray-400">
                        {plan.type} · {plan.time}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-gray-400">{plan.desc}</p>
                  </div>
                  <button
                    onClick={() => prefillAndScroll(plan.title)}
                    className={`btn-shimmer mt-6 w-full rounded-full py-2.5 text-sm font-semibold transition ${
                      plan.featured
                        ? "bg-gradient-to-r from-blue-600 to-cyan-400 text-black shadow-lg shadow-cyan-500/25"
                        : "bg-white/10 text-white hover:bg-blue-600"
                    }`}
                  >
                    Get started
                  </button>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section id="team" className="mx-auto max-w-4xl px-6 py-20 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-400">Team</p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          You deal with the founders.
        </h2>
        <p className="mt-1 text-sm text-gray-400">Not a call center.</p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {siteConfig.team.map((member) => (
            <motion.div key={member.name} whileHover={{ y: -4 }}>
              <SpotlightCard tilt className="rounded-2xl p-8">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 via-cyan-400 to-emerald-400 text-xl font-bold text-black shadow-[0_0_32px_-5px_rgba(56,189,248,0.65)]">
                  {member.name.charAt(0)}
                </div>
                <h3 className="text-xl font-bold">{member.name}</h3>
                <p className="mt-1 text-sm text-cyan-400">{member.role}</p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-3xl px-6 py-16">
        <h2 className="mb-8 text-center text-3xl font-bold tracking-tight sm:text-4xl">
          Questions we get a lot.
        </h2>
        <div className="space-y-3">
          {siteConfig.faqs.map((faq, i) => {
            const isOpen = openFaq === i;
            return (
              <div
                key={faq.q}
                className={`glass-card overflow-hidden rounded-2xl transition ${
                  isOpen ? "border-cyan-400/50 shadow-[0_12px_35px_-18px_rgba(56,189,248,0.5)]" : ""
                }`}
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : i)}
                  className="flex w-full items-center justify-between px-6 py-4 text-left text-sm font-semibold"
                >
                  {faq.q}
                  <ChevronDown
                    className={`h-4 w-4 text-cyan-400 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden px-6 pb-4 text-sm text-gray-400"
                    >
                      {faq.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* Contact / WhatsApp Form with Rotating Conic Border Beam */}
      <section id="contact" className="mx-auto max-w-5xl px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="rotating-border rounded-[28px] p-[1.5px] shadow-[0_0_105px_-25px_rgba(56,189,248,0.45)]"
        >
          <div className="relative z-10 grid gap-8 overflow-hidden rounded-[27px] bg-[#04070e]/95 p-8 backdrop-blur-2xl sm:p-10 md:grid-cols-12">
            <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-emerald-500/15 blur-[95px]" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-blue-600/20 blur-[95px]" />

            <div className="relative z-10 flex flex-col justify-between md:col-span-5">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-medium text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
                  Direct Founder Desk
                </div>
                <h2 className="mt-4 text-3xl font-bold tracking-tight">
                  Tell us what happened.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-gray-400">
                  Send the details and we&apos;ll reply with an honest assessment and a quote. WhatsApp is the fastest way to reach us.
                </p>

                <div className="mt-6 space-y-2.5 text-sm">
                  <a
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-gray-200 transition hover:border-emerald-500/50 hover:bg-emerald-500/10"
                  >
                    <span className="flex items-center gap-3">
                      <MessageCircle className="h-4 w-4 text-emerald-400" />
                      {siteConfig.displayWhatsapp}
                    </span>
                    <ArrowRight className="h-4 w-4 text-gray-500 transition group-hover:translate-x-0.5 group-hover:text-emerald-300" />
                  </a>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-gray-200 transition hover:border-cyan-400/50 hover:bg-cyan-500/10"
                  >
                    <span className="flex items-center gap-3">
                      <Mail className="h-4 w-4 text-cyan-400" />
                      {siteConfig.email}
                    </span>
                    <ArrowRight className="h-4 w-4 text-gray-500 transition group-hover:translate-x-0.5 group-hover:text-cyan-300" />
                  </a>
                </div>

                <div className="mt-6 rounded-2xl border border-white/10 bg-black/55 p-4">
                  <div className="flex items-center justify-between text-[11px] text-gray-400">
                    <span className="font-mono uppercase tracking-wider text-cyan-300">
                      Live WhatsApp Preview
                    </span>
                    <span className="inline-flex items-center gap-1 text-emerald-400">
                      <Clock className="h-3 w-3" /> Instant draft
                    </span>
                  </div>
                  <p className="mt-2 line-clamp-3 font-mono text-xs text-gray-300">
                    {name || "Your Name"} ·{" "}
                    <span className="text-blue-300">{service}</span>
                    {desc ? ` — ${desc}` : " — Ready to send details."}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-amber-500/20 bg-amber-500/5 p-3.5 text-xs text-amber-300/90">
                <Lock className="mt-0.5 h-4 w-4 shrink-0" />
                <span>Never include passwords or two-factor codes in your message.</span>
              </div>
            </div>

            <form
              onSubmit={handleWhatsAppSubmit}
              className="relative z-10 space-y-4 md:col-span-7"
            >
              <div>
                <label className="mb-1.5 block text-xs font-medium text-gray-400">
                  Your name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Bilal Ahmed"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full rounded-xl border border-white/10 bg-black/60 px-4 py-3.5 text-sm text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-gray-400">
                  Service needed
                </label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#0b101b] px-4 py-3.5 text-sm text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                >
                  {siteConfig.pricing.map((p) => (
                    <option key={p.title} value={p.title}>
                      {p.title} ({p.price})
                    </option>
                  ))}
                  <option value="Other / custom case">Other / custom case</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-gray-400">
                  Case details
                </label>
                <textarea
                  rows={4}
                  placeholder="Share @handle, exact login notice, and when the issue started..."
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-black/60 px-4 py-3.5 text-sm text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="btn-shimmer flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 py-3.5 text-sm font-semibold text-black shadow-[0_14px_42px_-8px_rgba(16,185,129,0.75)] transition"
              >
                <Send className="h-4 w-4" />
                Send on WhatsApp
              </motion.button>
            </form>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 py-8 text-center text-xs text-gray-500">
        <p>
          {siteConfig.brandName} is an independent recovery service and is not affiliated with, endorsed by, or sponsored by Meta Platforms, Inc.
        </p>
        <p className="mt-2">© 2026 {siteConfig.brandName} · Privacy policy · Terms of service</p>
      </footer>
    </div>
  );
}