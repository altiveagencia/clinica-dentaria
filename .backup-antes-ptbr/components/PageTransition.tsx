import { ViewTransition } from "react";

/**
 * Transição cinematográfica entre páginas (página inicial ↔ tratamentos ↔ marca):
 * a página antiga recua sobre grafite e a nova abre-se num ARCO que sobe da base do ecrã.
 * Fica em cada page.tsx (não no layout: o layout persiste e enter/exit nunca disparariam).
 * O cabeçalho tem nome próprio (site-header) e fica parado; o título do tratamento mantém o morph.
 * CSS em globals.css (.arch-in / .recede).
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="arch-in" exit="recede" default="none">
      <div className="bg-porcelain">{children}</div>
    </ViewTransition>
  );
}
