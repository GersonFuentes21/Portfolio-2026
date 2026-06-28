import { useState, useRef } from "react";
import { motion, useInView } from "motion/react";

import imgLogoBlanco from "@/imports/Portfolio/b8123a887dfff18d14bdcf7e4ae640d67f58f527.png";
import imgImage1 from "@/imports/Portfolio/a6f9259b3b93c89787580ad9ef881617888bdf37.png";
import imgRectangle from "@/imports/Portfolio/e3880e83c8c85073b12298373dbb41ae7d74098e.png";
import imgRectangle1 from "@/imports/Portfolio/c34ed3152b80764ca74b9e6b2c12d627cd723c24.png";
import imgRectangle2 from "@/imports/Portfolio/efe0c0a7bf111c185825994077b785e23bd45b3d.png";
import imgRectangle9 from "@/imports/Portfolio/54c0d2b47e597e6ba67613384cc129fdaf6de1e4.png";
import imgScreenshot1 from "@/imports/Portfolio/a375a2d099ba189c8f68d2d43782dea401a07c3b.png";
import imgScreenshot2 from "@/imports/Portfolio/fc621e5a48ea30cdd620f7545d3488f8fd6e9f65.png";
import imgScreenshot3 from "@/imports/Portfolio/0c2ae66cf495c76b64b9daffa23c45fb1618ad5e.png";
import imgWhatsApp1 from "@/imports/Portfolio/4afc45e0797ef68f9576856ea541f5d02087046f.png";
import imgWhatsApp2 from "@/imports/Portfolio/a1047db447190c24e7496c7c077b121a5547032d.png";
import imgWhatsApp3 from "@/imports/Portfolio/4a636539a0156874f123423dc37fa6b1459bca81.png";
import imgWhatsApp4 from "@/imports/Portfolio/90a4a80e54d8b6ffc3a59e09b73a8d8b43e91221.png";
import imgWhatsApp5 from "@/imports/Portfolio/87f5a3d62b26e40623bc81f81852cb585f4c02b4.png";
import imgWhatsApp6 from "@/imports/Portfolio/405ba00ccc6218dd16d3dea362e4e0db17711ec2.png";
import imgWhatsApp7 from "@/imports/Portfolio/339c70ce6b87127a574d60b93812d77451ff4f70.png";
import imgWhatsApp8 from "@/imports/Portfolio/d0451ed645b630213984ca148542400f9c2f41d8.png";
import imgWhatsApp9 from "@/imports/Portfolio/dc857a0a9eda2c4f1d6c6a5749306d1fec2f2467.png";
import imgImage2 from "@/imports/Portfolio/dd94926c03e3e9143bbbe17ccec1f738199d5f43.png";
import imgImage3 from "@/imports/Portfolio/f82158174c0abfaa5816208973bbc41e0c58918e.png";
import imgImage4 from "@/imports/Portfolio/218efa93440af123da27c710efbb9db602a7000c.png";
import imgImage6 from "@/imports/Portfolio/4986d3b6c2804c7643ae1b9c230a9db67c8ed5e7.png";
import imgPhotoshop from "@/imports/Portfolio/e9247645cd5dbac56e77e65c8fac660c9fa71479.png";
import imgCapcut from "@/imports/Portfolio/a8a9b9c9ce5d2d112fc206303a0fabaf63d6f247.png";
import imgPremiere from "@/imports/Portfolio/1f05e4251d14ebf86231fc678e98b8e5dace6f25.png";

