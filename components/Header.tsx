"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { WHATSAPP_LINKS } from "@/lib/whatsapp";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className="sticky top-0 z-50"
      style={{
        backgroundColor: "#FFFFFF",
        borderBottom: scrolled ? "1px solid #E8E6E1" : "1px solid transparent",
        boxShadow: scrolled ? "0 2px 16px rgba(0,0,0,0.08)" : "none",
        transition: "box-shadow 0.25s ease, border-color 0.25s ease",
        height: "68px",
      }}
    >
      <div
        className="container-page h-full flex items-center justify-between"
        style={{ maxWidth: "1280px" }}
      >
        {/* Logo responsiva */}
        <Link
          href="/"
          aria-label="Dona Coxinha — Página inicial"
          style={{ display: "flex", alignItems: "center" }}
        >
          <Image
            src="/images/logo.png"
            alt="Logo Dona Coxinha"
            width={130}
            height={50}
            style={{ objectFit: "contain" }}
            className="logo-header"
            priority
          />
        </Link>

        {/* Nav + CTA com gap dinâmico por classe CSS */}
        <div className="header-right-container">
          {/* Nav links — ocultos nativamente no mobile */}
          <nav
            aria-label="Navegação principal"
            className="hidden md:flex nav-header-menu"
            style={{ gap: "1.5rem" }}
          >
            {[
              { href: "#sabores", label: "Sabores" },
              { href: "#kits", label: "Kits" },
              { href: "#como-pedir", label: "Como pedir" },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                style={{
                  fontFamily: "'Codec Pro', sans-serif",
                  fontWeight: 600,
                  fontSize: "0.9375rem",
                  color: "#2D3748",
                  transition: "color 0.15s ease",
                }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#0c953d")}
                onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#2D3748")}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Status chip */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.4rem",
              backgroundColor: "#e8f5ed",
              padding: "0.4rem 0.875rem",
              borderRadius: 99,
            }}
          >
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                backgroundColor: "#0c953d",
                display: "inline-block",
                flexShrink: 0,
              }}
              aria-hidden="true"
            />
            <span
              style={{
                fontFamily: "'Codec Pro', sans-serif",
                fontWeight: 700,
                fontSize: "0.8125rem",
                color: "#0c953d",
              }}
            >
              Aberto
            </span>
          </div>

          {/* CTA mobile */}
          <Link
            href={WHATSAPP_LINKS.generic}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.5rem",
              fontFamily: "'Codec Pro', sans-serif",
              fontWeight: 700,
              fontSize: "0.8125rem",
              backgroundColor: "#0c953d",
              color: "#ffffff",
              textDecoration: "none",
              padding: "0.625rem 1rem",
              borderRadius: 6,
              cursor: "pointer",
              whiteSpace: "nowrap",
              transition: "background-color 0.18s ease, transform 0.1s ease",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor = "#0a7c33";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor = "#0c953d";
            }}
            aria-label="Fazer pedido pelo WhatsApp"
          >
            Fazer pedido
          </Link>
        </div>
      </div>

      <style>{`
        /* Controle da Logo no Mobile vs Desktop */
        .logo-header {
          width: 105px !important;
          height: auto !important;
        }

        /* Container de ações com gap reduzido no Mobile para dar respiro lateral */
        .header-right-container {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        /* Ocultação forçada do menu de links no mobile para evitar quebras */
        @media (max-width: 767px) {
          .nav-header-menu {
            display: none !important;
          }
        }

        @media (min-width: 768px) {
          .logo-header {
            width: 130px !important;
          }
          .header-right-container {
            gap: 1.5rem;
          }
        }
      `}</style>
    </header>
  );
}
