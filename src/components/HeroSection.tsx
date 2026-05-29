"use client";

import { useEffect, useRef } from "react";
import { ChevronDown, Phone } from "lucide-react";
import Image from "next/image";

// Partículas douradas flutuantes
const PARTICLES = [
  { x: "10%", y: "20%", size: 3, duration: 4, delay: 0 },
  { x: "85%", y: "15%", size: 2, duration: 5, delay: 0.8 },
  { x: "20%", y: "75%", size: 4, duration: 3.5, delay: 1.2 },
  { x: "70%", y: "60%", size: 2, duration: 6, delay: 0.3 },
  { x: "50%", y: "85%", size: 3, duration: 4.5, delay: 2 },
  { x: "90%", y: "40%", size: 2, duration: 3, delay: 1.5 },
  { x: "35%", y: "30%", size: 3, duration: 5.5, delay: 0.5 },
  { x: "60%", y: "20%", size: 2, duration: 4, delay: 1.8 },
  { x: "15%", y: "55%", size: 4, duration: 3.8, delay: 0.9 },
  { x: "75%", y: "80%", size: 2, duration: 5, delay: 1.1 },
];

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleParallax = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = (clientX / innerWidth - 0.5) * 20;
      const y = (clientY / innerHeight - 0.5) * 10;

      const balance = heroRef.current.querySelector<HTMLElement>(".balance-container");
      if (balance) {
        balance.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
      }
    };

    window.addEventListener("mousemove", handleParallax);
    return () => window.removeEventListener("mousemove", handleParallax);
  }, []);

  const scrollDown = () => {
    const el = document.querySelector("#sobre");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={heroRef}
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        background: "var(--black-900)",
      }}
    >
      {/* Background Image */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <Image
          src="/images/hero-bg-law_1780058891.png"
          alt="Escritório de advocacia criminal"
          fill
          priority
          style={{ objectFit: "cover", objectPosition: "center" }}
        />
        {/* Gradient overlay */}
        <div style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.7) 50%, rgba(10,10,10,0.97) 100%)",
        }} />
        {/* Gold tint overlay */}
        <div style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at center top, rgba(201,149,42,0.08) 0%, transparent 60%)",
        }} />
      </div>

      {/* Partículas douradas */}
      <div style={{ position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none" }}>
        {PARTICLES.map((p, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: p.x,
              top: p.y,
              width: p.size,
              height: p.size,
              opacity: 0.6,
              "--duration": `${p.duration}s`,
              "--delay": `${p.delay}s`,
            } as React.CSSProperties}
          />
        ))}
      </div>

      {/* Balança Animada SVG */}
      <div
        className="balance-container"
        style={{
          position: "absolute",
          right: "8%",
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: 2,
          opacity: 0.18,
          transition: "transform 0.3s ease",
          pointerEvents: "none",
        }}
      >
        <BalanceSVG />
      </div>

      {/* Conteúdo principal */}
      <div
        className="container-law"
        style={{
          position: "relative",
          zIndex: 3,
          textAlign: "center",
          paddingTop: "8rem",
          paddingBottom: "4rem",
        }}
      >
        {/* Badge */}
        <div style={{ marginBottom: "1.5rem", animation: "fadeInUp 0.6s ease both" }}>
          <span className="badge-gold">
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--gold-400)", display: "inline-block" }} />
            OAB/SP 123.456 — Ativo desde 2003
          </span>
        </div>

        {/* Headline */}
        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2.5rem, 7vw, 5.5rem)",
            fontWeight: 800,
            lineHeight: 1.05,
            marginBottom: "1.5rem",
            animation: "fadeInUp 0.7s 0.1s ease both",
            color: "var(--neutral-100)",
          }}
        >
          Quando sua liberdade
          <br />
          está em{" "}
          <span className="shimmer-text">jogo</span>,
          <br />
          você precisa do melhor.
        </h1>

        {/* Subtítulo */}
        <p
          style={{
            fontSize: "clamp(1rem, 2.5vw, 1.25rem)",
            color: "var(--neutral-300)",
            maxWidth: "640px",
            margin: "0 auto 2.5rem",
            lineHeight: 1.7,
            animation: "fadeInUp 0.7s 0.2s ease both",
          }}
        >
          Defesa criminal de alto nível. Mais de <strong style={{ color: "var(--gold-400)" }}>500 casos</strong> resolvidos,{" "}
          <strong style={{ color: "var(--gold-400)" }}>20 anos</strong> de experiência em Tribunal do Júri,
          Habeas Corpus e recursos criminais complexos.
        </p>

        {/* CTAs */}
        <div
          style={{
            display: "flex",
            gap: "1rem",
            justifyContent: "center",
            flexWrap: "wrap",
            animation: "fadeInUp 0.7s 0.3s ease both",
          }}
        >
          <a
            href="https://wa.me/5511999999999?text=Olá,%20gostaria%20de%20uma%20consulta"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold"
            style={{ fontSize: "0.9375rem", padding: "1rem 2.5rem" }}
          >
            <Phone size={18} />
            Consulta Gratuita
          </a>
          <button
            onClick={() => {
              const el = document.querySelector("#casos");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="btn-outline"
            style={{ fontSize: "0.9375rem", padding: "1rem 2.5rem" }}
          >
            Ver Casos de Sucesso
          </button>
        </div>

        {/* Stats rápidos */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "clamp(1.5rem, 4vw, 4rem)",
            marginTop: "4rem",
            flexWrap: "wrap",
            animation: "fadeInUp 0.7s 0.4s ease both",
          }}
        >
          {[
            { value: "500+", label: "Casos Resolvidos" },
            { value: "20", label: "Anos de Experiência" },
            { value: "98%", label: "Taxa de Sucesso" },
          ].map((stat) => (
            <div key={stat.value} style={{ textAlign: "center" }}>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(2rem, 4vw, 3rem)",
                  fontWeight: 800,
                  background: "var(--gradient-gold)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  lineHeight: 1,
                }}
              >
                {stat.value}
              </div>
              <div style={{ fontSize: "0.8125rem", color: "var(--neutral-400)", marginTop: "0.25rem", letterSpacing: "0.05em" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollDown}
        style={{
          position: "absolute",
          bottom: "2rem",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 3,
          background: "none",
          border: "none",
          cursor: "pointer",
          color: "var(--gold-500)",
          animation: "float 2s ease-in-out infinite",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.25rem",
        }}
        aria-label="Rolar para baixo"
      >
        <span style={{ fontSize: "0.6875rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--neutral-400)" }}>
          Explorar
        </span>
        <ChevronDown size={20} />
      </button>
    </section>
  );
}

// Componente SVG da balança animada
function BalanceSVG() {
  return (
    <svg
      width="420"
      height="520"
      viewBox="0 0 420 520"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Base */}
      <rect x="185" y="480" width="50" height="12" rx="6" fill="#c9952a" opacity="0.8" />
      <rect x="200" y="350" width="20" height="135" rx="4" fill="#c9952a" opacity="0.6" />

      {/* Topo decorativo */}
      <circle cx="210" cy="130" r="10" fill="#f9c540" opacity="0.9" />
      <rect x="207" y="130" width="6" height="220" rx="3" fill="#c9952a" opacity="0.5" />

      {/* Braço da balança - oscila */}
      <g style={{ transformOrigin: "210px 350px", animation: "balanceSwing 4s ease-in-out infinite" }}>
        {/* Barra horizontal */}
        <rect x="80" y="346" width="260" height="8" rx="4" fill="#c9952a" opacity="0.8" />

        {/* Correntes esquerda */}
        <line x1="100" y1="354" x2="100" y2="400" stroke="#c9952a" strokeWidth="2" strokeDasharray="4 3" opacity="0.7" />
        <line x1="100" y1="400" x2="85" y2="415" stroke="#c9952a" strokeWidth="2" opacity="0.6" />
        <line x1="100" y1="400" x2="115" y2="415" stroke="#c9952a" strokeWidth="2" opacity="0.6" />

        {/* Prato esquerdo */}
        <g style={{ transformOrigin: "100px 415px", animation: "balancePan 4s ease-in-out infinite" }}>
          <ellipse cx="100" cy="430" rx="50" ry="10" fill="#c9952a" opacity="0.7" />
          <ellipse cx="100" cy="427" rx="50" ry="10" fill="#a07820" opacity="0.5" />
          {/* Ícone de lei no prato */}
          <text x="100" y="424" textAnchor="middle" fontSize="14" fill="#f9c540" opacity="0.8" fontFamily="serif">§</text>
        </g>

        {/* Correntes direita */}
        <line x1="320" y1="354" x2="320" y2="400" stroke="#c9952a" strokeWidth="2" strokeDasharray="4 3" opacity="0.7" />
        <line x1="320" y1="400" x2="305" y2="415" stroke="#c9952a" strokeWidth="2" opacity="0.6" />
        <line x1="320" y1="400" x2="335" y2="415" stroke="#c9952a" strokeWidth="2" opacity="0.6" />

        {/* Prato direito */}
        <g style={{ transformOrigin: "320px 415px", animation: "balancePanReverse 4s ease-in-out infinite" }}>
          <ellipse cx="320" cy="430" rx="50" ry="10" fill="#c9952a" opacity="0.7" />
          <ellipse cx="320" cy="427" rx="50" ry="10" fill="#a07820" opacity="0.5" />
          {/* Ícone de espada */}
          <text x="320" y="424" textAnchor="middle" fontSize="14" fill="#f9c540" opacity="0.8" fontFamily="serif">⚖</text>
        </g>
      </g>

      {/* Detalhes decorativos */}
      <circle cx="210" cy="350" r="12" fill="#1a1a1a" stroke="#c9952a" strokeWidth="2" opacity="0.8" />
      <circle cx="210" cy="350" r="5" fill="#f9c540" opacity="0.9" />
    </svg>
  );
}
