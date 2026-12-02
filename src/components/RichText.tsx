import { Fragment, type ReactNode } from "react";
import { Link } from "react-router-dom";

// Renderizador mínimo de [texto](link), **negrito** e *itálico* para o conteúdo dos artigos.
const TOKEN = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*)/g;

export function RichText({ text, linkClassName }: { text: string; linkClassName?: string }): ReactNode {
  const cls = linkClassName ?? "text-primary font-medium underline underline-offset-2 hover:text-primary-light";
  return (
    <>
      {text.split(TOKEN).map((part, i) => {
        if (!part) return null;
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          const [, label, href] = link;
          return href.startsWith("/") ? (
            <Link key={i} to={href} className={cls}>
              {label}
            </Link>
          ) : (
            <a key={i} href={href} className={cls}>
              {label}
            </a>
          );
        }
        if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
        if (part.startsWith("*")) return <em key={i}>{part.slice(1, -1)}</em>;
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}
