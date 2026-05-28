"use client";

import Image from "next/image";
import Link from "next/link";
import { WHATSAPP_LINKS } from "@/lib/whatsapp";

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "#F5F4F1",
        borderTop: "1px solid #E8E6E1",
        padding: "4rem 0 2.5rem",
      }}
    >
      <div className="container-page" style={{ maxWidth: "1280px" }}>
        {/* Grid footer — 2 colunas no desktop com alinhamento vertical ao centro para harmonia visual */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "3rem",
            alignItems: "center", // Centralização vertical perfeita no desktop
          }}
          className="footer-grid"
        >
          {/* Coluna 1: Marca Centralizada com Logo Nobre */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
            }}
          >
            {/* Logo ampliada e perfeitamente centralizada */}
            <div style={{ marginBottom: "1.25rem" }}>
              <Image
                src="/images/logo.png"
                alt="Logo Dona Coxinha"
                width={170} // Aumentado para destaque nobre
                height={67}
                style={{ objectFit: "contain" }}
              />
            </div>

            {/* Descrição e créditos centralizados */}
            <p
              style={{
                fontFamily: "'Codec Pro', sans-serif",
                fontWeight: 400,
                fontSize: "0.9375rem",
                color: "#718096",
                lineHeight: 1.6,
                maxWidth: "38ch",
                marginBottom: "1.5rem",
                marginRight: "auto",
                marginLeft: "auto",
              }}
            >
              Mini coxinhas artesanais feitas com{" "}
              <span style={{ color: "#e60000" }}>♥</span> por{" "}
              <strong style={{ color: "#2D3748", fontWeight: 700 }}>
                Maria Clara, Emillayne & Laura Yasmin
              </strong>
              . Projeto de Empreendedorismo — 6º Ano.
            </p>

            {/* Botão de WhatsApp Centralizado e Premium */}
            <Link
              href={WHATSAPP_LINKS.generic}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                fontFamily: "'Codec Pro', sans-serif",
                fontWeight: 800,
                fontSize: "0.875rem",
                backgroundColor: "#0c953d",
                color: "#ffffff",
                textDecoration: "none",
                padding: "0.875rem 1.5rem",
                borderRadius: 8,
                cursor: "pointer",
                whiteSpace: "nowrap",
                boxShadow: "0 4px 12px rgba(12, 149, 61, 0.25)",
                transition: "background-color 0.18s ease, transform 0.15s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.18s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = "#0a7c33";
                (e.currentTarget as HTMLElement).style.transform = "translateY(-1px)";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 6px 16px rgba(10, 124, 51, 0.35)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = "#0c953d";
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 12px rgba(12, 149, 61, 0.25)";
              }}
              aria-label="Falar no WhatsApp"
            >
              <WaIcon />
              Falar no WhatsApp
            </Link>
          </div>

          {/* Coluna 2: Informações (Horário e Cardápio) descidas e harmonizadas */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "2rem",
            }}
            className="footer-info-col"
          >
            {/* Horário */}
            <div>
              <h3
                style={{
                  fontFamily: "'Codec Pro', sans-serif",
                  fontWeight: 800,
                  fontSize: "0.875rem",
                  color: "#0c953d",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  marginBottom: "1rem",
                }}
              >
                Horário
              </h3>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {[
                  { dia: "Segunda a Sexta", hora: "Intervalo escolar" },
                  { dia: "Pedidos", hora: "Pelo WhatsApp" },
                  { dia: "Retirada", hora: "Na escola" },
                ].map((item) => (
                  <li
                    key={item.dia}
                    style={{ marginBottom: "0.75rem" }}
                  >
                    <p
                      style={{
                        fontFamily: "'Codec Pro', sans-serif",
                        fontWeight: 700,
                        fontSize: "0.8125rem",
                        color: "#2D3748",
                        margin: 0,
                      }}
                    >
                      {item.dia}
                    </p>
                    <p
                      style={{
                        fontFamily: "'Codec Pro', sans-serif",
                        fontWeight: 400,
                        fontSize: "0.8125rem",
                        color: "#718096",
                        margin: "0.15rem 0 0 0",
                      }}
                    >
                      {item.hora}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Links rápidos do Cardápio */}
            <div>
              <h3
                style={{
                  fontFamily: "'Codec Pro', sans-serif",
                  fontWeight: 800,
                  fontSize: "0.875rem",
                  color: "#0c953d",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  marginBottom: "1rem",
                }}
              >
                Cardápio
              </h3>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {[
                  { href: "#sabores", label: "Nossos Sabores" },
                  { href: "#kits", label: "Nossos Combos" },
                  { href: "#como-pedir", label: "Como Pedir" },
                ].map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      style={{
                        fontFamily: "'Codec Pro', sans-serif",
                        fontWeight: 600,
                        fontSize: "0.875rem",
                        color: "#718096",
                        textDecoration: "none",
                        transition: "color 0.15s ease",
                      }}
                      onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#0c953d")}
                      onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#718096")}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Divisor */}
        <div
          style={{
            height: 1,
            backgroundColor: "#E8E6E1",
            margin: "2.5rem 0 1.5rem",
          }}
        />

        {/* Copyright */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "0.75rem",
          }}
        >
          <p
            style={{
              fontFamily: "'Codec Pro', sans-serif",
              fontWeight: 400,
              fontSize: "0.8125rem",
              color: "#A0AEC0",
              margin: 0,
            }}
          >
            © 2026 Dona Coxinha · Cardápio Digital
          </p>
          <p
            style={{
              fontFamily: "'Codec Pro', sans-serif",
              fontWeight: 400,
              fontSize: "0.8125rem",
              color: "#A0AEC0",
              margin: 0,
            }}
          >
            Feito com <span style={{ color: "#e60000" }}>♥</span> na escola
          </p>
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .footer-grid {
            grid-template-columns: 1.1fr 0.9fr !important;
            gap: 5rem !important;
          }
          .footer-info-col {
            padding-top: 1.5rem !important; /* Desce sutilmente no desktop para alinhar com o centro visual */
          }
        }
      `}</style>
    </footer>
  );
}

function WaIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
