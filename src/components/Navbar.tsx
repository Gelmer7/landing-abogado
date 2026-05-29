"use client";

import { useState, useEffect } from "react";
import { Menu, X, Scale } from "lucide-react";

const navLinks = [
  { href: "#sobre", label: "Sobre" },
  { href: "#areas", label: "Áreas de Atuação" },
  { href: "#casos", label: "Casos" },
  { href: "#depoimentos", label: "Depoimentos" },
  { href: "#contato", label: "Contato" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNav = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: "all 0.4s cubic-bezier(0.4,0,0.2,1)",
        background: scrolled
          ? "rgba(10,10,10,0.95)"
          : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled
          ? "1px solid rgba(249,197,64,0.12)"
          : "1px solid transparent",
        boxShadow: scrolled ? "0 4px 24px rgba(0,0,0,0.4)" : "none",
      }}
    >
      <div className="container-law" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "80px" }}>
        {/* Logo */}
        <a
          href="#"
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
          style={{ display: "flex", alignItems: "center", gap: "0.75rem", textDecoration: "none" }}
        >
          <div style={{
            width: 40,
            height: 40,
            background: "var(--gradient-gold)",
            borderRadius: "var(--radius-sm)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}>
            <Scale size={20} color="#0a0a0a" strokeWidth={2.5} />
          </div>
          <div>
            <div style={{
              fontFamily: "var(--font-display)",
              fontSize: "1.125rem",
              fontWeight: 800,
              color: "var(--neutral-100)",
              letterSpacing: "-0.02em",
              lineHeight: 1,
            }}>
              Dr. Rafael Mendonça
            </div>
            <div style={{
              fontSize: "0.6875rem",
              fontWeight: 600,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "var(--gold-500)",
              lineHeight: 1.2,
              marginTop: 2,
            }}>
              Advogado Criminalista
            </div>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav style={{ display: "flex", alignItems: "center", gap: "2rem" }} className="hidden-mobile">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNav(link.href)}
              className="nav-link"
              style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNav("#contato")}
            className="btn-gold"
            style={{ padding: "0.625rem 1.5rem", fontSize: "0.8125rem" }}
          >
            Consulta Gratuita
          </button>
        </nav>

        {/* Mobile burger */}
        <button
          onClick={() => setOpen(!open)}
          className="show-mobile"
          style={{ background: "none", border: "none", cursor: "pointer", color: "var(--gold-400)", padding: "0.5rem" }}
          aria-label="Menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div style={{
          background: "rgba(10,10,10,0.98)",
          backdropFilter: "blur(20px)",
          borderTop: "1px solid var(--border-subtle)",
          padding: "1.5rem",
          display: "flex",
          flexDirection: "column",
          gap: "0.25rem",
        }}>
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNav(link.href)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                textAlign: "left",
                padding: "0.875rem 1rem",
                color: "var(--neutral-200)",
                fontSize: "1rem",
                fontWeight: 500,
                borderRadius: "var(--radius-md)",
                transition: "var(--transition-fast)",
                fontFamily: "var(--font-body)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(249,197,64,0.08)";
                e.currentTarget.style.color = "var(--gold-400)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "none";
                e.currentTarget.style.color = "var(--neutral-200)";
              }}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNav("#contato")}
            className="btn-gold"
            style={{ marginTop: "0.75rem" }}
          >
            Consulta Gratuita
          </button>
        </div>
      )}

      <style>{`
        @media (min-width: 769px) {
          .hidden-mobile { display: flex !important; }
          .show-mobile { display: none !important; }
        }
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
      `}</style>
    </header>
  );
}
