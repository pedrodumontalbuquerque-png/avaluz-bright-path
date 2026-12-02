import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { Helmet } from "react-helmet";
import App from "./App.tsx";
import { articles } from "./content/articles";
import { SITE_URL } from "./lib/seo";

export function render(url: string) {
  const html = renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  );
  const helmet = Helmet.renderStatic();
  return { html, helmet };
}

/**
 * Rotas indexáveis. O prerender gera um HTML por rota e o sitemap.xml a partir desta lista.
 * Ao alterar uma página estática, atualize o `lastmod` correspondente (Google só confia em datas reais).
 */
export const routes: { path: string; lastmod: string }[] = [
  { path: "/", lastmod: "2026-12-02" },
  { path: "/recursos", lastmod: "2026-12-02" },
  ...articles.map((a) => ({ path: `/recursos/${a.slug}`, lastmod: a.dateModified })),
  { path: "/contato", lastmod: "2026-12-02" },
  { path: "/termos", lastmod: "2026-12-02" },
  { path: "/privacidade", lastmod: "2026-12-02" },
];

export const site = {
  url: SITE_URL,
  articles: articles.map((a) => ({ slug: a.slug, title: a.title, description: a.description })),
};
