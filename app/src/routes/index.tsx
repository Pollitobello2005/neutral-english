import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, useRef, useMemo, useCallback } from "react";
import { motion, useReducedMotion, useScroll, useTransform, useInView } from "motion/react";
import { ArrowRight, Check, Play, Sparkle, ChartBar, Clock, Users, Star, Briefcase, Globe, Lightning, BookOpen } from "@phosphor-icons/react";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <main className="relative bg-ink text-white overflow-x-hidden">
      {/* Background ambient glow */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-navy opacity-60 blur-[120px]" />
        <div className="absolute top-[20%] -left-40 h-[400px] w-[400px] rounded-full bg-emerald/10 blur-[100px]" />
        <div className="absolute top-[60%] -right-40 h-[500px] w-[500px] rounded-full bg-navy-2 opacity-50 blur-[120px]" />
      </div>

      <Nav />
      <HeroSection />
      <LogoWall />
      <ProgramSection />
      <HowItWorks />
      <SocialProof />
      <PricingSection />
      <FinalCTA />
      <Footer />
    </main>
  );
}

/* ============ NEW LOGO (SVG) ============ */
function BrandLogo({ size = 28 }: { size?: number }) {
  return (
    <div className="flex items-center gap-2.5" style={{ height: size }}>
      <svg width={size * 0.85} height={size} viewBox="0 0 28 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="mexGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
        </defs>
        {/* Stylized Mexico map silhouette */}
        <path
          d="M14 1.5C16 2 18 3.5 19.5 6C20.5 7.5 21 9 21 11C22 11.5 23.5 12.5 24.5 14C25.5 15.5 26 17.5 26 20C25.5 22 24 23.5 22.5 24.5C21 25.5 19.5 26 17.5 26C17 27.5 15.5 29.5 14 30.5C12.5 29.5 11 27.5 10.5 26C8.5 26 7 25.5 5.5 24.5C4 23.5 2.5 22 2 20C2 17.5 2.5 15.5 3.5 14C4.5 12.5 6 11.5 7 11C7 9 7.5 7.5 8.5 6C10 3.5 12 2 14 1.5Z"
          fill="url(#mexGrad)"
        />
        <path
          d="M10 7C12 6 14.5 5.5 16.5 7C17 9 16.5 11 15 12C13 13 11 13.5 9 12.5C8.5 10 9 8.5 10 7Z"
          fill="white"
          fillOpacity="0.15"
        />
      </svg>
      <div className="flex flex-col leading-none">
        <span className="text-[13px] font-bold tracking-[0.18em] text-white">NEUTRAL</span>
        <span className="mt-0.5 text-[10px] font-medium tracking-[0.28em] text-emerald-400">ENGLISH</span>
      </div>
    </div>
  );
}

/* ============ NAV ============ */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-ink/80 backdrop-blur-xl border-b border-white/5" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <a href="/">
          <BrandLogo size={32} />
        </a>
        <div className="hidden items-center gap-8 md:flex">
          <a href="#programa" className="text-[13px] text-zinc-400 transition-colors hover:text-white">Programa</a>
          <a href="#como-funciona" className="text-[13px] text-zinc-400 transition-colors hover:text-white">Cómo funciona</a>
          <a href="#precios" className="text-[13px] text-zinc-400 transition-colors hover:text-white">Precios</a>
          <a href="#faq" className="text-[13px] text-zinc-400 transition-colors hover:text-white">Empresas</a>
        </div>
        <div className="flex items-center gap-3">
          <a href="#" className="hidden text-[13px] text-zinc-400 transition-colors hover:text-white sm:block">Iniciar sesión</a>
          <a href="#cta" className="group inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[13px] font-medium text-ink transition-all hover:bg-zinc-200 active:scale-[0.97]">
            Empezar gratis
            <ArrowRight size={12} weight="bold" />
          </a>
        </div>
      </div>
    </motion.nav>
  );
}

