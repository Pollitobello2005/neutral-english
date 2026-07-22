import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, useRef, useMemo, useCallback } from "react";
import { motion, useReducedMotion, useScroll, useTransform, useSpring, useInView, AnimatePresence } from "motion/react";
import { ArrowRight, Star, Check, Play, CaretRight } from "@phosphor-icons/react";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <main className="relative bg-black text-white overflow-hidden">
      <Nav />
      <HeroSection />
      <StatsBand />
      <ProgramsHorizontal />
      <MethodologyStack />
      <ResultsSection />
      <PricingSection />
      <FinalCTA />
      <Footer />
    </main>
  );
}

/* =========================================================
   NAV
   ========================================================= */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-black/80 backdrop-blur-2xl border-b border-white/5" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="/" className="flex items-center gap-2.5">
          <div className="relative flex h-7 w-7 items-center justify-center rounded-md bg-white">
            <span className="text-[11px] font-bold text-black tracking-tight">NE</span>
          </div>
          <span className="text-[15px] font-semibold tracking-tight text-white">Neutral English</span>
        </a>
        <div className="hidden items-center gap-8 md:flex">
          <a href="#programas" className="text-[13px] text-zinc-400 transition-colors hover:text-white">Programas</a>
          <a href="#metodo" className="text-[13px] text-zinc-400 transition-colors hover:text-white">Método</a>
          <a href="#resultados" className="text-[13px] text-zinc-400 transition-colors hover:text-white">Resultados</a>
          <a href="#precios" className="text-[13px] text-zinc-400 transition-colors hover:text-white">Precios</a>
        </div>
        <div className="flex items-center gap-3">
          <a href="#" className="hidden text-[13px] text-zinc-400 transition-colors hover:text-white sm:block">Iniciar sesión</a>
          <a href="#cta" className="group inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[13px] font-medium text-black transition-all hover:bg-zinc-200 active:scale-[0.97]">
            Empezar
            <ArrowRight size={12} weight="bold" />
          </a>
        </div>
      </div>
    </motion.nav>
  );
}

/* =========================================================
   HERO
   ========================================================= */
