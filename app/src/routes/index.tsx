import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, useRef, useMemo, useCallback } from "react";
import { motion, useReducedMotion, useScroll, useTransform, useInView, AnimatePresence } from "motion/react";
import { ArrowRight, Check, ChartBar, Clock, Users, Star, Briefcase, Sparkle } from "@phosphor-icons/react";

export const Route = createFileRoute("/")({
  component: HomePage,
});

/* ========= SMOOTH SCROLL ========= */
function SmoothScroller({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    return () => { document.documentElement.style.scrollBehavior = ""; };
  }, []);
  return <div ref={ref}>{children}</div>;
}

/* ========= LOGO ========= */
function Logo({ size = 28 }: { size?: number }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2.5" style={{ height: size }}>
      <svg width={size * 0.85} height={size} viewBox="0 0 28 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="mg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#34d399" /><stop offset="100%" stopColor="#059669" />
          </linearGradient>
        </defs>
        <path d="M14 1.5C16 2 18 3.5 19.5 6C20.5 7.5 21 9 21 11C22 11.5 23.5 12.5 24.5 14C25.5 15.5 26 17.5 26 20C25.5 22 24 23.5 22.5 24.5C21 25.5 19.5 26 17.5 26C17 27.5 15.5 29.5 14 30.5C12.5 29.5 11 27.5 10.5 26C8.5 26 7 25.5 5.5 24.5C4 23.5 2.5 22 2 20C2 17.5 2.5 15.5 3.5 14C4.5 12.5 6 11.5 7 11C7 9 7.5 7.5 8.5 6C10 3.5 12 2 14 1.5Z" fill="url(#mg)" />
        <path d="M10 7C12 6 14.5 5.5 16.5 7C17 9 16.5 11 15 12C13 13 11 13.5 9 12.5C8.5 10 9 8.5 10 7Z" fill="white" fillOpacity="0.15" />
      </svg>
      <span className="text-[13px] font-bold tracking-[0.18em] text-white">NEUTRAL</span>
      <span className="ml-1 text-[10px] font-medium tracking-[0.28em] text-emerald-400">ENGLISH</span>
    </motion.div>
  );
}

/* ========= NAV ========= */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-ink/80 backdrop-blur-xl border-b border-white/5" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 md:px-6">
        <a href="/"><Logo size={24} /></a>
        <a href="#cta" className="group inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-[12px] font-semibold text-ink transition-all hover:bg-zinc-200 active:scale-[0.97]">
          Clase gratis
          <span className="transition-transform group-hover:translate-x-0.5"><ArrowRight size={11} weight="bold" /></span>
        </a>
      </div>
    </motion.nav>
  );
}

