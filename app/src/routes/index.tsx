import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, useRef, useMemo } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight, CheckCircle, Star, Globe, ChatCircle, Headphones, Pencil, SealCheck } from "@phosphor-icons/react";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <main className="relative overflow-hidden">
      <Nav />
      <HeroSection />
      <LogoWall />
      <ProgramsSection />
      <MethodologySection />
      <TestimonialsSection />
      <PricingSection />
      <FinalCTA />
      <Footer />
    </main>
  );
}

/* ---------- Nav ---------- */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "bg-brand-dark/90 backdrop-blur-xl border-b border-white/5" : "bg-transparent"}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-green text-sm font-bold text-brand-dark font-display tracking-tight">NE</div>
          <span className="font-display text-lg font-bold tracking-tight text-white">Neutral English</span>
        </a>
        <div className="hidden items-center gap-8 md:flex">
          <a href="#programas" className="text-sm text-brand-muted transition-colors hover:text-white">Programas</a>
          <a href="#metodologia" className="text-sm text-brand-muted transition-colors hover:text-white">Metodo</a>
          <a href="#testimonios" className="text-sm text-brand-muted transition-colors hover:text-white">Testimonios</a>
          <a href="#precios" className="text-sm text-brand-muted transition-colors hover:text-white">Precios</a>
          <a href="#cta" className="rounded-full bg-brand-green px-5 py-2 text-sm font-medium text-brand-dark transition-all hover:bg-brand-green-light active:scale-[0.98]">
            Empieza gratis
          </a>
        </div>
      </div>
    </nav>
  );
}

/* ---------- Hero ---------- */
function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const titleY = useTransform(scrollYProgress, [0, 0.6], [0, -60]);

  return (
    <section ref={sectionRef} className="relative min-h-dvh flex items-center overflow-hidden pt-24">
      <motion.div className="absolute inset-0 z-0" style={{ scale: imageScale }}>
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-brand-dark/80 via-brand-dark/30 to-brand-dark/80" />
        <img
          src="/assets/hero-student.jpg"
          alt="Estudiante de Neutral English"
          className="h-full w-full object-cover"
        />
      </motion.div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-start gap-8 px-6 py-20 md:flex-row md:items-center md:py-0">
        <motion.div className="max-w-2xl" style={{ y: titleY, opacity }}>
          <div className="mb-4 flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-green/30 bg-brand-green/10 px-3 py-1 text-xs font-medium text-brand-green">
              <Globe size={14} weight="bold" />
              Clases online en vivo
            </span>
          </div>
          <h1 className="font-display text-5xl font-bold leading-none tracking-tighter text-white md:text-7xl">
            Habla ingl&eacute;s
            <br />
            <span className="text-brand-green">sin perder</span>
            <br />
            tu acento
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-brand-muted md:text-lg">
            En Neutral English aprendes a comunicarte con confianza. Nuestro metodo Neutro respeta tu identidad y te da las herramientas para sonar claro, natural y profesional.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#cta" className="group inline-flex items-center gap-2 rounded-full bg-brand-green px-7 py-3.5 text-sm font-semibold text-brand-dark transition-all hover:bg-brand-green-light active:scale-[0.98]">
              Empieza gratis
              <span className="group-hover:translate-x-1 transition-transform"><ArrowRight size={18} weight="bold" /></span>
            </a>
            <a href="#programas" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3.5 text-sm font-medium text-white/80 transition-all hover:border-white/30 hover:text-white active:scale-[0.98]">
              Ver programas
            </a>
          </div>
        </motion.div>

        <div className="hidden flex-1 items-center justify-center md:flex">
          <AudioWaves />
        </div>
      </div>
    </section>
  );
}

function AudioWaves() {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) {
    return (
      <div className="flex items-center gap-4">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <div key={i} className="h-24 w-1.5 rounded-full bg-brand-green/40" />
        ))}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-[6px]">
      {[0.3, 0.5, 0.8, 0.6, 0.9, 0.7, 0.4, 0.2].map((height, i) => (
        <motion.div
          key={i}
          className="w-1.5 rounded-full bg-brand-green/60"
          animate={{
            height: [20, 60 + height * 60, 20],
          }}
          transition={{
            duration: 1.2 + i * 0.15,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.1,
          }}
        />
      ))}
    </div>
  );
}

