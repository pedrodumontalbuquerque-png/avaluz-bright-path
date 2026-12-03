import { useCallback, useEffect, useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";

const TOTAL = 29;
const pageUrl = (n: number) => `/estudo/p-${String(n).padStart(2, "0")}.webp`;

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/**
 * Visualizador do estudo completo (somente leitura).
 * As páginas são imagens: não existe arquivo PDF no site e não há botão de download.
 * Bloqueamos clique direito, arrastar, seleção e impressão apenas para evitar a cópia casual.
 */
export function EstudoCompletoModal({ open, onOpenChange }: Props) {
  const [page, setPage] = useState(1);
  const [zoom, setZoom] = useState(false);

  const step = useCallback((delta: number) => setPage((p) => Math.min(TOTAL, Math.max(1, p + delta))), []);
  const go = useCallback((n: number) => setPage(Math.min(TOTAL, Math.max(1, n))), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  // pré-carrega as páginas vizinhas para a navegação ficar instantânea
  useEffect(() => {
    if (!open) return;
    [page - 1, page + 1].filter((n) => n >= 1 && n <= TOTAL).forEach((n) => {
      const img = new Image();
      img.src = pageUrl(n);
    });
  }, [open, page]);

  useEffect(() => {
    if (!open) {
      setPage(1);
      setZoom(false);
    }
  }, [open]);

  const blockEvent = (e: { preventDefault: () => void }) => e.preventDefault();

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 print:hidden" />
        <DialogPrimitive.Content
          onContextMenu={blockEvent}
          onDragStart={blockEvent}
          onOpenAutoFocus={(e) => {
            // foca o próprio painel (não o primeiro botão) para não abrir com anel de foco no zoom
            e.preventDefault();
            (e.currentTarget as HTMLElement).focus();
          }}
          className="fixed inset-0 z-[60] flex select-none flex-col overflow-hidden bg-zinc-950 text-white outline-none [-webkit-touch-callout:none] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 sm:inset-4 sm:rounded-2xl sm:ring-1 sm:ring-white/10 print:hidden"
        >
          <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
            <DialogPrimitive.Title className="font-heading text-sm font-semibold sm:text-base">
              Estudo de mercado completo
            </DialogPrimitive.Title>
            <DialogPrimitive.Description className="sr-only">
              Exemplo de estudo de mercado em {TOTAL} páginas. Use as setas do teclado ou os botões para navegar.
            </DialogPrimitive.Description>
            <span className="ml-auto text-xs text-white/60 sm:text-sm" aria-live="polite">
              Página {page} de {TOTAL}
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => !z)}
              aria-pressed={zoom}
              aria-label={zoom ? "Ajustar à tela" : "Ampliar"}
              className="flex h-10 w-10 items-center justify-center rounded-full text-white/80 transition hover:bg-white/10 hover:text-white"
            >
              {zoom ? <ZoomOut className="h-5 w-5" /> : <ZoomIn className="h-5 w-5" />}
            </button>
            <DialogPrimitive.Close
              aria-label="Fechar"
              className="flex h-10 w-10 items-center justify-center rounded-full text-white/80 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-5 w-5" />
            </DialogPrimitive.Close>
          </div>

          <div
            className={`relative min-h-0 flex-1 overflow-auto ${zoom ? "" : "flex items-center justify-center"} p-2 sm:p-4`}
          >
            <div
              role="img"
              aria-label={`Página ${page} do estudo de mercado`}
              onContextMenu={blockEvent}
              className="mx-auto rounded-md bg-zinc-800 bg-contain bg-center bg-no-repeat shadow-2xl"
              style={{
                aspectRatio: "16 / 9",
                width: zoom ? "220%" : "min(100%, calc((100dvh - 13.5rem) * 16 / 9))",
                maxWidth: zoom ? "none" : undefined,
                backgroundImage: `url(${pageUrl(page)})`,
                backgroundSize: "100% 100%",
                flexShrink: 0,
              }}
            />
          </div>

          <div className="flex items-center gap-3 border-t border-white/10 px-4 py-3">
            <button
              type="button"
              onClick={() => go(page - 1)}
              disabled={page === 1}
              aria-label="Página anterior"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20 disabled:opacity-30"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <input
              type="range"
              min={1}
              max={TOTAL}
              value={page}
              onChange={(e) => go(Number(e.target.value))}
              aria-label="Ir para a página"
              className="h-2 flex-1 cursor-pointer accent-[hsl(var(--accent))]"
            />
            <button
              type="button"
              onClick={() => go(page + 1)}
              disabled={page === TOTAL}
              aria-label="Próxima página"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20 disabled:opacity-30"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