// ─── WireframeGlobe ────────────────────────────────────────────────────────
function WireframeGlobe() {
  return (
    <div className="relative flex items-center justify-center" style={{ width: 320, height: 320 }}>
      {/* Outer glow */}
      <div
        className="absolute inset-0 rounded-full opacity-20"
        style={{ background: "radial-gradient(circle, #8A2BE2 0%, transparent 70%)" }}
      />
      {/* Rotating wireframe SVG */}
      <motion.div
        className="absolute inset-0"
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      >
        <svg viewBox="0 0 320 320" className="w-full h-full" fill="none">
          {/* Equator */}
          <ellipse cx="160" cy="160" rx="150" ry="150" stroke="#00FFCC" strokeWidth="0.8" strokeOpacity="0.6" fill="none" />
          {/* Longitude lines */}
          {[0, 30, 60, 90, 120, 150].map((deg, i) => {
            const rad = (deg * Math.PI) / 180;
            const rx = Math.abs(Math.cos(rad)) * 150;
            return (
              <ellipse
                key={i}
                cx="160"
                cy="160"
                rx={rx < 5 ? 5 : rx}
                ry="150"
                stroke="#8A2BE2"
                strokeWidth="0.7"
                strokeOpacity="0.5"
                fill="none"
              />
            );
          })}
          {/* Latitude lines */}
          {[-100, -60, -20, 20, 60, 100].map((dy, i) => {
            const ry2 = Math.sqrt(Math.max(0, 150 * 150 - dy * dy));
            return (
              <ellipse
                key={i}
                cx="160"
                cy={160 + dy}
                rx={ry2}
                ry={ry2 * 0.3}
                stroke="#00FFCC"
                strokeWidth="0.7"
                strokeOpacity="0.35"
                fill="none"
              />
            );
          })}
          {/* Main circle */}
          <circle cx="160" cy="160" r="150" stroke="#00FFCC" strokeWidth="1.2" strokeOpacity="0.8" fill="none" />
        </svg>
      </motion.div>
      {/* Static logo in center */}
      <motion.div
        className="relative z-10 flex items-center justify-center"
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <div
          className="rounded-full flex items-center justify-center"
          style={{
            width: 100,
            height: 100,
            background: "radial-gradient(circle, rgba(138,43,226,0.3) 0%, transparent 70%)",
            filter: "drop-shadow(0 0 12px #00FFCC)",
          }}
        >
          <img src={imgLogoBlanco} alt="Gerson Fuentes logo" className="w-16 h-16 object-contain" />
        </div>
      </motion.div>
    </div>
  );
}

// ─── ExperienceCard ───────────────────────────────────────────────────────
interface ExpCardProps {
  title: string;
  company: string;
  description: string;
  icon: string;
  gradient: string;
}
function ExperienceCard({ title, company, description, icon, gradient }: ExpCardProps) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      className="relative rounded-2xl overflow-hidden cursor-default"
      style={{ background: gradient }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      {/* Cosmic hover glow */}
      <motion.div
        className="absolute inset-0 pointer-events-none rounded-2xl"
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        style={{
          background:
            "radial-gradient(circle at 30% 50%, rgba(138,43,226,0.18) 0%, rgba(0,255,204,0.07) 60%, transparent 100%)",
        }}
      />
      {/* Cybernetic top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#8A2BE2] to-transparent opacity-70" />

      <div className="relative p-6 flex gap-5 items-start">
        <div className="flex-shrink-0">
          <div className="relative">
            <img src={icon} alt="" className="w-16 h-16 object-cover rounded-lg" />
            {/* Orbit dots */}
            <div className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#693b93]" />
            <div className="absolute -bottom-1 -left-1 w-1.5 h-1.5 rounded-full bg-white/40" />
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[#9857d3] font-['Urbanist',sans-serif] text-xs font-semibold tracking-widest uppercase mb-1">
            {company}
          </p>
          <h3 className="text-white font-['Space_Grotesk',sans-serif] text-xl font-bold leading-tight mb-2">
            {title}
          </h3>
          <p className="text-white/70 font-['Urbanist',sans-serif] text-sm leading-relaxed">
            {description}
          </p>
          <button className="mt-4 px-4 py-1.5 rounded border border-[#693B93] bg-[#2C1250]/60 text-white font-['Urbanist',sans-serif] text-xs tracking-widest uppercase hover:bg-[#693B93]/30 transition-colors duration-200">
            Ver más
          </button>
        </div>
      </div>
    </motion.div>
  );
}

