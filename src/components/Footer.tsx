"use client";

import { Scale } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        background: "var(--black-900)",
        borderTop: "1px solid var(--border-subtle)",
        padding: "3rem 1.5rem 2rem",
      }}
    >
      <div className="container-law">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "2.5rem",
            marginBottom: "2.5rem",
          }}
        >
          {/* Logo & desc */}
          <div style={{ gridColumn: "span 1" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
              <div style={{
                width: 36,
                height: 36,
                background: "var(--gradient-gold)",
                borderRadius: "var(--radius-sm)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}>
                <Scale size={18} color="#0a0a0a" />
              </div>
              <div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "1rem", fontWeight: 800, color: "var(--neutral-100)" }}>
                  Dr. Rafael Mendonça
                </div>
                <div style={{ fontSize: "0.625rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--gold-600)" }}>
                  Advogado Criminalista
                </div>
              </div>
            </div>
            <p style={{ color: "var(--neutral-500)", fontSize: "0.875rem", lineHeight: 1.7, maxWidth: "280px" }}>
              Defesa criminal de excelência em São Paulo. OAB/SP 123.456.
              Comprometidos com sua liberdade.
            </p>
          </div>

          {/* Links */}
          <div>
            <div style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--gold-600)", marginBottom: "1rem" }}>
              Navegação
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
              {["#sobre", "#areas", "#casos", "#depoimentos", "#contato"].map((href) => {
                const labels: Record<string, string> = {
                  "#sobre": "Sobre o Dr. Rafael",
                  "#areas": "Áreas de Atuação",
                  "#casos": "Casos de Sucesso",
                  "#depoimentos": "Depoimentos",
                  "#contato": "Contato",
                };
                return (
                  <a
                    key={href}
                    href={href}
                    style={{
                      color: "var(--neutral-500)",
                      textDecoration: "none",
                      fontSize: "0.875rem",
                      transition: "var(--transition-fast)",
                    }}
                    onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "var(--gold-400)")}
                    onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "var(--neutral-500)")}
                  >
                    {labels[href]}
                  </a>
                );
              })}
            </div>
          </div>

          {/* Especialidades */}
          <div>
            <div style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--gold-600)", marginBottom: "1rem" }}>
              Especialidades
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
              {["Tribunal do Júri", "Habeas Corpus", "Recursos Criminais", "Crimes Financeiros", "Tráfico e Entorpecentes", "Crimes Corporativos"].map((s) => (
                <span key={s} style={{ color: "var(--neutral-500)", fontSize: "0.875rem" }}>{s}</span>
              ))}
            </div>
          </div>

          {/* Contato rápido */}
          <div>
            <div style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--gold-600)", marginBottom: "1rem" }}>
              Contato Rápido
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
              <a href="tel:+5511999999999" style={{ color: "var(--neutral-400)", textDecoration: "none", fontSize: "0.9rem" }}>
                (11) 99999-9999
              </a>
              <a href="mailto:contato@drrafaelmendonca.adv.br" style={{ color: "var(--neutral-400)", textDecoration: "none", fontSize: "0.875rem", wordBreak: "break-all" }}>
                contato@drrafaelmendonca.adv.br
              </a>
              <div style={{ color: "var(--neutral-500)", fontSize: "0.875rem", lineHeight: 1.5 }}>
                Av. Paulista, 1000 — Sala 1204<br />
                Bela Vista, São Paulo — SP
              </div>
              <a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold"
                style={{ padding: "0.625rem 1.25rem", fontSize: "0.8125rem", justifyContent: "center", display: "inline-flex" }}
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="divider-gold" style={{ marginBottom: "1.5rem" }} />

        {/* Bottom bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <p style={{ color: "var(--neutral-600)", fontSize: "0.8125rem" }}>
            © {year} Dr. Rafael Mendonça — Advogado Criminalista. OAB/SP 123.456. Todos os direitos reservados.
          </p>
          <p style={{ color: "var(--neutral-600)", fontSize: "0.75rem" }}>
            Este site tem fins informativos e não constitui consulta jurídica.
          </p>
        </div>
      </div>
    </footer>
  );
}
