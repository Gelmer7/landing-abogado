"use client";

import { useState } from "react";
import { X, MessageCircle } from "lucide-react";

export default function WhatsAppFloat() {
  const [expanded, setExpanded] = useState(false);

  const waLink = "https://wa.me/5511999999999?text=Olá,%20Dr.%20Rafael!%20Gostaria%20de%20uma%20consulta%20jurídica.";

  return (
    <>
      {/* Tooltip / Popup */}
      {expanded && (
        <div
          style={{
            position: "fixed",
            bottom: "90px",
            right: "1.5rem",
            zIndex: 200,
            width: "280px",
            background: "var(--black-700)",
            border: "1px solid var(--border-default)",
            borderRadius: "var(--radius-lg)",
            padding: "1.25rem",
            boxShadow: "var(--shadow-gold-md)",
            animation: "scaleIn 0.2s ease both",
          }}
        >
          {/* Header */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.875rem" }}>
            <div style={{
              width: 44,
              height: 44,
              borderRadius: "50%",
              background: "var(--gradient-gold)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: "1rem",
              color: "var(--black-900)",
              flexShrink: 0,
            }}>
              RM
            </div>
            <div>
              <div style={{ fontWeight: 700, color: "var(--neutral-100)", fontSize: "0.9375rem" }}>
                Dr. Rafael Mendonça
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.375rem", fontSize: "0.75rem", color: "#25d366" }}>
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#25d366", display: "inline-block" }} />
                Online agora
              </div>
            </div>
          </div>

          <p style={{ color: "var(--neutral-300)", fontSize: "0.875rem", lineHeight: 1.6, marginBottom: "1rem" }}>
            Olá! Precisa de orientação jurídica urgente? Entre em contato agora pelo WhatsApp.
            <strong style={{ color: "var(--gold-400)" }}> Consulta inicial gratuita.</strong>
          </p>

          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.5rem",
              padding: "0.75rem 1rem",
              background: "#25d366",
              color: "#fff",
              fontWeight: 700,
              fontSize: "0.875rem",
              borderRadius: "var(--radius-md)",
              textDecoration: "none",
              transition: "var(--transition-fast)",
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "#1da851")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "#25d366")}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.49" />
            </svg>
            Iniciar Conversa
          </a>
        </div>
      )}

      {/* Botão principal */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="animate-pulse-green"
        style={{
          position: "fixed",
          bottom: "1.5rem",
          right: "1.5rem",
          zIndex: 200,
          width: 60,
          height: 60,
          borderRadius: "50%",
          background: "#25d366",
          border: "none",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 4px 24px rgba(37,211,102,0.4)",
          transition: "var(--transition-base)",
          transform: expanded ? "scale(0.9)" : "scale(1)",
        }}
        aria-label="WhatsApp"
      >
        {expanded ? (
          <X size={26} color="#fff" />
        ) : (
          <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.49" />
          </svg>
        )}
      </button>

      {/* Label flutuante (aparece quando fechado) */}
      {!expanded && (
        <div
          style={{
            position: "fixed",
            bottom: "1.875rem",
            right: "5.5rem",
            zIndex: 199,
            background: "var(--black-700)",
            border: "1px solid var(--border-default)",
            borderRadius: "100px",
            padding: "0.375rem 0.875rem",
            fontSize: "0.8125rem",
            fontWeight: 600,
            color: "var(--neutral-200)",
            boxShadow: "var(--shadow-dark)",
            whiteSpace: "nowrap",
            animation: "fadeIn 0.5s 1s ease both",
            pointerEvents: "none",
          }}
        >
          Consulta Gratuita
        </div>
      )}
    </>
  );
}
