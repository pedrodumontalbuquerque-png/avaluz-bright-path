// Prerender (SSG): gera um HTML completo por rota + sitemap.xml + llms.txt após o build.
// Uso: npm run build  (vite build -> vite build --ssr -> este script)
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const distDir = path.join(root, "dist");
const serverEntry = path.join(root, "dist-server", "entry-server.js");

if (!fs.existsSync(path.join(distDir, "index.html")) || !fs.existsSync(serverEntry)) {
  console.error("prerender: execute o build do cliente e do servidor antes (npm run build).");
  process.exit(1);
}

const { render, routes, site } = await import(pathToFileURL(serverEntry).href);
const template = fs.readFileSync(path.join(distDir, "index.html"), "utf8");

function page(url) {
  const { html, helmet } = render(url);
  const head = [helmet.title, helmet.meta, helmet.link, helmet.script]
    .map((tag) => tag.toString())
    .filter(Boolean)
    .join("\n    ");
  if (!template.includes('<div id="root"></div>')) throw new Error("prerender: <div id=\"root\"></div> não encontrado no template.");
  return template
    .replace("</head>", `    ${head}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`);
}

function write(file, content) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}

for (const { path: route } of routes) {
  const file = route === "/" ? path.join(distDir, "index.html") : path.join(distDir, route, "index.html");
  write(file, page(route));
  console.log(`prerender: ${route}`);
}

// Página 404 (o Vercel serve /404.html com status 404 para URLs inexistentes)
write(path.join(distDir, "404.html"), page("/404"));
console.log("prerender: /404 -> 404.html");

// sitemap.xml
const urls = routes
  .map(({ path: p, lastmod }) => `  <url>\n    <loc>${site.url}${p === "/" ? "/" : p}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`)
  .join("\n");
write(
  path.join(distDir, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);

// llms.txt (resumo do site para assistentes de IA)
const llms = `# AvaLuz

> AvaLuz é uma plataforma brasileira de avaliação imobiliária para corretores e imobiliárias. Gera avaliação de imóveis em segundos, valor de venda e de aluguel, estudo de mercado (CMA) com comparativos da região e relatório profissional em PDF.

## Produto
- [Página inicial](${site.url}/): como funciona, benefícios, planos e perguntas frequentes
- [Criar conta grátis](https://avaluz.app/auth/signin): acesso à plataforma (plano grátis disponível)
- [Contato](${site.url}/contato): atendimento e comercial

## Guias para corretores
${site.articles.map((a) => `- [${a.title}](${site.url}/recursos/${a.slug}): ${a.description}`).join("\n")}

## Institucional
- [Termos de Uso](${site.url}/termos)
- [Política de Privacidade e LGPD](${site.url}/privacidade)
`;
write(path.join(distDir, "llms.txt"), llms);
console.log(`prerender: ${routes.length} rotas + 404 + sitemap.xml + llms.txt`);
