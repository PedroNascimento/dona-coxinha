"use client";

import Link from "next/link";
import { WHATSAPP_LINKS } from "@/lib/whatsapp";

export default function HeroSection() {
  return (
    <section
      id="hero"
      style={{
        position: "relative",
        minHeight: "90vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        backgroundColor: "#11141C", // Fallback luxuoso
      }}
    >
      {/* Background Banner Image - Esticada e cobrindo toda a seção de ponta a ponta */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: "url('/images/banner-1.png')",
          backgroundSize: "cover",
          backgroundPosition: "center 30%",
          zIndex: 1,
        }}
      />

      {/* Overlay gradiente premium escuro com maior opacidade na esquerda para conforto visual perfeito */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "linear-gradient(to right, rgba(10, 12, 18, 0.85) 0%, rgba(10, 12, 18, 0.6) 50%, rgba(0, 0, 0, 0.3) 100%)",
          zIndex: 2,
        }}
        className="hero-overlay"
      />

      {/* Faixa de anúncio topo — fixa e visível no topo da seção */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          backgroundColor: "#ffca2a",
          padding: "0.65rem 1rem",
          textAlign: "center",
          zIndex: 10,
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        }}
      >
        <p
          style={{
            fontFamily: "'Codec Pro', sans-serif",
            fontWeight: 800,
            fontSize: "0.875rem",
            color: "#1A202C",
            letterSpacing: "0.02em",
            margin: 0,
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
          }}
        >
          <span>🍗</span> Mini coxinhas artesanais — feitas com carinho, retirada no intervalo!
        </p>
      </div>

      {/* Container de conteúdo principal */}
      <div 
        className="container-page" 
        style={{ 
          position: "relative", 
          zIndex: 5, 
          width: "100%", 
          padding: "7.5rem 1.25rem 4rem 1.25rem",
          maxWidth: "1280px"
        }}
      >
        <div style={{ maxWidth: "660px" }}>
          {/* Glassmorphic Panel de Alta Fidelidade (Efeito Vidro Lapidado Deep Dark) */}
          <div
            style={{
              background: "linear-gradient(135deg, rgba(20, 24, 33, 0.88) 0%, rgba(28, 36, 48, 0.78) 100%)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              borderRadius: "24px",
              padding: "3rem 2.5rem",
              boxShadow: "0 30px 60px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.15)",
            }}
            className="hero-panel"
          >
            {/* Eyebrow / Badge superior */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                backgroundColor: "rgba(12, 149, 61, 0.15)",
                border: "1px solid rgba(12, 149, 61, 0.25)",
                padding: "0.45rem 1rem",
                borderRadius: "30px",
                marginBottom: "1.5rem",
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  backgroundColor: "#0c953d",
                  display: "inline-block",
                  boxShadow: "0 0 10px #0c953d",
                }}
                className="hero-pulse"
                aria-hidden="true"
              />
              <span
                style={{
                  fontFamily: "'Codec Pro', sans-serif",
                  fontWeight: 800,
                  fontSize: "0.75rem",
                  color: "#25D366",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                Cardápio Digital Ativo
              </span>
            </div>

            {/* H1 Tridimensional com maior contraste e sombra de texto */}
            <h1
              style={{
                fontFamily: "'Codec Pro', sans-serif",
                fontWeight: 900,
                fontSize: "clamp(2.25rem, 6vw, 3.25rem)",
                lineHeight: 1.1,
                letterSpacing: "-0.03em",
                color: "#FFFFFF",
                textShadow: "0 2px 10px rgba(0,0,0,0.3)",
                marginBottom: "1.25rem",
              }}
            >
              Coxinhas que<br />
              <span style={{ color: "#ffca2a", textShadow: "0 2px 12px rgba(255,202,42,0.2)" }}>conquistam</span> o seu{" "}
              <span style={{ color: "#25D366", textShadow: "0 2px 12px rgba(37,211,102,0.2)" }}>coração.</span>
            </h1>

            {/* Subtítulo Arejado */}
            <p
              style={{
                fontFamily: "'Codec Pro', sans-serif",
                fontWeight: 400,
                fontSize: "1.125rem",
                lineHeight: 1.65,
                color: "rgba(255, 255, 255, 0.88)",
                marginBottom: "2.25rem",
              }}
            >
              Feitas artesanalmente em{" "}
              <strong style={{ fontWeight: 800, color: "#FFFFFF" }}>4 sabores deliciosos</strong>.
              Escolha seu kit, faça o pedido pelo WhatsApp e retire quentinha no intervalo!
            </p>

            {/* Botoes de CTAs premium */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", marginBottom: "2.25rem" }}>
              <Link
                href={WHATSAPP_LINKS.generic}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "0.625rem",
                  fontFamily: "'Codec Pro', sans-serif",
                  fontWeight: 800,
                  fontSize: "1rem",
                  backgroundColor: "#0c953d",
                  color: "#ffffff",
                  textDecoration: "none",
                  padding: "1.125rem 2.25rem",
                  borderRadius: "12px",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  boxShadow: "0 6px 20px rgba(12, 149, 61, 0.35)",
                  transition: "background-color 0.18s ease, transform 0.15s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.18s ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.backgroundColor = "#0a7c33";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 24px rgba(10, 124, 51, 0.45)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.backgroundColor = "#0c953d";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 6px 20px rgba(12, 149, 61, 0.35)";
                }}
                aria-label="Fazer pedido pelo WhatsApp"
                id="hero-cta-primary"
              >
                <WaIcon />
                Fazer meu pedido
              </Link>

              <a
                href="#kits"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "'Codec Pro', sans-serif",
                  fontWeight: 800,
                  fontSize: "1rem",
                  backgroundColor: "transparent",
                  color: "#FFFFFF",
                  textDecoration: "none",
                  padding: "1.125rem 2.25rem",
                  borderRadius: "12px",
                  border: "2px solid rgba(255,255,255,0.25)",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  transition: "border-color 0.18s ease, background-color 0.18s ease, transform 0.15s cubic-bezier(0.16, 1, 0.3, 1)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "#FFFFFF";
                  (e.currentTarget as HTMLElement).style.backgroundColor = "rgba(255,255,255,0.06)";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.25)";
                  (e.currentTarget as HTMLElement).style.backgroundColor = "transparent";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                }}
                aria-label="Ver os kits disponíveis"
                id="hero-cta-secondary"
              >
                Ver os kits
              </a>
            </div>

            {/* Bloco de Stats Tridimensional e Sofisticado (Mini Cards de Destaque) */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "1rem",
                paddingTop: "2rem",
                borderTop: "1px solid rgba(255, 255, 255, 0.1)",
              }}
              className="hero-stats-row"
            >
              {[
                { num: "4", label: "Sabores únicos" },
                { num: "3", label: "Kits disponíveis" },
                { num: "R$ 15", label: "A partir de" },
              ].map((s) => (
                <div 
                  key={s.label}
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.04)",
                    border: "1px solid rgba(255, 255, 255, 0.06)",
                    borderRadius: "14px",
                    padding: "0.875rem 0.5rem",
                    textAlign: "center",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  }}
                  className="hero-stat-card"
                >
                  <p
                    style={{
                      fontFamily: "'Codec Pro', sans-serif",
                      fontWeight: 900,
                      fontSize: "1.375rem",
                      color: "#ffca2a",
                      letterSpacing: "-0.03em",
                      lineHeight: 1.1,
                      margin: 0,
                    }}
                  >
                    {s.num}
                  </p>
                  <p
                    style={{
                      fontFamily: "'Codec Pro', sans-serif",
                      fontWeight: 700,
                      fontSize: "0.75rem",
                      color: "rgba(255, 255, 255, 0.65)",
                      marginTop: "0.2rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.02em",
                      margin: "0.2rem 0 0 0",
                    }}
                  >
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        /* Efeito de pulsação suave no indicador de status do cardápio */
        @keyframes pulseDot {
          0% {
            transform: scale(0.95);
            box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.5);
          }
          70% {
            transform: scale(1);
            box-shadow: 0 0 0 8px rgba(37, 211, 102, 0);
          }
          100% {
            transform: scale(0.95);
            box-shadow: 0 0 0 0 rgba(37, 211, 102, 0);
          }
        }

        .hero-pulse {
          animation: pulseDot 2s infinite;
        }

        @media (max-width: 768px) {
          .hero-overlay {
            background: rgba(10, 12, 18, 0.85) !important;
          }
          .hero-panel {
            padding: 2rem 1.5rem !important;
            border-radius: 20px !important;
          }
          .hero-stats-row {
            grid-template-columns: 1fr !important;
            gap: 0.75rem !important;
          }
          .hero-stat-card {
            padding: 0.75rem 1rem !important;
            display: flex !important;
            align-items: center !important;
            justify-content: space-between !important;
            text-align: left !important;
          }
          .hero-stat-card p {
            margin: 0 !important;
          }
        }
      `}</style>
    </section>
  );
}

function WaIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
