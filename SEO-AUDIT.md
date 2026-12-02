# Auditoria e plano de SEO — AvaLuz (02/12/2026)

Feita com a skill [claude-seo](https://github.com/AgriciDaniel/claude-seo) (crawler, `page_checks`, `transport_check`) + Lighthouse.

## Antes → Depois (medido)

| Item | Antes | Depois |
|---|---|---|
| Crawler sem JS vê na home | 1 página, 0 H1, 9 palavras | 13 páginas, 1 H1/página, ~1.600 palavras na home |
| Páginas indexáveis | 5 (só o shell vazio) | 13 (home, hub, 8 guias, contato, termos, privacidade) |
| `/recursos`, `/contato` por URL direta | 404 no Vercel | 200 (HTML prerenderizado) |
| Canonical / sitemap / schema | apex (`avaluz.com.br`), que redireciona 307 → www | `https://www.avaluz.com.br` (o que realmente responde 200) |
| `og-image` | 404 (sem preview em WhatsApp/LinkedIn/Google Discover) | `/og-image.jpg` 1200×630 (99 KB) |
| Schema de preços | R$ 39 / R$ 69 (não existem no site) | Planos reais: R$ 0 / 97 / 497,90 / 997 |
| `aggregateRating` 4,8 / 150 avaliações | presente (não comprovável) | removido (risco de ação manual do Google) |
| Título da home | 68 caracteres (cortado) | 58 caracteres |
| Lighthouse (mobile) | — | SEO 100, Best Practices 100 |
| `page_checks` da skill (home) | — | 45 checagens, 0 achados |
| Logo | 85 KB PNG | 9 KB WebP |
| Fontes Google | carregadas 2× e bloqueando render | 1×, não bloqueante |
| Headers de segurança | nenhum | nosniff, X-Frame-Options, Referrer-Policy, Permissions-Policy |

## O que foi implementado

- **Prerender/SSG** (`scripts/prerender.mjs`): cada rota vira HTML completo com title, description, canonical, Open Graph, JSON-LD e conteúdo. Hidrata no cliente sem erros.
- **Componente `Seo`** + `src/lib/seo.ts`: fonte única de domínio, contatos e schemas (Organization, WebSite, SoftwareApplication, WebPage, FAQPage, BlogPosting, BreadcrumbList).
- **8 guias** em `/recursos/*` (conteúdo em `src/content/articles.ts`), cada um mirando uma palavra-chave (ver mapa abaixo) com links internos entre si, para a home e CTA de cadastro.
- **Links internos**: seção "Guias" na home, rodapé com guias, menu com "Guias", âncoras `/#planos` funcionando a partir de qualquer página, logo linkando para `/`.
- **robots.txt** limpo (sem crawl-delay), com bots de IA permitidos; **sitemap.xml** e **llms.txt** gerados no build.
- **vercel.json**: URLs limpas sem barra final, headers de segurança, cache imutável de `/assets`, `404.html` com status 404 real.
- **a11y**: label no switch mensal/anual, hierarquia de headings no rodapé, header sólido fora da home.

## Mapa de palavras-chave

| Página | Palavra-chave principal | Intenção |
|---|---|---|
| `/` | avaliação de imóveis online, software de avaliação imobiliária, CMA para corretores | Comercial |
| `/recursos/o-que-e-cma` | o que é CMA imobiliário | Informacional |
| `/recursos/como-avaliar-um-imovel` | como avaliar um imóvel | Informacional |
| `/recursos/como-precificar-um-imovel` | como precificar um imóvel | Informacional |
| `/recursos/preco-por-metro-quadrado` | preço por metro quadrado imóvel | Informacional |
| `/recursos/relatorio-de-avaliacao-imobiliaria-pdf` | relatório de avaliação imobiliária | Info/comercial |
| `/recursos/ptam-parecer-tecnico-de-avaliacao-mercadologica` | PTAM parecer técnico de avaliação mercadológica | Informacional |
| `/recursos/como-calcular-valor-do-aluguel` | como calcular valor do aluguel | Informacional |
| `/recursos/como-justificar-o-preco-ao-proprietario` | como convencer proprietário preço do imóvel | Informacional |

Volumes de busca não foram medidos (sem ferramenta paga). Validar no Google Search Console / Keyword Planner e priorizar.

## Ações manuais (precisam de você)

1. **Vercel → Domains**: trocar o redirect `avaluz.com.br → www` de **307 para 308** (permanente). Se preferir o domínio sem `www`, avise: basta alterar `SITE_URL` em `src/lib/seo.ts` e inverter o redirect.
2. **Google Search Console**: verificar a propriedade de domínio, enviar `https://www.avaluz.com.br/sitemap.xml`, pedir indexação da home e dos 8 guias. **Bing Webmaster Tools** (e IndexNow) idem.
3. **Analytics**: não há nenhum instalado. Instalar GA4 ou PostHog para medir o resultado.
4. **Google Business Profile / redes**: criar perfis (Facebook, LinkedIn, YouTube) e adicionar em `sameAs` (`src/lib/seo.ts`). Os links `#` de Facebook/LinkedIn/Twitter do rodapé foram removidos por serem mortos.
5. **Provas sociais a confirmar** (risco legal/SEO): depoimentos com nomes genéricos, fotos do Unsplash e "+3k profissionais confiam" na home. Se não forem reais e verificáveis, trocar por casos reais; o Google e o CONAR penalizam prova social fabricada. Fotos do Unsplash também geram 3 requisições externas.
6. **Contraste**: botão laranja (#e16009) com texto branco tem contraste 3,57:1 (mínimo 4,5:1). Escurecer levemente `--accent` em `src/index.css`.
7. **Vídeo do hero** (11 MB): recomprimir para ~2–3 MB (H.264 CRF 28) melhora uso de dados em mobile.
8. **Revisão dos guias**: os textos foram redigidos para este projeto; o artigo de PTAM cita Lei 6.530/1978 e Resolução COFECI 1.066/2007. Pedir validação de alguém do ramo antes de promover.

## Próximos passos de crescimento

- Publicar 1–2 guias novos por semana (ideias: "quanto custa uma avaliação de imóvel", "como captar imóveis", "documentos para vender imóvel", "financiamento e avaliação bancária"). Basta adicionar ao array em `src/content/articles.ts`: página, sitemap, llms.txt e schema saem sozinhos no build.
- Páginas por cidade/bairro só com dados reais e únicos por página (evitar conteúdo duplicado).
- Backlinks: diretórios do setor imobiliário, parcerias com CRECI/sindicatos, guest posts, YouTube.
- Reavaliar em 30 dias: impressões/cliques no GSC, páginas indexadas, posição das 9 palavras-chave.