// ─── ProjectCard ──────────────────────────────────────────────────────────
interface ProjectCardProps {
  label: string;
  title: string;
  description: string;
  image: string;
  flipped?: boolean;
}
function ProjectCard({ label, title, description, image, flipped }: ProjectCardProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      className={`flex flex-col ${flipped ? "md:flex-row-reverse" : "md:flex-row"} gap-8 items-center`}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      {/* Image */}
      <motion.div
        className="relative flex-1 overflow-hidden rounded-2xl group"
        style={{ aspectRatio: "16/9" }}
        whileHover={{ scale: 1.03 }}
        transition={{ duration: 0.35 }}
      >
        <motion.img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-all duration-500"
          whileHover={{ filter: "saturate(1.4) brightness(1.1)" }}
          initial={{ filter: "saturate(0.6)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/60 to-transparent" />
        {/* Glassmorphic overlay on hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#8A2BE2]/10 backdrop-blur-[1px]" />
      </motion.div>

      {/* Text */}
      <div className="flex-1">
        <p className="text-[#9857d3] font-['Urbanist',sans-serif] text-sm font-semibold tracking-widest uppercase mb-2">
          {label}
        </p>
        <h2 className="text-[#CCD6F6] font-['Space_Grotesk',sans-serif] text-3xl md:text-4xl font-bold mb-4 leading-tight">
          {title}
        </h2>
        <p className="text-[#CCD6F6]/80 font-['Urbanist',sans-serif] text-base leading-relaxed">
          {description}
        </p>
      </div>
    </motion.div>
  );
}

// ─── SocialMediaGrid ──────────────────────────────────────────────────────
interface SocialGridProps {
  label: string;
  color: string;
  images: string[];
}
function SocialMediaGrid({ label, color, images }: SocialGridProps) {
  return (
    <div>
      <p
        className="font-['Urbanist',sans-serif] text-sm font-bold tracking-widest uppercase mb-4"
        style={{ color }}
      >
        {label}
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {images.map((src, i) => (
          <motion.div
            key={i}
            className="overflow-hidden rounded-xl aspect-square group cursor-default"
            whileHover={{ scale: 1.04, zIndex: 10 }}
            transition={{ duration: 0.2 }}
          >
            <motion.img
              src={src}
              alt=""
              className="w-full h-full object-cover"
              initial={{ filter: "saturate(0.5) brightness(0.85)" }}
              whileHover={{ filter: "saturate(1.3) brightness(1.05)" }}
              transition={{ duration: 0.35 }}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ─── Section fade-in wrapper ──────────────────────────────────────────────
function FadeSection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div
      className="min-h-screen text-white font-['Urbanist',sans-serif] overflow-x-hidden"
      style={{ background: "#0A0A0A" }}
    >
      {/* ── NAVIGATION ────────────────────────────────────────────────── */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 md:px-16"
        style={{
          height: 80,
          background: "rgba(10,10,10,0.85)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(138,43,226,0.2)",
        }}
      >
        {/* Logo */}
        <a href="#inicio" className="flex items-center gap-3 group">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, #8A2BE2 0%, #2C1250 100%)",
              filter: "drop-shadow(0 0 8px rgba(138,43,226,0.6))",
            }}
          >
            <img src={imgLogoBlanco} alt="GF" className="w-7 h-7 object-contain" />
          </div>
          <span
            className="font-['Space_Grotesk',sans-serif] text-base font-semibold text-white/90 group-hover:text-white transition-colors"
          >
            Gerson Fuentes
          </span>
        </a>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-10">
          {[
            { label: "Inicio", href: "#inicio" },
            { label: "Proyectos", href: "#proyectos" },
            { label: "Proceso", href: "#proceso" },
            { label: "Contacto", href: "#contacto" },
          ].map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="relative text-white/80 hover:text-white font-['Urbanist',sans-serif] text-base font-medium tracking-wide transition-colors group"
            >
              {label}
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-px bg-[#00FFCC] w-0 group-hover:w-full transition-all duration-300 ease-out" />
            </a>
          ))}
        </div>

        {/* CTA button */}
        <motion.a
          href="#contacto"
          className="hidden md:block px-5 py-2 rounded-lg font-['Urbanist',sans-serif] text-sm font-semibold tracking-wide text-[#0A0A0A]"
          style={{ background: "linear-gradient(135deg, #00FFCC 0%, #00CCA3 100%)" }}
          whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(0,255,204,0.4)" }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
        >
          Trabajemos juntos
        </motion.a>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menú"
        >
          <div className="w-5 h-0.5 bg-white mb-1 transition-all" />
          <div className="w-5 h-0.5 bg-white mb-1 transition-all" />
          <div className="w-5 h-0.5 bg-white transition-all" />
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <motion.div
          className="fixed top-20 left-0 right-0 z-40 flex flex-col gap-4 px-8 py-6"
          style={{ background: "rgba(10,10,10,0.97)", borderBottom: "1px solid #1F1F1F" }}
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {["Inicio", "Proyectos", "Proceso", "Contacto"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-white/80 hover:text-[#00FFCC] font-['Urbanist',sans-serif] text-lg transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}
        </motion.div>
      )}

      {/* ── HERO ──────────────────────────────────────────────────────── */}
      <section
        id="inicio"
        className="relative min-h-screen flex items-center pt-20"
        style={{ overflow: "hidden" }}
      >
        {/* Background gradients */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 60% at 70% 40%, rgba(138,43,226,0.18) 0%, transparent 70%), radial-gradient(ellipse 40% 40% at 20% 80%, rgba(0,255,204,0.05) 0%, transparent 60%)",
          }}
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16 py-24 grid md:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <motion.p
              className="text-[#9857d3] font-['Urbanist',sans-serif] text-sm font-semibold tracking-[0.3em] uppercase mb-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              ¡Hola! Soy{" "}
              <span className="text-[#7127ba]">Gerson Fuentes</span>
            </motion.p>

            <motion.h1
              className="font-['Space_Grotesk',sans-serif] text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-2"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              Juzga un libro
              <br />
              por su{" "}
              <span className="text-[#7127ba]">portada</span>
              <span className="text-white">...</span>
            </motion.h1>

            <motion.p
              className="text-white/50 font-['Urbanist',sans-serif] text-sm mb-6 italic"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.35 }}
            >
              Porque si una portada no impresiona, ¿Qué más lo hará?...
            </motion.p>

            <motion.h2
              className="font-['Space_Grotesk',sans-serif] text-2xl md:text-3xl font-semibold text-white mb-6 leading-snug"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              Soy un diseñador &amp;{" "}
              <span className="text-[#00FFCC]">Growth Marketer</span>
            </motion.h2>

            <motion.p
              className="text-white/70 font-['Urbanist',sans-serif] text-base leading-relaxed mb-4 max-w-lg"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
            >
              Como diseñador multimedia con más de 2 años de experiencia, me dedico a crear
              productos digitales que generan un equilibrio perfecto entre las necesidades del
              usuario y los objetivos del negocio.
            </motion.p>

            <motion.p
              className="text-white/70 font-['Urbanist',sans-serif] text-base leading-relaxed mb-8 max-w-lg"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55 }}
            >
              Me especializo en la creación de piezas visuales estratégicas para campañas de{" "}
              <span className="text-[#693b93] font-semibold">META ADS</span> y en el análisis
              de datos con <span className="text-[#00FFCC] font-medium">GA4</span> y{" "}
              <span className="text-[#00FFCC] font-medium">GTM</span>, transformando métricas
              clave en dashboards interactivos en{" "}
              <span className="text-[#00FFCC] font-medium">Looker Studio</span>.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.65 }}
            >
              <motion.a
                href="#proyectos"
                className="px-6 py-3 rounded-xl font-['Urbanist',sans-serif] font-semibold text-[#0A0A0A] text-sm tracking-wide"
                style={{ background: "linear-gradient(135deg, #00FFCC 0%, #00b894 100%)" }}
                whileHover={{ scale: 1.02, boxShadow: "0 0 24px rgba(0,255,204,0.45)" }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                Ver mis proyectos
              </motion.a>
              <motion.a
                href="#contacto"
                className="px-6 py-3 rounded-xl font-['Urbanist',sans-serif] font-semibold text-white text-sm tracking-wide border border-[#8A2BE2]/60"
                style={{ background: "rgba(138,43,226,0.1)" }}
                whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(138,43,226,0.3)", borderColor: "#8A2BE2" }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                Empezar proyecto
              </motion.a>
            </motion.div>
          </div>

          {/* Right — floating mockup */}
          <motion.div
            className="relative hidden md:flex items-center justify-center"
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            {/* Glow behind image */}
            <div
              className="absolute inset-0 rounded-3xl"
              style={{
                background:
                  "radial-gradient(ellipse 80% 80% at 50% 50%, rgba(138,43,226,0.25) 0%, transparent 70%)",
                filter: "blur(30px)",
              }}
            />
            <div className="relative rounded-2xl overflow-hidden shadow-2xl" style={{ maxWidth: 420, border: "1px solid rgba(138,43,226,0.3)" }}>
              <img src={imgImage1} alt="Gerson Fuentes" className="w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/50 to-transparent" />
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="w-px h-12 bg-gradient-to-b from-transparent to-[#00FFCC]/60" />
          <div className="w-1.5 h-1.5 rounded-full bg-[#00FFCC]/60" />
        </motion.div>
      </section>

      {/* ── EXPERIENCIA ───────────────────────────────────────────────── */}
      <section id="proceso" className="py-24 relative" style={{ background: "#0A0A0A" }}>
        {/* Nebula bg */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 50% 70% at 50% 50%, rgba(138,43,226,0.08) 0%, transparent 70%)",
          }}
        />

        <div className="max-w-7xl mx-auto px-6 md:px-16 relative z-10">
          <FadeSection>
            <p className="text-[#9857d3] font-['Urbanist',sans-serif] text-sm font-semibold tracking-widest uppercase mb-2">
              Trayectoria
            </p>
            <h2 className="font-['Space_Grotesk',sans-serif] text-4xl md:text-5xl font-bold mb-16 text-white">
              Experiencia
            </h2>
          </FadeSection>

          {/* Timeline spine */}
          <div className="relative">
            {/* Vertical cybernetic line */}
            <div
              className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px"
              style={{
                background: "linear-gradient(to bottom, transparent 0%, #693B93 30%, #8A2BE2 60%, transparent 100%)",
              }}
            />

            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  title: "Community Manager",
                  company: "Grupo Ravez",
                  description:
                    "Responsable del diseño gráfico de piezas promocionales como flyers, carteles, publicaciones para redes y materiales visuales para campañas.",
                  icon: imgRectangle,
                  gradient:
                    "linear-gradient(137.87deg, rgb(19,4,40) 20%, rgb(37,16,67) 68%, rgb(56,18,109) 107%, rgb(38,16,69) 157%, rgb(25,6,52) 183%)",
                },
                {
                  title: "Growth Designer",
                  company: "Grupo Ravez",
                  description:
                    "Lidero la creación de contenido audiovisual y piezas de diseño de alto impacto para Meta Ads y redes sociales. Diseño landing pages enfocadas en conversión y configuro la medición avanzada con GA4 y GTM.",
                  icon: imgRectangle2,
                  gradient:
                    "linear-gradient(168.905deg, rgb(19,4,40) 37%, rgb(37,16,67) 70%, rgb(56,18,109) 98%, rgb(38,16,69) 132%, rgb(25,6,52) 151%)",
                },
                {
                  title: "Productor Multimedia",
                  company: "Clínica médica",
                  description:
                    "Encargado de la creación y gestión de contenido visual y estratégico para impulsar la presencia digital de la clínica.",
                  icon: imgRectangle1,
                  gradient:
                    "linear-gradient(106.075deg, rgb(19,4,40) 1%, rgb(37,16,67) 16%, rgb(56,18,109) 29%, rgb(38,16,69) 46%, rgb(25,6,52) 54%)",
                },
                {
                  title: "Pasante de diseño gráfico",
                  company: "Empresa",
                  description:
                    "Apoyé al equipo de marketing en la creación de piezas gráficas digitales e impresas, adaptando diseños a la identidad visual de la marca.",
                  icon: imgRectangle9,
                  gradient:
                    "linear-gradient(106.075deg, rgb(19,4,40) 1%, rgb(37,16,67) 16%, rgb(56,18,109) 29%, rgb(38,16,69) 46%, rgb(25,6,52) 54%)",
                },
              ].map((card, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                >
                  <ExperienceCard {...card} />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SKILLS / GLOBE ────────────────────────────────────────────── */}
      <section
        className="py-24 relative overflow-hidden"
        style={{ background: "linear-gradient(180deg, #0A0A0A 0%, #0D0A1A 50%, #0A0A0A 100%)" }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 70% at 50% 50%, rgba(138,43,226,0.12) 0%, transparent 70%)",
          }}
        />
        <div className="max-w-7xl mx-auto px-6 md:px-16 relative z-10 grid md:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <FadeSection>
            <p className="text-[#9857d3] font-['Urbanist',sans-serif] text-sm font-semibold tracking-widest uppercase mb-3">
              Búsqueda activa
            </p>
            <p className="font-['Space_Grotesk',sans-serif] text-2xl md:text-3xl font-semibold text-white leading-relaxed mb-8">
              Actualmente busco unirme a un equipo de{" "}
              <span className="text-[#693b93]">Growth Marketing</span> que valore conectar{" "}
              <em className="not-italic text-white">contenido multimedia de alto impacto</em>{" "}
              con decisiones basadas en datos.
            </p>

            {/* Tool icons */}
            <div className="flex items-center gap-4 flex-wrap">
              <p className="text-white/40 font-['Urbanist',sans-serif] text-sm mr-2">Herramientas:</p>
              {[
                { src: imgPhotoshop, label: "Photoshop" },
                { src: imgCapcut, label: "CapCut" },
                { src: imgPremiere, label: "Premiere" },
              ].map(({ src, label }) => (
                <motion.div
                  key={label}
                  className="w-11 h-11 rounded-full flex items-center justify-center"
                  style={{ background: "#251C31" }}
                  whileHover={{ scale: 1.15, boxShadow: "0 0 14px rgba(138,43,226,0.5)" }}
                  title={label}
                >
                  <img src={src} alt={label} className="w-6 h-6 object-contain" />
                </motion.div>
              ))}
            </div>
          </FadeSection>

          {/* Right — wireframe globe */}
          <FadeSection delay={0.2}>
            <div className="flex items-center justify-center">
              <WireframeGlobe />
            </div>
          </FadeSection>
        </div>
      </section>

      {/* ── PORTFOLIO ─────────────────────────────────────────────────── */}
      <section id="proyectos" className="py-24" style={{ background: "#0A0A0A" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <FadeSection>
            <p className="text-[#9857d3] font-['Urbanist',sans-serif] text-sm font-semibold tracking-widest uppercase mb-2">
              Proyectos destacados
            </p>
            <h2 className="font-['Space_Grotesk',sans-serif] text-4xl md:text-5xl font-bold text-white mb-20">
              Portafolio
            </h2>
          </FadeSection>

          <div className="flex flex-col gap-24">
            <ProjectCard
              label="Proyectos destacados"
              title="Landing Page — PRO INDUSTRIAL"
              description="Diseñé y desarrollé desde cero una landing page corporativa optimizada para PRO Industrial Safety, una marca especializada en equipo de protección industrial certificado. El objetivo principal del sitio era digitalizar el catálogo de productos y centralizar las intenciones de compra hacia canales directos de venta B2B."
              image={imgScreenshot1}
            />
            <ProjectCard
              label="Proyectos destacados"
              title="Landing Page — Grupo Ravez"
              description="Diseñé y desarrollé la landing page corporativa para Grupo Ravez, actuando como la marca matriz de un ecosistema diversificado de marcas como PRO Industrial, Mr. Ferguson, NUA Academia y Don Juan Pomade. El objetivo principal fue unificar la identidad del grupo empresarial, proyectando solidez y confianza de cara a socios comerciales e inversionistas."
              image={imgScreenshot2}
              flipped
            />
          </div>
        </div>
      </section>

      {/* ── SOCIAL MEDIA ──────────────────────────────────────────────── */}
      <section
        className="py-24 relative"
        style={{
          background:
            "linear-gradient(180deg, #0A0A0A 0%, #0D0713 60%, #0A0A0A 100%)",
        }}
      >
        <div className="absolute inset-0 pointer-events-none" style={{
          background: "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(138,43,226,0.06) 0%, transparent 70%)"
        }} />
        <div className="max-w-7xl mx-auto px-6 md:px-16 relative z-10">
          <FadeSection>
            <h2 className="font-['Space_Grotesk',sans-serif] text-4xl md:text-5xl font-bold text-white mb-16">
              Social Media
            </h2>
          </FadeSection>

          <div className="flex flex-col gap-12">
            <FadeSection>
              <SocialMediaGrid
                label="PRO INDUSTRIAL"
                color="#FFC100"
                images={[imgWhatsApp1, imgWhatsApp2, imgWhatsApp3, imgWhatsApp4]}
              />
            </FadeSection>
            <FadeSection delay={0.1}>
              <SocialMediaGrid
                label="RUFFIANS BARBERSHOP"
                color="#FFC100"
                images={[imgWhatsApp9, imgWhatsApp5, imgWhatsApp6, imgImage2]}
              />
            </FadeSection>
            <FadeSection delay={0.2}>
              <SocialMediaGrid
                label="NUA — ACADEMIA DE MASAJES"
                color="#FFC100"
                images={[imgWhatsApp7, imgWhatsApp8, imgImage3, imgImage4]}
              />
            </FadeSection>
          </div>
        </div>
      </section>

      {/* ── DATA ANALYST ──────────────────────────────────────────────── */}
      <section className="py-24" style={{ background: "#0A0A0A" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <FadeSection>
            <h2 className="font-['Space_Grotesk',sans-serif] text-4xl md:text-5xl font-bold text-white mb-4">
              Data Analyst
            </h2>
            <p className="text-white/60 font-['Urbanist',sans-serif] text-base max-w-2xl mb-12">
              Transformo datos en decisiones. Configuro medición avanzada con{" "}
              <span className="text-[#00FFCC]">GA4</span> y{" "}
              <span className="text-[#00FFCC]">GTM</span>, y diseño dashboards interactivos en{" "}
              <span className="text-[#9857d3]">Looker Studio</span> para optimizar cada estrategia.
            </p>
          </FadeSection>

          <FadeSection delay={0.15}>
            <div className="relative rounded-2xl overflow-hidden group" style={{ border: "1px solid rgba(138,43,226,0.25)" }}>
              <img src={imgImage6} alt="Dashboard de analítica" className="w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/60 via-transparent to-transparent" />
              {/* Labels overlay */}
              <div className="absolute top-6 left-6 flex gap-3 flex-wrap">
                {["DATA STUDIO", "Google Tag Manager", "GA4", "Looker Studio"].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full font-['Urbanist',sans-serif] text-xs font-bold tracking-widest"
                    style={{
                      background: "rgba(10,10,10,0.7)",
                      border: "1px solid rgba(152,87,211,0.5)",
                      color: "#9857d3",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </FadeSection>
        </div>
      </section>

      {/* ── CTA / GLOBE ───────────────────────────────────────────────── */}
      <section
        id="contacto"
        className="py-32 relative overflow-hidden"
        style={{
          background: "linear-gradient(180deg, #0A0A0A 0%, #0D0A1A 50%, #070707 100%)",
        }}
      >
        {/* Cosmic background */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 80% at 50% 60%, rgba(138,43,226,0.15) 0%, transparent 70%)",
          }}
        />

        {/* Stars decoration */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: Math.random() * 2 + 1,
              height: Math.random() * 2 + 1,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.6 + 0.2,
            }}
            animate={{ opacity: [0.2, 0.8, 0.2] }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}

        <div className="max-w-4xl mx-auto px-6 md:px-16 relative z-10 flex flex-col items-center text-center">
          {/* Globe */}
          <FadeSection>
            <WireframeGlobe />
          </FadeSection>

          <FadeSection delay={0.2}>
            <h2 className="font-['Space_Grotesk',sans-serif] text-3xl md:text-5xl font-bold text-white mt-12 mb-4 leading-tight">
              ¿Llevamos tu marca al{" "}
              <span className="text-[#00FFCC]">siguiente nivel</span>?
            </h2>
          </FadeSection>

          <FadeSection delay={0.3}>
            <p className="text-white/70 font-['Urbanist',sans-serif] text-base md:text-lg leading-relaxed mb-10 max-w-2xl">
              Conectemos tus ideas con diseño de alto impacto y analítica de datos.
              Cuéntame tu objetivo y hagámoslo realidad.
            </p>
          </FadeSection>

          <FadeSection delay={0.4}>
            <motion.a
              href="https://www.linkedin.com/in/gerson-fuentes-11a717318/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-['Urbanist',sans-serif] font-bold text-base tracking-wide text-[#0A0A0A]"
              style={{ background: "linear-gradient(135deg, #00FFCC 0%, #00b894 100%)" }}
              whileHover={{ scale: 1.03, boxShadow: "0 0 32px rgba(0,255,204,0.5)" }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              Trabajemos juntos
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </motion.a>
          </FadeSection>
        </div>
      </section>

      {/* ── FOOTER ────────────────────────────────────────────────────── */}
      <footer
        className="w-full py-8 text-center"
        style={{
          background: "#070707",
          borderTop: "1px solid #1F1F1F",
        }}
      >
        <p className="font-['Urbanist',sans-serif] text-sm text-white/40">
          © 2026{" "}
          <strong className="font-bold text-white/60">Gerson Fuentes</strong>
          . Todos los derechos reservados.
        </p>
      </footer>
    </div>
  );
}