/* ========= UTILITY ========= */
function FadeUp({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function StaggerChildren({ children, delay = 0 }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={{ visible: { transition: { staggerChildren: 0.06, delayChildren: delay } }, hidden: {} }}
    >
      {children}
    </motion.div>
  );
}

function ChildItem({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } } }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ========= HERO ========= */
function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const tl = useMemo(() => ["Inglés que", "suena a ti."], []);

  return (
    <motion.section ref={ref} style={{ opacity }} className="relative flex min-h-[88svh] items-center overflow-hidden pt-16">
      {/* Animated bg */}
      <motion.div style={{ y: parallaxY }} className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 hero-grid opacity-30" />
        <motion.div
          animate={{ scale: [1, 1.02, 1], rotate: [0, 0.3, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-60 left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-emerald/8 blur-[130px]"
        />
        {/* Floating orbs */}
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            animate={{ y: [0, -15 - i * 8, 0], x: [0, i * 5, 0] }}
            transition={{ duration: 4 + i * 1.5, repeat: Infinity, ease: "easeInOut", delay: i * 1.2 }}
            className="absolute rounded-full mix-blend-screen"
            style={{
              width: 60 + i * 40,
              height: 60 + i * 40,
              left: `${20 + i * 35}%`,
              top: `${40 + i * 15}%`,
              background: i === 1 ? "radial-gradient(circle, rgba(52,211,153,0.08), transparent)" : "radial-gradient(circle, rgba(52,211,153,0.05), transparent)",
            }}
          />
        ))}
      </motion.div>

      <div className="relative mx-auto w-full max-w-7xl px-4 pb-16 md:px-6">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-zinc-300 backdrop-blur-md">
              <span className="flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-1.5 w-1.5 animate-ping rounded-full bg-emerald opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald" />
              </span>
              7 días gratis
            </span>
          </motion.div>

          <h1 className="mt-5 text-[clamp(2.8rem,10vw,5.5rem)] font-semibold leading-[0.95] tracking-tight">
            {tl.map((line, i) => (
              <div key={i} className="overflow-hidden">
                <motion.div
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.7, delay: 0.3 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                >
                  {i === 1 ? <span className="bg-gradient-to-r from-emerald-300 via-emerald-400 to-emerald-200 bg-clip-text text-transparent bg-[length:200%_100%] animate-gradient">{line}</span> : line}
                </motion.div>
              </div>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-4 max-w-md text-[14px] leading-relaxed text-zinc-400 md:text-[15px]"
          >
            Para profesionales mexicanos. 12 min al día.
            Suenas a ti, no a un gringo falso.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:justify-center"
          >
            <a href="#cta" className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[13px] font-semibold text-ink transition-all hover:bg-zinc-100 active:scale-[0.97]">
              Prueba 7 días gratis
              <span className="transition-transform group-hover:translate-x-0.5"><ArrowRight size={13} weight="bold" /></span>
            </a>
            <a href="#programa" className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-6 py-3 text-[13px] font-medium text-white/70 transition-all hover:border-white/20 hover:text-white">
              Ver programa
            </a>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}

/* ========= STATS MINI ========= */
function StatsStrip() {
  const stats = useMemo(() => [
    { v: "5,200+", l: "Alumnos activos" },
    { v: "4.9", l: "Calificación" },
    { v: "12min", l: "Al día" },
  ], []);

  return (
    <section className="border-y border-white/5 bg-ink-2/30">
      <div className="mx-auto flex max-w-3xl divide-x divide-white/5">
        {stats.map((s, i) => (
          <FadeUp key={s.l} delay={i * 0.1} className="flex-1 py-6 text-center">
            <p className="text-[clamp(1.3rem,2.5vw,1.8rem)] font-semibold tracking-tight text-white">{s.v}</p>
            <p className="mt-0.5 text-[11px] text-zinc-500">{s.l}</p>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}

/* ========= PROGRAMA (compact) ========= */
function Programa() {
  const items = useMemo(() => [
    { icon: Briefcase, title: "Inglés empresarial", desc: "Presentaciones, juntas, correos. El que usas en el trabajo." },
    { icon: Sparkle, title: "IA adaptativa", desc: "Contenido a tu nivel, industria y ritmo." },
    { icon: Users, title: "Tutores 1:1", desc: "Hablas desde el día uno con nativos." },
    { icon: ChartBar, title: "Métricas reales", desc: "Cada semana ves tu avance." },
  ], []);

  return (
    <section id="programa" className="relative py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <FadeUp>
          <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.2em] text-emerald-400">El programa</p>
          <h2 className="text-[clamp(1.8rem,4vw,2.8rem)] font-semibold leading-[1.05] tracking-tight text-white">
            Todo en uno.
          </h2>
        </FadeUp>

        <StaggerChildren delay={0.2}>
          <div className="mt-8 grid gap-px overflow-hidden rounded-xl border border-white/5 bg-white/5 md:grid-cols-4">
            {items.map((item) => (
              <ChildItem key={item.title}>
                <div className="group h-full bg-ink p-5 transition-all hover:bg-ink-2 md:p-6">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.04] text-emerald-400 transition-all group-hover:bg-emerald-400/10">
                    <item.icon size={18} weight="duotone" />
                  </div>
                  <h3 className="mt-3 text-[15px] font-semibold text-white">{item.title}</h3>
                  <p className="mt-1 text-[13px] text-zinc-500">{item.desc}</p>
                </div>
              </ChildItem>
            ))}
          </div>
        </StaggerChildren>

        {/* Testimonial inline */}
        <FadeUp delay={0.3}>
          <div className="relative mt-8 rounded-xl border border-white/5 bg-ink-2/50 px-6 py-6 md:p-8">
            <svg className="absolute top-4 left-4 h-6 w-6 text-emerald-400/20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M7.17 6C4.87 6 3 7.87 3 10.17v7.83h7V10.17H5.83c0-1.58 1.05-2.93 2.5-3.41V6zm10 0c-2.3 0-4.17 1.87-4.17 4.17v7.83h7v-5.83h-4.17c0-1.58 1.05-2.93 2.5-3.41V6z" />
            </svg>
            <p className="relative text-[13px] leading-relaxed text-zinc-300 md:text-[14px]">
              "En 4 meses pasé de temer las juntas en inglés a liderarlas. Mi jefe lo notó."
            </p>
            <p className="mt-3 text-[12px] text-zinc-600">Ana García — Product Manager, fintech</p>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

/* ========= PRICING ========= */
function Pricing() {
  const reduceMotion = useReducedMotion();
  const [annual, setAnnual] = useState(true);

  return (
    <section id="precios" className="relative py-20 md:py-24">
      <div className="mx-auto max-w-4xl px-4 md:px-6">
        <FadeUp>
          <p className="mb-2 text-center text-[10px] font-medium uppercase tracking-[0.2em] text-emerald-400">Precios</p>
          <h2 className="text-center text-[clamp(1.8rem,4vw,2.8rem)] font-semibold leading-[1.05] tracking-tight text-white">
            Simple.
          </h2>
        </FadeUp>

        <FadeUp delay={0.1}>
          <div className="mt-8 mb-7 flex items-center justify-center gap-2">
            <span className={`text-[12px] ${!annual ? "text-white" : "text-zinc-500"}`}>Mensual</span>
            <button
              onClick={() => setAnnual(!annual)}
              className={`relative h-6 w-12 rounded-full transition-colors ${annual ? "bg-emerald-400" : "bg-zinc-800"}`}
            >
              <span className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all ${annual ? "left-7" : "left-1"}`} />
            </button>
            <span className={`text-[12px] ${annual ? "text-white" : "text-zinc-500"}`}>
              Anual <span className="ml-0.5 rounded-full bg-emerald-400/15 px-1.5 py-0.5 text-[9px] font-medium text-emerald-300">-22%</span>
            </span>
          </div>
        </FadeUp>

        <div className="grid gap-4 md:grid-cols-2">
          {[{ plan: "Estándar", price: annual ? "699" : "899", desc: "Para profesionales que quieren avanzar constante.", features: ["4 sesiones 1:1 / mes", "IA + micro-lecciones", "Evaluación mensual", "Certificado"], popular: false },
            { plan: "Pro", price: annual ? "1,299" : "1,599", desc: "Para quienes van por puestos internacionales.", features: ["8 sesiones 1:1 / mes", "Workshops en vivo", "Preparación TOEFL/IELTS", "Comunidad privada"], popular: true }
          ].map((p, i) => (
            <FadeUp key={p.plan} delay={0.15 + i * 0.1}>
              <div className={`relative flex flex-col rounded-2xl p-6 transition-all ${
                p.popular
                  ? "border border-emerald-400/20 bg-emerald-400/[0.04]"
                  : "border border-white/5 bg-ink-2"
              }`}>
                {p.popular && (
                  <div className="absolute -top-2.5 left-6 inline-flex rounded-full bg-emerald-400 px-2.5 py-0.5 text-[10px] font-semibold text-ink">
                    Más popular
                  </div>
                )}
                <h3 className={`text-[13px] font-medium ${p.popular ? "text-emerald-400" : "text-zinc-400"}`}>{p.plan}</h3>
                <div className="mt-2 flex items-baseline gap-0.5">
                  <span className="text-[clamp(1.5rem,2.5vw,2rem)] font-semibold tracking-tight text-white">${p.price}</span>
                  <span className="text-[12px] text-zinc-500">/mes</span>
                </div>
                <p className="mt-1 text-[12px] text-zinc-500">{p.desc}</p>
                <div className="my-5 h-px bg-white/5" />
                <ul className="space-y-2.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-[13px] text-zinc-300">
                      <span className="mt-0.5 text-emerald-400"><Check size={13} weight="bold" /></span>
                      {f}
                    </li>
                  ))}
                </ul>
                <a href="#cta" className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full py-3 text-[13px] font-medium transition-all active:scale-[0.97] ${
                  p.popular
                    ? "bg-white text-ink hover:bg-zinc-100"
                    : "border border-white/10 bg-white/[0.04] text-white hover:bg-white/[0.08]"
                }`}>
                  {p.popular ? <>Comenzar Pro <span className="transition-transform group-hover:translate-x-0.5"><ArrowRight size={12} weight="bold" /></span></> : "Comenzar Estándar"}
                </a>
              </div>
            </FadeUp>
          ))}
        </div>

        <FadeUp delay={0.3}>
          <p className="mt-6 text-center text-[11px] text-zinc-600">7 días de prueba. Si no te gusta, te devolvemos tu dinero.</p>
        </FadeUp>
      </div>
    </section>
  );
}

/* ========= CTA ========= */
function CTA() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="cta" ref={ref} className="relative py-16 md:py-20">
      <div className="mx-auto max-w-3xl px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-b from-ink-2 to-ink px-8 py-12 text-center md:p-16"
        >
          <motion.div
            animate={{ scale: [1, 1.03, 1] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -top-40 left-1/2 h-[250px] w-[400px] -translate-x-1/2 rounded-full bg-emerald-400/10 blur-[80px]"
          />

          <div className="relative">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] text-zinc-300 backdrop-blur-sm">
              <span className="text-emerald-400"><Sparkle size={10} weight="fill" /></span>
              Empieza hoy. Habla en 30 días.
            </span>
            <h2 className="mt-5 text-[clamp(1.8rem,4.5vw,3rem)] font-semibold leading-[1.05] tracking-tight text-white">
              Tu primera semana es <span className="bg-gradient-to-r from-emerald-300 to-emerald-200 bg-clip-text text-transparent animate-gradient">gratis.</span>
            </h2>
            <p className="mx-auto mt-3 max-w-md text-[13px] text-zinc-400">
              Clase muestra de 30 min. Sin compromiso.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <a href="#" className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[14px] font-semibold text-ink transition-all hover:bg-zinc-100 active:scale-[0.97]">
                Agendar clase muestra
                <span className="transition-transform group-hover:translate-x-0.5"><ArrowRight size={14} weight="bold" /></span>
              </a>
              <a href="tel:+525512345678" className="text-[12px] text-zinc-500 transition-colors hover:text-white">O llama al 55 1234 5678</a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ========= FOOTER ========= */
function Footer() {
  return (
    <footer className="border-t border-white/5 bg-ink py-8">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex items-center gap-3">
            <Logo size={20} />
          </div>
          <p className="text-[11px] text-zinc-600">Neutral English 2026</p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-[11px] text-zinc-600 transition-colors hover:text-white">Términos</a>
            <a href="#" className="text-[11px] text-zinc-600 transition-colors hover:text-white">Privacidad</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ========= PAGE ========= */
function HomePage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <SmoothScroller>
      <main className="relative bg-ink text-white overflow-x-hidden">
        <Nav />
        <Hero />
        <StatsStrip />
        <Programa />
        <Pricing />
        <CTA />
        <Footer />
      </main>
    </SmoothScroller>
  );
}