/* ============ HERO ============ */
function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 50]);

  const titleLines = ["Inglés para profesionales.", "Que suena a ti."];

  return (
    <section ref={heroRef} className="relative min-h-[92svh] flex items-center overflow-hidden pt-24">
      {/* Grid background */}
      <div className="hero-grid absolute inset-0 opacity-40" />

      <div className="relative mx-auto w-full max-w-7xl px-6 pb-20">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mb-7"
          >
            <a href="#" className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-[12px] text-zinc-300 backdrop-blur-md transition-all hover:border-white/15 hover:bg-white/[0.06]">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald" />
              </span>
              Curso empresarial 2026 — Plazas limitadas
              <span className="opacity-60 transition-transform group-hover:translate-x-0.5"><ArrowRight size={11} weight="bold" /></span>
            </a>
          </motion.div>

          {/* Title line reveal */}
          <motion.h1
            style={{ y }}
            className="text-[clamp(2.5rem,7vw,5rem)] font-semibold leading-[1.02] tracking-tight text-white"
          >
            {titleLines.map((line, i) => (
              <div key={i} className="overflow-hidden">
                <motion.div
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, delay: 0.35 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                >
                  {i === 1 ? <span className="gradient-text">{line}</span> : line}
                </motion.div>
              </div>
            ))}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-7 max-w-xl text-[16px] leading-relaxed text-zinc-400"
          >
            El programa de inglés para profesionales mexicanos. Pierdes el miedo. Ganas claridad.
            Suenas a ti, no a un gringo falso.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <MagneticButton>
              <a
                href="#cta"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[14px] font-semibold text-ink transition-all hover:bg-zinc-100 active:scale-[0.98]"
              >
                Prueba gratuita de 7 días
                <span className="transition-transform group-hover:translate-x-0.5"><ArrowRight size={14} weight="bold" /></span>
              </a>
            </MagneticButton>
            <a
              href="#programa"
              className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-7 py-3.5 text-[14px] font-medium text-white/80 transition-all hover:border-white/20 hover:bg-white/[0.06] hover:text-white active:scale-[0.98]"
            >
              <Play size={13} weight="fill" />
              Cómo funciona
            </a>
          </motion.div>

          {/* Logos */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.3 }}
            className="mt-16"
          >
            <p className="mb-5 text-[11px] uppercase tracking-[0.18em] text-zinc-600">
              Empresas que confían en nosotros
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 opacity-60">
              {["BANREGIO", "SORIANA", "KAVAK", "CLARA", "STORI", "FRESKOPACK"].map((name) => (
                <span key={name} className="text-[13px] font-bold tracking-[0.15em] text-zinc-500">
                  {name}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ============ STATS / LOGO WALL ============ */
function LogoWall() {
  const stats = useMemo(() => [
    { value: "94%", label: "Avance en 3 meses", icon: ChartBar },
    { value: "12min", label: "Por día empieza a valer", icon: Clock },
    { value: "5,200+", label: "Profesionales activos", icon: Users },
    { value: "4.9/5", label: "Calificación", icon: Star },
  ], []);

  return (
    <section className="border-y border-white/5 bg-ink-2/50 py-14">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatCard({ stat, index }: { stat: any; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const reduceMotion = useReducedMotion();
  const Icon = stat.icon;

  return (
    <motion.div
      ref={ref}
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col gap-3"
    >
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald/10 text-emerald">
        <Icon size={18} weight="duotone" />
      </div>
      <p className="text-[clamp(1.5rem,3vw,2.25rem)] font-semibold tracking-tight text-white">
        {stat.value}
      </p>
      <p className="text-[13px] text-zinc-500">{stat.label}</p>
    </motion.div>
  );
}

/* ============ PROGRAM (SINGLE, FOCUSED) ============ */
function ProgramSection() {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const features = useMemo(() => [
    { icon: Briefcase, title: "Inglés empresarial", desc: "Presentaciones, correos, juntas, negociaciones. El inglés que realmente usas en el trabajo." },
    { icon: Sparkle, title: "IA personalizada", desc: "Nuestra IA adapta el contenido a tu nivel, tu industria y tu forma de aprender." },
    { icon: Users, title: "Tutores 1:1", desc: "Sesiones con hablantes nativos certificados. Hablas desde el día uno." },
    { icon: ChartBar, title: "Métricas reales", desc: "Cada semana ves tu progreso. Sin sorpresas, sin excusas." },
    { icon: Clock, title: "12 minutos al día", desc: "Micro-lecciones que caben en tu agenda. Avanzas sin abandonar." },
    { icon: Globe, title: "Acento neutro", desc: "No imitas a nadie. Aprendes a hablar claro y seguro siendo tú." },
  ], []);

  return (
    <section id="programa" ref={ref} className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.2em] text-emerald">El programa</p>
          <h2 className="text-[clamp(2rem,4.5vw,3.5rem)] font-semibold leading-[1.05] tracking-tight text-white">
            Todo lo que necesitas.<br />
            Nada que te sobra.
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-[15px] leading-relaxed text-zinc-400">
            Un solo programa. Un solo precio. Diseñado para profesionales que no tienen
            tiempo que perder.
          </p>
        </motion.div>

        <div className="grid gap-px bg-white/5 md:grid-cols-3">
          {features.map((f, i) => (
            <FeatureCard key={f.title} feature={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ feature, index }: { feature: any; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const reduceMotion = useReducedMotion();
  const Icon = feature.icon;

  return (
    <motion.div
      ref={ref}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative bg-ink p-8 transition-all hover:bg-ink-2 md:p-10"
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.04] text-emerald transition-all group-hover:bg-emerald/10">
        <Icon size={22} weight="duotone" />
      </div>
      <h3 className="mt-5 text-[18px] font-semibold tracking-tight text-white">
        {feature.title}
      </h3>
      <p className="mt-2.5 text-[14px] leading-relaxed text-zinc-500">
        {feature.desc}
      </p>
    </motion.div>
  );
}

/* ============ HOW IT WORKS ============ */
function HowItWorks() {
  const reduceMotion = useReducedMotion();

  const steps = useMemo(() => [
    {
      num: "01",
      title: "Diagnóstico en 15 minutos",
      desc: "Contesta unas preguntas, hablas un par de minutos con nuestra IA y sabes exactamente en qué nivel estás.",
    },
    {
      num: "02",
      title: "Plan personalizado",
      desc: "Creamos tu ruta según tu nivel, tu industria y el tiempo que tengas. Nada de rellenar.",
    },
    {
      num: "03",
      title: "Hablas desde el día 1",
      desc: "Micro-lecciones diarias + sesiones 1:1 con tutores. Pierdes el miedo rápido.",
    },
    {
      num: "04",
      title: "Ves tu progreso",
      desc: "Cada 4 semanas una evaluación. Sabes exactamente cuánto avanzaste.",
    },
  ], []);

  return (
    <section id="como-funciona" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 max-w-2xl">
          <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.2em] text-emerald">Cómo funciona</p>
          <h2 className="text-[clamp(2rem,4.5vw,3.5rem)] font-semibold leading-[1.05] tracking-tight text-white">
            Cuatro pasos. <br />
            Sin vueltas.
          </h2>
        </div>

        <div className="space-y-px bg-white/5">
          {steps.map((step, i) => (
            <StepRow key={step.num} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StepRow({ step, index }: { step: any; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group flex items-center gap-8 bg-ink p-8 transition-all hover:bg-ink-2 md:p-10"
    >
      <span className="font-mono text-[13px] text-zinc-600">{step.num}</span>
      <div className="flex-1">
        <h3 className="text-[20px] font-semibold tracking-tight text-white">
          {step.title}
        </h3>
        <p className="mt-1.5 max-w-xl text-[14px] text-zinc-500">{step.desc}</p>
      </div>
      <span className="text-zinc-700 transition-all group-hover:translate-x-1 group-hover:text-emerald"><ArrowRight size={16} weight="bold" /></span>
    </motion.div>
  );
}

/* ============ SOCIAL PROOF / TESTIMONIAL ============ */
function SocialProof() {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} className="relative py-28">
      <div className="mx-auto max-w-5xl px-6">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-3xl border border-white/5 bg-ink-2 p-10 md:p-16"
        >
          {/* Quote mark */}
          <svg className="absolute top-8 left-10 h-10 w-10 text-emerald/20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M7.17 6C4.87 6 3 7.87 3 10.17v7.83h7V10.17H5.83c0-1.58 1.05-2.93 2.5-3.41V6zm10 0c-2.3 0-4.17 1.87-4.17 4.17v7.83h7v-5.83h-4.17c0-1.58 1.05-2.93 2.5-3.41V6z" />
          </svg>

          <p className="relative z-10 text-[clamp(1.25rem,3vw,2rem)] font-medium leading-[1.3] tracking-tight text-white md:text-center">
            "En 4 meses pasé de temer las juntas en inglés
            a <span className="gradient-text">liderarlas</span>. Mi jefe comentó mi progreso
            en la última evaluación."
          </p>

          <div className="mt-10 flex items-center justify-between gap-4 md:justify-center">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald/10 text-[15px] font-semibold text-emerald">
                AG
              </div>
              <div>
                <p className="text-[14px] font-medium text-white">Ana García</p>
                <p className="text-[13px] text-zinc-500">Product Manager, fintech</p>
              </div>
            </div>
            <div className="hidden items-center gap-1 md:flex">
              {[0, 1, 2, 3, 4].map((i) => (
                <span className="text-amber-400"><Star size={16} weight="fill" /></span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Logo strip */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 flex flex-wrap items-center justify-center gap-x-12 gap-y-5 opacity-50"
        >
          {["CEMEX", "BANORTE", "TELMEX", "WALMART", "GRUMA", "ALFA"].map((name) => (
            <span key={name} className="text-[12px] font-bold tracking-[0.2em] text-zinc-600">
              {name}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ============ PRICING ============ */
function PricingSection() {
  const reduceMotion = useReducedMotion();
  const [annual, setAnnual] = useState(true);

  return (
    <section id="precios" className="relative py-28">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-14 text-center">
          <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.2em] text-emerald">Precios</p>
          <h2 className="text-[clamp(2rem,4.5vw,3.5rem)] font-semibold leading-[1.05] tracking-tight text-white">
            Un precio. Todo incluido.
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-[15px] text-zinc-500">
            Sin letras chiquitas. Sin cargos sorpresa. 7 días de prueba gratuita.
          </p>
        </div>

        {/* Toggle */}
        <div className="mb-10 flex items-center justify-center gap-3">
          <span className={`text-[13px] ${!annual ? "text-white" : "text-zinc-500"}`}>Mensual</span>
          <button
            onClick={() => setAnnual(!annual)}
            className={`relative h-7 w-14 rounded-full transition-colors ${annual ? "bg-emerald" : "bg-zinc-800"}`}
          >
            <span
              className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-all ${annual ? "left-8" : "left-1"}`}
            />
          </button>
          <span className={`text-[13px] ${annual ? "text-white" : "text-zinc-500"}`}>
            Anual
            <span className="ml-1.5 rounded-full bg-emerald/15 px-2 py-0.5 text-[10px] font-medium text-emerald">
              -22%
            </span>
          </span>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Standard */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col rounded-2xl border border-white/5 bg-ink-2 p-8"
          >
            <h3 className="text-[15px] font-medium text-zinc-400">Estándar</h3>
            <div className="mt-3 flex items-baseline gap-1">
              <span className="text-4xl font-semibold tracking-tight text-white">
                {annual ? "$699" : "$899"}
              </span>
              <span className="text-[13px] text-zinc-500">/mes</span>
            </div>
            {annual && <p className="mt-1 text-[12px] text-zinc-600">Facturado anual ($8,388)</p>}
            <p className="mt-3 text-[13px] text-zinc-500">
              Para profesionales que quieren avanzar constante.
            </p>
            <div className="my-7 h-px bg-white/5" />
            <ul className="space-y-3">
              {[
                "4 sesiones 1:1 mensuales",
                "Acceso completo a la IA",
                "Micro-lecciones diarias",
                "Evaluaciones mensuales",
                "Certificado de avance",
              ].map((f) => (
                <li key={f} className="flex items-start gap-3 text-[14px] text-zinc-300">
                  <span className="mt-0.5 text-emerald">
                    <Check size={15} weight="bold" />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <a
              href="#cta"
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.04] py-3.5 text-[14px] font-medium text-white transition-all hover:bg-white/[0.08] hover:border-white/15 active:scale-[0.98]"
            >
              Empezar estándar
            </a>
          </motion.div>

          {/* Pro */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col rounded-2xl border border-emerald/20 bg-emerald/[0.03] p-8"
          >
            <div className="absolute -top-3 left-8 inline-flex rounded-full bg-emerald px-3 py-1 text-[11px] font-semibold text-ink">
              Más popular
            </div>
            <h3 className="text-[15px] font-medium text-emerald">Pro</h3>
            <div className="mt-3 flex items-baseline gap-1">
              <span className="text-4xl font-semibold tracking-tight text-white">
                {annual ? "$1,299" : "$1,599"}
              </span>
              <span className="text-[13px] text-zinc-500">/mes</span>
            </div>
            {annual && <p className="mt-1 text-[12px] text-zinc-600">Facturado anual ($15,588)</p>}
            <p className="mt-3 text-[13px] text-zinc-500">
              Para quienes van por puestos internacionales.
            </p>
            <div className="my-7 h-px bg-white/5" />
            <ul className="space-y-3">
              {[
                "8 sesiones 1:1 mensuales",
                "Workshops semanales en vivo",
                "Preparación TOEFL / IELTS",
                "Mentoría mensual de carrera",
                "Acceso a comunidad privada",
                "Todo del plan Estándar",
              ].map((f) => (
                <li key={f} className="flex items-start gap-3 text-[14px] text-zinc-300">
                  <span className="mt-0.5 text-emerald">
                    <Check size={15} weight="bold" />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <MagneticButton>
              <a
                href="#cta"
                className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white py-3.5 text-[14px] font-semibold text-ink transition-all hover:bg-zinc-100 active:scale-[0.98]"
              >
                Empezar Pro
                <ArrowRight size={14} weight="bold" />
              </a>
            </MagneticButton>
          </motion.div>
        </div>

        <p className="mt-10 text-center text-[12px] text-zinc-600">
          7 días de prueba. Si no te convence, te devolvemos tu dinero.
        </p>
      </div>
    </section>
  );
}

/* ============ FINAL CTA ============ */
function FinalCTA() {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="cta" ref={ref} className="relative py-28">
      <div className="mx-auto max-w-4xl px-6">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[32px] border border-white/5 bg-gradient-to-b from-ink-2 to-ink p-12 text-center md:p-20"
        >
          {/* Glow */}
          <div className="pointer-events-none absolute -top-40 left-1/2 h-[300px] w-[500px] -translate-x-1/2 rounded-full bg-emerald/10 blur-[80px]" />

          <div className="relative">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[12px] text-zinc-300 backdrop-blur-md">
              <span className="text-emerald"><Lightning size={12} weight="fill" /></span>
              Empieza hoy, habla en 30 días
            </p>
            <h2 className="text-[clamp(2rem,5vw,3.75rem)] font-semibold leading-[1.05] tracking-tight text-white">
              Tu primera clase es<br />
              <span className="gradient-text">totalmente gratis.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-[15px] text-zinc-400">
              Agenda una sesión de 30 minutos. Conoces a tu tutor. Probamos el método.
              Decides si es para ti.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <MagneticButton>
                <a
                  href="#"
                  className="group inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-[15px] font-semibold text-ink transition-all hover:bg-zinc-100 active:scale-[0.98]"
                >
                  Agendar clase muestra
                  <span className="transition-transform group-hover:translate-x-0.5"><ArrowRight size={16} weight="bold" /></span>
                </a>
              </MagneticButton>
              <a
                href="tel:+525512345678"
                className="inline-flex items-center gap-2 text-[14px] text-zinc-400 transition-colors hover:text-white"
              >
                o llámanos al 55 1234 5678
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ============ FOOTER ============ */
function Footer() {
  return (
    <footer className="border-t border-white/5 bg-ink py-14">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <BrandLogo size={32} />
            <p className="mt-4 text-[13px] leading-relaxed text-zinc-500">
              Inglés empresarial para profesionales mexicanos.
              Hecho con cuidado en la Ciudad de México.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <div>
              <p className="mb-4 text-[12px] font-medium text-zinc-400">Producto</p>
              <ul className="space-y-2.5">
                <li><a href="#programa" className="text-[13px] text-zinc-500 transition-colors hover:text-white">Programa</a></li>
                <li><a href="#precios" className="text-[13px] text-zinc-500 transition-colors hover:text-white">Precios</a></li>
                <li><a href="#" className="text-[13px] text-zinc-500 transition-colors hover:text-white">Empresas</a></li>
                <li><a href="#" className="text-[13px] text-zinc-500 transition-colors hover:text-white">Para equipos</a></li>
              </ul>
            </div>
            <div>
              <p className="mb-4 text-[12px] font-medium text-zinc-400">Recursos</p>
              <ul className="space-y-2.5">
                <li><a href="#" className="text-[13px] text-zinc-500 transition-colors hover:text-white">Blog</a></li>
                <li><a href="#" className="text-[13px] text-zinc-500 transition-colors hover:text-white">Guías gratuitas</a></li>
                <li><a href="#" className="text-[13px] text-zinc-500 transition-colors hover:text-white">Test de nivel</a></li>
                <li><a href="#" className="text-[13px] text-zinc-500 transition-colors hover:text-white">FAQ</a></li>
              </ul>
            </div>
            <div>
              <p className="mb-4 text-[12px] font-medium text-zinc-400">Empresa</p>
              <ul className="space-y-2.5">
                <li><a href="#" className="text-[13px] text-zinc-500 transition-colors hover:text-white">Nosotros</a></li>
                <li><a href="#" className="text-[13px] text-zinc-500 transition-colors hover:text-white">Empleo</a></li>
                <li><a href="#" className="text-[13px] text-zinc-500 transition-colors hover:text-white">Contacto</a></li>
                <li><a href="#" className="text-[13px] text-zinc-500 transition-colors hover:text-white">Prensa</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 md:flex-row">
          <p className="text-[12px] text-zinc-600">
            Neutral English 2026. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-5">
            <a href="#" className="text-[12px] text-zinc-600 transition-colors hover:text-white">Términos</a>
            <a href="#" className="text-[12px] text-zinc-600 transition-colors hover:text-white">Privacidad</a>
            <a href="#" className="text-[12px] text-zinc-600 transition-colors hover:text-white">Reembolso</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ============ MAGNETIC BUTTON ============ */
function MagneticButton({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useRef(0);
  const y = useRef(0);
  const [, forceUpdate] = useState(0);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.current = (e.clientX - centerX) * 0.18;
    y.current = (e.clientY - centerY) * 0.18;
    forceUpdate((n) => n + 1);
  }, []);

  const handleMouseLeave = useCallback(() => {
    x.current = 0;
    y.current = 0;
    forceUpdate((n) => n + 1);
  }, []);

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate(${x.current}px, ${y.current}px)`,
        transition: "transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className="magnetic-wrap"
    >
      {children}
    </div>
  );
}