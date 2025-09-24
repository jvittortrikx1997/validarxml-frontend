import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Validador NFSe — XML × XSD",
  description: "Valide XML de Nota/Evento contra XSD oficial",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        <div className="layout">
          <aside className="sidebar">
            <div className="brand">
              <div className="brand-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2l9 5v10l-9 5-9-5V7l9-5z" fill="currentColor" />
                </svg>
              </div>
              <div className="brand-text">
                <div className="brand-title">Validar XML</div>
                <div className="brand-sub">NFSe / DPS</div>
              </div>
            </div>

            <nav className="nav" aria-label="Navegação principal">
              <a href="/" aria-current="page">
                <span className="nav-ico">
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 7h16v10H4z" fill="none" stroke="currentColor" strokeWidth="1.6" />
                    <path d="M7 10h10M7 14h6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </span>
                Validação
              </a>
              <a href="#" aria-disabled="true">
                <span className="nav-ico">
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 7h14M5 12h10M5 17h8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </span>
                Histórico
                <span className="badge">Em breve</span>
              </a>
              <a href="#" aria-disabled="true">
                <span className="nav-ico">
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" fill="none" stroke="currentColor" strokeWidth="1.6" />
                    <path d="M19.4 15a7.9 7.9 0 0 0 .1-2l2.1-1.6-2-3.5-2.5.6a8 8 0 0 0-1.7-1L12 4 10 4l-1.4 1.5a8 8 0 0 0-1.7 1L4.4 6l-2 3.5L4.5 11a8 8 0 0 0 0 2l-2.1 1.6 2 3.5 2.5-.6a8 8 0 0 0 1.7 1L12 20h2l1.4-1.5a8 8 0 0 0 1.7-1l2.5.6 2-3.5L19.4 15z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </span>
                Configurações
                <span className="badge">Em breve</span>
              </a>
            </nav>
          </aside>

          <main className="content">{children}</main>
        </div>
      </body>
    </html>
  );
}