/* ---------- Logo Wall ---------- */
function LogoWall() {
  const logos = useMemo(() => [
    { name: "CDMX", label: "Ciudad de Mexico" },
    { name: "MTY", label: "Monterrey" },
    { name: "GDL", label: "Guadalajara" },
    { name: "QRO", label: "Queretaro" },
    { name: "PUE", label: "Puebla" },
    { name: "MEX", label: "En todo Mexico" },
  ], []);

  return (
    <section className="border-y border-white/5 py-12">
      <div className="mx-auto max-w-7xl px-6">
        <p className="mb-8 text-center text-xs font-medium uppercase tracking-[0.2em] text-brand-muted">
          Estudiantes en todo Mexico
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {logos.map((logo) => (
            <div key={logo.name} className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-green/10 text-xs font-bold text-brand-green font-mono">
                {logo.name}
              </div>
              <span className="text-sm font-medium text-white/60">{logo.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Programs ---------- */
function ProgramsSection() {
  const reduceMotion = useReducedMotion();
  const programs = useMemo(() => [
    {
      icon: ChatCircle,
      title: "Conversacion",
      desc: "Practica con hablantes nativos en sesiones en vivo. Pierde el miedo a hablar desde la primera clase.",
      color: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    },
    {
      icon: Headphones,
      title: "Listening & Speaking",
      desc: "Entrena tu oido con acentos reales. Acento neutro mexicano mas variaciones internacionales.",
      color: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    },
    {
      icon: Pencil,
      title: "Writing Profesional",
      desc: "Redaccion de correos, ensayos y documentos laborales. Correccion personalizada por IA y tutores.",
      color: "bg-violet-500/10 text-violet-400 border-violet-500/20",
    },
    {
      icon: SealCheck,
      title: "Certificacion TOEFL/IELTS",
      desc: "Preparacion intensiva para examenes internacionales. Simulacros semanales con resultados inmediatos.",
      color: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    },
  ], []);

  return (
    <section id="programas" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 max-w-2xl">
          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-brand-green">Programas</p>
          <h2 className="font-display text-4xl font-bold leading-tight tracking-tighter text-white md:text-5xl">
            Tu plan, tu ritmo
          </h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-brand-muted">
            Cada programa esta disenado para un objetivo distinto. Elige el que mas se alinee con tu meta y empieza hoy.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {programs.map((prog, i) => (
            <motion.div
              key={prog.title}
              initial={reduceMotion ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative overflow-hidden rounded-2xl border border-white/5 bg-white/[0.03] p-8 transition-all hover:border-white/10 hover:bg-white/[0.06]"
            >
              <div className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl border ${prog.color}`}>
                <prog.icon size={24} weight="bold" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-white">{prog.title}</h3>
              <p className="text-sm leading-relaxed text-brand-muted">{prog.desc}</p>
              <div className="mt-6 flex items-center gap-1 text-sm font-medium text-brand-green">
                Saber mas
                <ArrowRight size={14} weight="bold" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Methodology ---------- */
function MethodologySection() {
  const reduceMotion = useReducedMotion();
  const steps = useMemo(() => [
    {
      num: "01",
      title: "Diagnostico",
      desc: "Evaluamos tu nivel actual con una prueba de speaking, listening y writing. Sin presion, sin juicios.",
      stat: "15 min",
      statLabel: "de evaluacion",
    },
    {
      num: "02",
      title: "Practica Inmersiva",
      desc: "Sesiones 1:1 con tutores certificados mas ejercicios con IA generativa. Hablas desde el dia uno.",
      stat: "3 sesiones",
      statLabel: "por semana",
    },
    {
      num: "03",
      title: "Resultados Medibles",
      desc: "Cada 4 semanas medimos tu progreso con metricas reales. Ajustamos el plan segun tu avance.",
      stat: "90%",
      statLabel: "avance en 3 meses",
    },
  ], []);

  return (
    <section id="metodologia" className="relative py-28">
      <div className="absolute inset-0 overflow-hidden">
        <img src="/assets/atmosphere-bg.jpg" alt="" className="h-full w-full object-cover opacity-[0.04]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="mb-20 max-w-2xl">
          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-brand-green">Metodo Neutro</p>
          <h2 className="font-display text-4xl font-bold leading-tight tracking-tighter text-white md:text-5xl">
            Como funciona
          </h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-brand-muted">
            No hay formulas magicas. Hay un sistema probado, consistencia y acompanamiento real.
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-[18px] top-0 h-full w-px bg-white/10 md:left-1/2 md:-translate-x-px" />

          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={reduceMotion ? false : { opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className={`relative mb-16 flex flex-col gap-6 last:mb-0 md:flex-row md:items-start md:gap-12 ${i % 2 === 0 ? "" : "md:flex-row-reverse"}`}
            >
              <div className="absolute left-0 top-1 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-brand-green text-xs font-bold text-brand-dark md:left-1/2 md:-translate-x-1/2">
                {step.num}
              </div>
              <div className="ml-14 md:ml-0 md:w-[calc(50%-3rem)]">
                <h3 className="mb-2 text-2xl font-bold text-white font-display">{step.title}</h3>
                <p className="text-sm leading-relaxed text-brand-muted">{step.desc}</p>
              </div>
              <div className="ml-14 md:ml-0 md:w-[calc(50%-3rem)]">
                <div className="mt-4 rounded-2xl border border-white/5 bg-white/[0.03] p-5 md:mt-0">
                  <p className="font-mono text-3xl font-bold text-brand-green">{step.stat}</p>
                  <p className="mt-1 text-xs text-brand-muted">{step.statLabel}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Testimonials ---------- */
function TestimonialsSection() {
  const reduceMotion = useReducedMotion();
  const testimonials = useMemo(() => [
    { name: "Ana G.", role: "Estudiante, 4 meses", text: "Siempre me dio pena hablar ingles. En Neutral encontre un espacio seguro donde equivocarme esta bien. Hoy doy presentaciones en mi trabajo sin miedo." },
    { name: "Carlos M.", role: "Profesionista, 6 meses", text: "El metodo Neutro me ayudo a sonar profesional sin tratar de imitar un acento que no es mio. Mi equipo en Estados Unidos nota la diferencia." },
    { name: "Valeria R.", role: "Estudiante, 3 meses", text: "Las sesiones con IA son increibles. Practico a las 11 de la noche y siempre hay alguien disponible para corregirme." },
    { name: "Diego F.", role: "Ingeniero, 8 meses", text: "Me prepare para el TOEFL con ellos. Subi de 78 a 105 puntos en 4 meses. El simulacro semanal fue clave." },
  ], []);

  return (
    <section id="testimonios" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-brand-green">Testimonios</p>
          <h2 className="font-display text-4xl font-bold leading-tight tracking-tighter text-white md:text-5xl">
            Lo que dicen nuestros estudiantes
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl border border-white/5 bg-white/[0.03] p-7"
            >
              <div className="mb-4 flex gap-1">
                {Array.from({ length: 5 }).map((_, j) => (
<span className="text-amber-400"><Star size={14} weight="fill" /></span>
                ))}
              </div>
              <p className="mb-5 text-sm leading-relaxed text-white/80">{t.text}</p>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-green/20 text-sm font-bold text-brand-green">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{t.name}</p>
                  <p className="text-xs text-brand-muted">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Pricing ---------- */
function PricingSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="precios" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 max-w-2xl">
          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-brand-green">Planes</p>
          <h2 className="font-display text-4xl font-bold leading-tight tracking-tighter text-white md:text-5xl">
            Inversiones claras
          </h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-brand-muted">
            Sin letras chiquitas. Un solo precio, todo incluido.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-white/5 bg-white/[0.03] p-8"
          >
            <h3 className="text-lg font-semibold text-white">Mensual</h3>
            <div className="mt-4 flex items-baseline gap-1">
              <span className="font-mono text-5xl font-bold text-white">$899</span>
              <span className="text-sm text-brand-muted">/mes</span>
            </div>
            <p className="mt-1 text-sm text-brand-muted">Facturacion mensual, sin penalizacion</p>
            <ul className="mt-8 space-y-3">
              {["4 sesiones 1:1 por mes", "Acceso a IA conversacional 24/7", "Ejercicios personalizados", "Evaluacion mensual de progreso", "Grupo de practice en Discord"].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-white/70">
                  <span className="mt-0.5 shrink-0 text-brand-green"><CheckCircle size={16} weight="fill" /></span>
                  {item}
                </li>
              ))}
            </ul>
            <a href="#cta" className="mt-8 flex w-full items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-medium text-white transition-all hover:bg-white/10 hover:border-white/20 active:scale-[0.98]">
              Elegir mensual
            </a>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative rounded-2xl border border-brand-green/30 bg-brand-green/[0.04] p-8"
          >
            <div className="absolute -top-3 left-8 inline-flex rounded-full bg-brand-green px-4 py-1 text-xs font-semibold text-brand-dark">
              Mas popular
            </div>
            <h3 className="text-lg font-semibold text-white">Anual</h3>
            <div className="mt-4 flex items-baseline gap-1">
              <span className="font-mono text-5xl font-bold text-white">$699</span>
              <span className="text-sm text-brand-muted">/mes</span>
            </div>
            <p className="mt-1 text-sm text-brand-green">Ahorras $2,400 al ano</p>
            <ul className="mt-8 space-y-3">
              {["Todo del plan mensual", "8 sesiones 1:1 por mes", "Workshops grupales semanales", "Curso intensivo TOEFL/IELTS", "Mentoria personalizada mensual", "Certificado de avance"].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-white/70">
                  <span className="mt-0.5 shrink-0 text-brand-green"><CheckCircle size={16} weight="fill" /></span>
                  {item}
                </li>
              ))}
            </ul>
            <a href="#cta" className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-brand-green px-6 py-3 text-sm font-semibold text-brand-dark transition-all hover:bg-brand-green-light active:scale-[0.98]">
              Elegir anual
              <ArrowRight size={16} weight="bold" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Final CTA ---------- */
function FinalCTA() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="cta" className="relative py-28">
      <div className="absolute inset-0 overflow-hidden">
        <img src="/assets/atmosphere-bg.jpg" alt="" className="h-full w-full object-cover opacity-[0.06]" />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="font-display text-4xl font-bold leading-tight tracking-tighter text-white md:text-5xl">
            Tu primera clase es gratis
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-brand-muted">
            Agenda una sesion de diagnostico sin compromiso. Conoces a tu tutor, probamos el metodo y decides si es para ti.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a href="#" className="group inline-flex items-center gap-2 rounded-full bg-brand-green px-8 py-4 text-base font-semibold text-brand-dark transition-all hover:bg-brand-green-light active:scale-[0.98]">
              Agendar clase muestra
              <span className="group-hover:translate-x-1 transition-transform"><ArrowRight size={18} weight="bold" /></span>
            </a>
            <a href="#" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-8 py-4 text-sm font-medium text-white/70 transition-all hover:border-white/20 hover:text-white">
              Llamanos al 55 1234 5678
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  return (
    <footer className="border-t border-white/5 py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-green text-xs font-bold text-brand-dark font-display">NE</div>
            <span className="text-sm font-medium text-white/60">Neutral English</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-brand-muted">
            <a href="#" className="transition-colors hover:text-white">Terminos</a>
            <a href="#" className="transition-colors hover:text-white">Privacidad</a>
            <a href="#" className="transition-colors hover:text-white">FAQ</a>
            <a href="#" className="transition-colors hover:text-white">Contacto</a>
          </div>
          <p className="text-xs text-brand-muted">
            Neutral English 2026. Hecho en Mexico.
          </p>
        </div>
      </div>
    </footer>
  );
}