function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const subOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);

  const titleLines = ["Habla inglés.", "Sin acento falso.", "Con confianza real."];

  return (
    <section ref={heroRef} className="relative min-h-[100svh] flex items-center overflow-hidden">
      {/* Background image with parallax */}
      <motion.div
        style={{ scale: imgScale, y: imgY }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/40 via-black/20 to-black" />
        <div className="absolute inset-0 z-20 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        <img
          src="/assets/hero-student.jpg"
          alt=""
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-32">
        <motion.div style={{ y: titleY }} className="max-w-3xl">
          {/* Eyebrow pill */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mb-8"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[12px] text-zinc-300 backdrop-blur-md">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-green-500" />
              </span>
              Curso 2026 abierto — Cupos limitados
            </span>
          </motion.div>

          {/* Title — line by line reveal */}
          <h1 className="text-[clamp(2.75rem,8vw,6.5rem)] font-semibold leading-[0.95] tracking-tight text-white">
            {titleLines.map((line, i) => (
              <div key={i} className="overflow-hidden">
                <motion.div
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.4 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                >
                  {line}
                </motion.div>
              </div>
            ))}
          </h1>

          {/* Subtitle */}
          <motion.div style={{ opacity: subOpacity }}>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 max-w-lg text-[17px] leading-relaxed text-zinc-400"
            >
              El método de inglés empresarial diseñado para profesionales mexicanos.
              Pierdes el miedo. Ganas claridad. Suenas a ti.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.05, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <MagneticButton>
                <a href="#cta" className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[14px] font-semibold text-black transition-all hover:bg-zinc-100 active:scale-[0.98]">
                  Prueba gratis
                  <ArrowRight size={14} weight="bold" />
                </a>
              </MagneticButton>
              <a href="#metodo" className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3.5 text-[14px] font-medium text-white/80 transition-all hover:border-white/30 hover:text-white active:scale-[0.98]">
                <Play size={14} weight="fill" />
                Ver método
              </a>
            </motion.div>

            {/* Trust strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.4, ease: [0.22, 1, 0.36, 1] }}
              className="mt-14 flex items-center gap-6"
            >
              <div className="flex -space-x-2">
                {["A", "C", "V", "D"].map((letter, i) => (
                  <div
                    key={i}
                    className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-black bg-zinc-800 text-[11px] font-medium text-white"
                  >
                    {letter}
                  </div>
                ))}
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <span className="text-amber-400"><Star size={12} weight="fill" /></span>
                  ))}
                </div>
                <p className="text-[12px] text-zinc-500">+5,200 estudiantes en México</p>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-10 w-6 items-start justify-center rounded-full border border-white/15"
        >
          <div className="mt-1.5 h-1.5 w-0.5 rounded-full bg-white/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}

/* =========================================================
   STATS BAND
   ========================================================= */
function StatsBand() {
  const stats = useMemo(() => [
    { value: "94%", label: "de avance en 3 meses" },
    { value: "5,200+", label: "estudiantes activos" },
    { value: "4.9/5", label: "calificación promedio" },
    { value: "24/7", label: "acceso a IA conversacional" },
  ], []);

  return (
    <section className="border-y border-white/5 bg-black py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat, i) => (
            <AnimatedNumber
              key={stat.label}
              value={stat.value}
              label={stat.label}
              delay={i * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function AnimatedNumber({ value, label, delay = 0 }: { value: string; label: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const reduceMotion = useReducedMotion();

  return (
    <div ref={ref} className="flex flex-col gap-1.5">
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
        className="text-[clamp(2rem,5vw,3.5rem)] font-semibold tracking-tight text-white"
      >
        {value}
      </motion.div>
      <motion.p
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: delay + 0.15 }}
        className="text-[13px] text-zinc-500"
      >
        {label}
      </motion.p>
    </div>
  );
}

/* =========================================================
   PROGRAMS — HORIZONTAL SCROLL PINNED
   ========================================================= */
function ProgramsHorizontal() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const programs = useMemo(() => [
    {
      num: "01",
      title: "Business English",
      desc: "Presentaciones, correos, reuniones internacionales. El inglés que necesitas para subir de puesto.",
      color: "from-white/5 to-white/[0.02]",
      accent: "bg-white/10 text-white",
      topics: ["Presentaciones ejecutivas", "Correos profesionales", "Negociación", "Entrevistas de trabajo"],
    },
    {
      num: "02",
      title: "Conversación Fluida",
      desc: "Pierde el miedo a hablar. Sesiones 1:1 con tutores nativos. Empiezas a hablar desde el día 1.",
      color: "from-green-500/10 to-transparent",
      accent: "bg-green-500/15 text-green-400",
      topics: ["Speaking 1:1 diario", "Pronunciación neutra", "Vocabulario de la vida real", "Manejo de la duda"],
    },
    {
      num: "03",
      title: "Certificación TOEFL / IELTS",
      desc: "Prepárate para el examen con simulacros reales y coaching personalizado. Resultados garantizados.",
      color: "from-blue-500/10 to-transparent",
      accent: "bg-blue-500/15 text-blue-400",
      topics: ["Simulacros semanales", "Corrección de writing", "Estrategias de reading", "Speaking con examinador"],
    },
    {
      num: "04",
      title: "Writing Profesional",
      desc: "De correos a propuestas. Aprende a escribir con claridad, estilo y autoridad.",
      color: "from-purple-500/10 to-transparent",
      accent: "bg-purple-500/15 text-purple-400",
      topics: ["Correos ejecutivos", "Propuestas comerciales", "Reportes técnicos", "Redacción LinkedIn"],
    },
  ], []);

  // Horizontal scroll effect via GSAP
  useEffect(() => {
    if (reduceMotion) return;
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const handleScroll = () => {
      const rect = section.getBoundingClientRect();
      const progress = -rect.top / (rect.height - window.innerHeight);
      const clampedProgress = Math.max(0, Math.min(1, progress));
      const maxTranslate = track.scrollWidth - window.innerWidth;
      track.style.transform = `translateX(-${clampedProgress * maxTranslate}px)`;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [reduceMotion]);

  return (
    <section
      id="programas"
      ref={sectionRef}
      className="relative h-[300vh] bg-black"
    >
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
        <div className="mx-auto w-full max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mb-12"
          >
            <p className="mb-3 text-[12px] font-medium uppercase tracking-[0.2em] text-green-500">Programas</p>
            <h2 className="max-w-3xl text-[clamp(2rem,5vw,4rem)] font-semibold leading-[1.05] tracking-tight text-white">
              El inglés que necesitas,<br />para el nivel que quieres llegar.
            </h2>
          </motion.div>
        </div>

        <div ref={trackRef} className="flex gap-6 px-6 will-change-transform">
          {programs.map((prog, i) => (
            <div
              key={prog.title}
              className={`flex h-[520px] w-[380px] shrink-0 flex-col justify-between rounded-3xl border border-white/5 bg-gradient-to-b ${prog.color} p-8`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-mono text-zinc-500">{prog.num}</span>
                  <span className={`rounded-full px-3 py-1 text-[11px] font-medium ${prog.accent}`}>
                    {i === 1 ? "Más popular" : "Programa"}
                  </span>
                </div>
                <h3 className="mt-6 text-[28px] font-semibold leading-tight tracking-tight text-white">
                  {prog.title}
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-zinc-400">
                  {prog.desc}
                </p>
              </div>
              <div>
                <ul className="mb-6 space-y-2.5">
                  {prog.topics.map((t) => (
                    <li key={t} className="flex items-center gap-2.5 text-[13px] text-zinc-300">
                      <span className="text-green-500"><Check size={14} weight="bold" /></span>
                      {t}
                    </li>
                  ))}
                </ul>
                <a
                  href="#cta"
                  className="group inline-flex items-center gap-1.5 text-[13px] font-medium text-white transition-all hover:gap-2.5"
                >
                  Saber más
                  <CaretRight size={14} weight="bold" />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-10 flex w-full max-w-7xl items-center justify-between px-6">
          <p className="text-[12px] text-zinc-600">Desplázate para explorar</p>
          <div className="flex gap-1.5">
            {programs.map((_, i) => (
              <div key={i} className="h-1 w-8 rounded-full bg-white/10" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   METHODOLOGY — STICKY STACK
   ========================================================= */
function MethodologyStack() {
  const cards = useMemo(() => [
    {
      step: "Paso 01",
      title: "Diagnóstico preciso",
      desc: "Una evaluación de 15 minutos de speaking, listening y writing. Sin presión, sin juicios. Sabes exactamente en qué nivel estás y qué necesitas.",
      detail: "Evaluación personalizada + plan de estudio a tu medida.",
      bg: "bg-zinc-950",
    },
    {
      step: "Paso 02",
      title: "Inmersión diaria",
      desc: "Sesiones 1:1 con tutores certificados, ejercicios con IA que se adaptan a tu nivel, y práctica de conversación real todos los días.",
      detail: "Hablas más en un mes que en un año de escuela tradicional.",
      bg: "bg-black",
    },
    {
      step: "Paso 03",
      title: "Resultados medibles",
      desc: "Cada semana ves tu progreso. Métricas reales de fluidez, pronunciación y vocabulario. Ajustamos el plan según tu avance.",
      detail: "94% de los estudiantes avanzan un nivel en 3 meses.",
      bg: "bg-zinc-950",
    },
  ], []);

  return (
    <section id="metodo" className="relative bg-black py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-20 max-w-3xl">
          <p className="mb-3 text-[12px] font-medium uppercase tracking-[0.2em] text-green-500">Método</p>
          <h2 className="text-[clamp(2rem,5vw,4rem)] font-semibold leading-[1.05] tracking-tight text-white">
            Simple. Efectivo.<br />Sin relleno.
          </h2>
          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-zinc-400">
            No hay fórmulas mágicas. Hay un sistema probado que te lleva de "no me atrevo"
            a "hablo con confianza" en meses, no años.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {cards.map((card, i) => (
            <MethodologyCard key={card.step} card={card} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function MethodologyCard({ card, index }: { card: any; index: number }) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      initial={reduceMotion ? false : { opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative flex h-full flex-col rounded-3xl border border-white/5 ${card.bg} p-8 transition-all hover:border-white/10`}
    >
      <div className="mb-6 flex items-center gap-3">
        <span className="text-[12px] font-mono text-zinc-500">{card.step}</span>
        <div className="h-px flex-1 bg-white/5" />
      </div>
      <h3 className="mb-4 text-2xl font-semibold leading-tight tracking-tight text-white">
        {card.title}
      </h3>
      <p className="text-[14px] leading-relaxed text-zinc-400">
        {card.desc}
      </p>
      <div className="mt-8 border-t border-white/5 pt-6">
        <p className="text-[13px] font-medium text-green-400">
          {card.detail}
        </p>
      </div>
    </motion.div>
  );
}

/* =========================================================
   RESULTS / TESTIMONIALS
   ========================================================= */
function ResultsSection() {
  const testimonials = useMemo(() => [
    {
      quote: "En 4 meses pasé de temer las juntas en inglés a liderarlas. Mi jefe incluso comentó mi progreso.",
      name: "Ana García",
      role: "Product Manager, Byte",
      number: "01",
    },
    {
      quote: "El método Neutro es distinto. No te hacen imitar un acento gringo. Te enseñan a hablar claro y seguro siendo tú.",
      name: "Carlos Mendoza",
      role: "Ingeniero de Software, Stori",
      number: "02",
    },
    {
      quote: "Saqué 105 en TOEFL. Pensé que sería imposible. El simulacro semanal fue la clave.",
      name: "Valeria Ramírez",
      role: "Estudiante de maestría, ITAM",
      number: "03",
    },
  ], []);

  return (
    <section id="resultados" className="relative bg-black py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 text-[12px] font-medium uppercase tracking-[0.2em] text-green-500">Resultados</p>
            <h2 className="text-[clamp(2rem,5vw,4rem)] font-semibold leading-[1.05] tracking-tight text-white">
              No solo lo decimos nosotros.
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-zinc-500">
            Historias reales de estudiantes que pasaron de "entiendo pero no hablo"
            a presentar en inglés con confianza.
          </p>
        </div>

        <div className="grid gap-px bg-white/5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.number} t={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ t, index }: { t: any; index: number }) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      initial={reduceMotion ? false : { opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group bg-black p-8 transition-all hover:bg-zinc-950 md:p-10"
    >
      <p className="mb-2 font-mono text-[11px] text-zinc-600">{t.number} / 03</p>
      <p className="mt-6 text-[19px] leading-relaxed text-white md:text-[22px]">
        "{t.quote}"
      </p>
      <div className="mt-10 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-800 text-[13px] font-medium text-white">
          {t.name.charAt(0)}
        </div>
        <div>
          <p className="text-[14px] font-medium text-white">{t.name}</p>
          <p className="text-[12px] text-zinc-500">{t.role}</p>
        </div>
      </div>
    </motion.div>
  );
}

/* =========================================================
   PRICING — ULTRA MINIMAL
   ========================================================= */
function PricingSection() {
  const reduceMotion = useReducedMotion();

  const plans = useMemo(() => [
    {
      name: "Mensual",
      price: "$899",
      period: "por mes",
      desc: "Para empezar y ver cómo va. Sin compromiso.",
      features: [
        "4 sesiones 1:1 mensuales",
        "Acceso completo a la IA",
        "Ejercicios personalizados",
        "Evaluación inicial",
      ],
      cta: "Empezar mensual",
      highlight: false,
    },
    {
      name: "Anual",
      price: "$699",
      period: "por mes",
      desc: "El plan más popular. Ahorra $2,400 al año.",
      features: [
        "8 sesiones 1:1 mensuales",
        "Workshops semanales",
        "Preparación TOEFL/IELTS",
        "Mentoría mensual",
        "Certificado de avance",
      ],
      cta: "Elegir anual",
      highlight: true,
    },
  ], []);

  return (
    <section id="precios" className="relative bg-black py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <p className="mb-3 text-[12px] font-medium uppercase tracking-[0.2em] text-green-500">Precios</p>
          <h2 className="mx-auto max-w-3xl text-[clamp(2rem,5vw,4rem)] font-semibold leading-[1.05] tracking-tight text-white">
            Inversión clara. Retorno real.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-[17px] leading-relaxed text-zinc-400">
            Sin letras chiquitas. Sin cargos sorpresa. Un solo precio, todo incluido.
          </p>
        </div>

        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={reduceMotion ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={`relative flex flex-col rounded-3xl border p-10 transition-all ${
                plan.highlight
                  ? "border-green-500/30 bg-green-500/[0.02]"
                  : "border-white/5 bg-white/[0.02] hover:border-white/10"
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-3 left-10 inline-flex rounded-full bg-green-500 px-3 py-1 text-[11px] font-semibold text-black">
                  Más popular
                </div>
              )}
              <h3 className="text-[15px] font-medium text-zinc-400">{plan.name}</h3>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-5xl font-semibold tracking-tight text-white">{plan.price}</span>
                <span className="text-[14px] text-zinc-500">{plan.period}</span>
              </div>
              <p className="mt-3 text-[13px] text-zinc-500">{plan.desc}</p>
              <div className="my-8 h-px bg-white/5" />
              <ul className="space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-[14px] text-zinc-300">
                    <span className="mt-0.5 text-green-500"><Check size={15} weight="bold" /></span>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#cta"
                className={`mt-10 inline-flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-[14px] font-medium transition-all active:scale-[0.98] ${
                  plan.highlight
                    ? "bg-white text-black hover:bg-zinc-200"
                    : "border border-white/10 bg-white/5 text-white hover:bg-white/10 hover:border-white/20"
                }`}
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </div>

        <p className="mt-10 text-center text-[13px] text-zinc-500">
          Todos los planes incluyen 7 días de prueba. Si no te gusta, te devolvemos tu dinero.
        </p>
      </div>
    </section>
  );
}

/* =========================================================
   FINAL CTA
   ========================================================= */
function FinalCTA() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="cta" className="relative overflow-hidden bg-black py-32">
      <div className="absolute inset-0">
        <img src="/assets/atmosphere-bg.jpg" alt="" className="h-full w-full object-cover opacity-[0.06]" />
      </div>

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[12px] text-zinc-300 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
            Clase muestra gratis
          </p>
          <h2 className="text-[clamp(2.5rem,7vw,5.5rem)] font-semibold leading-[1] tracking-tight text-white">
            Tu primera clase,<br />sin costo. Sin compromiso.
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-[17px] leading-relaxed text-zinc-400">
            Agenda una sesión de 30 minutos. Conoces a tu tutor. Probamos el método.
            Decides si es para ti.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <MagneticButton>
              <a
                href="#"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-[15px] font-semibold text-black transition-all hover:bg-zinc-100 active:scale-[0.98]"
              >
                Agendar clase muestra
                <ArrowRight size={16} weight="bold" />
              </a>
            </MagneticButton>
            <a href="#" className="inline-flex items-center gap-2 text-[14px] text-zinc-400 transition-colors hover:text-white">
              <span>o</span>
              <span className="underline underline-offset-4 decoration-zinc-700">llámanos al 55 1234 5678</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* =========================================================
   FOOTER
   ========================================================= */
function Footer() {
  return (
    <footer className="border-t border-white/5 bg-black py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <div className="flex items-center gap-2.5">
              <div className="relative flex h-7 w-7 items-center justify-center rounded-md bg-white">
                <span className="text-[11px] font-bold text-black tracking-tight">NE</span>
              </div>
              <span className="text-[15px] font-semibold tracking-tight text-white">Neutral English</span>
            </div>
            <p className="mt-4 text-[13px] leading-relaxed text-zinc-500">
              Inglés empresarial para profesionales mexicanos.
              Hecho en CDMX.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-12 sm:grid-cols-3">
            <div>
              <p className="mb-4 text-[12px] font-medium text-zinc-400">Producto</p>
              <ul className="space-y-3">
                <li><a href="#programas" className="text-[13px] text-zinc-500 transition-colors hover:text-white">Programas</a></li>
                <li><a href="#metodo" className="text-[13px] text-zinc-500 transition-colors hover:text-white">Método</a></li>
                <li><a href="#precios" className="text-[13px] text-zinc-500 transition-colors hover:text-white">Precios</a></li>
                <li><a href="#" className="text-[13px] text-zinc-500 transition-colors hover:text-white">Empresas</a></li>
              </ul>
            </div>
            <div>
              <p className="mb-4 text-[12px] font-medium text-zinc-400">Empresa</p>
              <ul className="space-y-3">
                <li><a href="#" className="text-[13px] text-zinc-500 transition-colors hover:text-white">Nosotros</a></li>
                <li><a href="#resultados" className="text-[13px] text-zinc-500 transition-colors hover:text-white">Testimonios</a></li>
                <li><a href="#" className="text-[13px] text-zinc-500 transition-colors hover:text-white">Blog</a></li>
                <li><a href="#" className="text-[13px] text-zinc-500 transition-colors hover:text-white">Contacto</a></li>
              </ul>
            </div>
            <div>
              <p className="mb-4 text-[12px] font-medium text-zinc-400">Legal</p>
              <ul className="space-y-3">
                <li><a href="#" className="text-[13px] text-zinc-500 transition-colors hover:text-white">Términos</a></li>
                <li><a href="#" className="text-[13px] text-zinc-500 transition-colors hover:text-white">Privacidad</a></li>
                <li><a href="#" className="text-[13px] text-zinc-500 transition-colors hover:text-white">Reembolso</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 md:flex-row">
          <p className="text-[12px] text-zinc-600">
            Neutral English 2026. Todos los derechos reservados.
          </p>
          <p className="text-[12px] text-zinc-600">
            Hecho con cuidado en CDMX.
          </p>
        </div>
      </div>
    </footer>
  );
}

/* =========================================================
   MAGNETIC BUTTON
   ========================================================= */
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
    const deltaX = e.clientX - centerX;
    const deltaY = e.clientY - centerY;
    x.current = deltaX * 0.15;
    y.current = deltaY * 0.15;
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