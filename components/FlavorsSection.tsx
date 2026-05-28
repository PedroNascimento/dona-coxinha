"use client";

import Image from "next/image";
import { flavors } from "@/data/flavors";

export default function FlavorsSection() {
  return (
    <section
      id="sabores"
      style={{
        backgroundColor: "#FAF9F6",
        padding: "5rem 0",
        borderTop: "1px solid #E8E6E1",
      }}
    >
      <div className="container-page" style={{ maxWidth: "1280px" }}>
        {/* Cabeçalho da Seção */}
        <div style={{ marginBottom: "3.5rem", textAlign: "center" }}>
          <p
            style={{
              fontFamily: "'Codec Pro', sans-serif",
              fontWeight: 700,
              fontSize: "0.8125rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "#0c953d",
              marginBottom: "0.5rem",
            }}
          >
            Nossas Receitas
          </p>
          <h2
            style={{
              fontFamily: "'Codec Pro', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(2rem, 5vw, 2.75rem)",
              color: "#2D3748",
              letterSpacing: "-0.02em",
              lineHeight: 1.15,
            }}
          >
            Sabores Irresistíveis
          </h2>
          <p
            style={{
              fontFamily: "'Codec Pro', sans-serif",
              fontWeight: 400,
              fontSize: "1.0625rem",
              color: "#718096",
              marginTop: "0.5rem",
              maxWidth: "600px",
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            Receitas artesanais exclusivas com ingredientes selecionados, casquinha super crocante e recheio de verdade!
          </p>
        </div>

        {/* Layout 2 Colunas Principais: Imagem Grande na Esquerda, Grid de Sabores na Direita */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "3rem",
            alignItems: "center",
          }}
          className="flavors-layout-grid"
        >
          {/* Lado Esquerdo: Imagem PNG com Efeito de Flutuação Tridimensional Ativo */}
          <div
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
            className="flavors-floating-bowl-container"
          >
            <Image
              src="/images/coxinhas.png"
              alt="Mini coxinhas douradas e crocantes Dona Coxinha"
              width={650}
              height={490}
              style={{
                objectFit: "contain",
                width: "100%",
                maxWidth: "520px",
                height: "auto",
                filter: "drop-shadow(0 25px 40px rgba(0,0,0,0.15))",
                transition: "filter 0.3s ease",
              }}
              className="flavors-floating-bowl"
              priority
            />
          </div>

          {/* Lado Direito: Grid Compacto de Sabores (2x2 no Desktop para máximo conforto e simetria) */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr",
                gap: "1.25rem",
              }}
              className="flavors-right-grid"
            >
              {flavors.map((flavor) => (
                <div
                  key={flavor.id}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    padding: "1.5rem",
                    backgroundColor: "#FFFFFF",
                    borderRadius: "16px",
                    border: "1px solid #E8E6E1",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.03)",
                    transition: "transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.25s ease, border-color 0.25s ease",
                  }}
                  className="flavor-item-row"
                >
                  {/* Cabeçalho do sabor com Nome e Badge */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      flexWrap: "wrap",
                      gap: "0.5rem",
                      marginBottom: "0.5rem",
                    }}
                  >
                    <h3
                      style={{
                        fontFamily: "'Codec Pro', sans-serif",
                        fontWeight: 800,
                        fontSize: "1.1875rem",
                        color: "#0c953d",
                        margin: 0,
                      }}
                    >
                      {flavor.name}
                    </h3>

                    {flavor.badge && (
                      <span
                        style={{
                          backgroundColor: "#ffca2a",
                          color: "#1A202C",
                          fontSize: "0.6875rem",
                          fontFamily: "'Codec Pro', sans-serif",
                          fontWeight: 700,
                          padding: "0.25rem 0.625rem",
                          borderRadius: "30px",
                          textTransform: "uppercase",
                          letterSpacing: "0.05em",
                        }}
                      >
                        {flavor.badge}
                      </span>
                    )}
                  </div>

                  {/* Descrição sofisticada */}
                  <p
                    style={{
                      fontFamily: "'Codec Pro', sans-serif",
                      fontWeight: 400,
                      fontSize: "0.9375rem",
                      color: "#718096",
                      margin: 0,
                      lineHeight: 1.45,
                    }}
                  >
                    {flavor.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Link de transição suave para os combos */}
            <a
              href="#kits"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.5rem",
                marginTop: "0.5rem",
                fontFamily: "'Codec Pro', sans-serif",
                fontWeight: 700,
                fontSize: "0.9375rem",
                color: "#0c953d",
                textDecoration: "none",
                alignSelf: "flex-start",
                transition: "transform 0.15s ease",
              }}
              className="flavors-go-to-kits"
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateX(5px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateX(0)";
              }}
            >
              Ver combos e fazer pedido <span style={{ fontSize: "1.125rem" }}>→</span>
            </a>
          </div>
        </div>
      </div>

      <style>{`
        /* Efeito de Flutuação Tridimensional (Bobbing Effect) */
        @keyframes floatBowl {
          0% {
            transform: translateY(0px);
            filter: drop-shadow(0 20px 30px rgba(0,0,0,0.12));
          }
          50% {
            transform: translateY(-15px);
            filter: drop-shadow(0 35px 45px rgba(0,0,0,0.18));
          }
          100% {
            transform: translateY(0px);
            filter: drop-shadow(0 20px 30px rgba(0,0,0,0.12));
          }
        }

        .flavors-floating-bowl {
          animation: floatBowl 5.5s ease-in-out infinite;
        }

        @media (min-width: 768px) {
          .flavors-layout-grid {
            grid-template-columns: 1fr 1.6fr !important;
            gap: 4.5rem !important;
          }
          .flavors-right-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 1.5rem !important;
          }
          .flavor-item-row:hover {
            transform: translateY(-3px);
            box-shadow: 0 10px 24px rgba(0,0,0,0.06) !important;
            border-color: #0c953d !important;
          }
        }
      `}</style>
    </section>
  );
}
