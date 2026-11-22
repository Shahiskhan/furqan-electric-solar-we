import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@radix-ui/react-dialog";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { SmartImage } from "@/components/ui/smart-image";
import type { PhotoKey } from "@/data/photos";
import { useT } from "@/i18n";

interface LightboxProps {
  items: { photo: PhotoKey; alt: string; title: string; category: string }[];
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export function Lightbox({ items, index, onClose, onNavigate }: LightboxProps) {
  const t = useT();
  const open = index !== null;
  const current = index !== null ? items[index] : null;

  const move = (delta: number) => {
    if (index === null) return;
    onNavigate((index + delta + items.length) % items.length);
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        className="fixed inset-0 z-70 flex flex-col bg-navy-900/95 p-4 backdrop-blur-md sm:p-8"
        aria-describedby={undefined}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            move(-1);
          } else if (event.key === "ArrowRight") {
            event.preventDefault();
            move(1);
          }
        }}
      >
        <DialogTitle className="sr-only">{t("Gallery image viewer")}</DialogTitle>
        <DialogDescription className="sr-only">
          {t("Use the left and right arrow keys or buttons to move between images, Escape to close.")}
        </DialogDescription>
        <div className="flex items-center justify-between gap-4 text-white">
          <div className="min-w-0">
            <p className="truncate text-sm font-600">{current ? t(current.title) : ""}</p>
            <p className="text-[11px] tracking-[0.14em] uppercase text-solar">
              {current ? t(current.category) : ""} · {t("Illustrative visual")}
            </p>
          </div>
          <button
            onClick={onClose}
            className="grid size-10 shrink-0 place-items-center rounded-full bg-white/10 ring-1 ring-white/20 transition hover:bg-white/20"
            aria-label={t("Close gallery viewer")}
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative mt-4 flex min-h-0 flex-1 items-center justify-center">
          <button
            onClick={() => move(-1)}
            aria-label={t("Previous image")}
            className="absolute left-0 z-10 grid size-11 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition hover:bg-white/25"
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          {current && (
            <SmartImage
              key={current.photo}
              photo={current.photo}
              alt={t(current.alt)}
              priority
              sizes="(min-width: 1024px) 80vw, 100vw"
              wrapperClassName="h-full max-h-[70vh] w-full max-w-4xl rounded-2xl"
              className="object-contain"
            />
          )}
          <button
            onClick={() => move(1)}
            aria-label={t("Next image")}
            className="absolute right-0 z-10 grid size-11 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition hover:bg-white/25"
          >
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </div>
        <p className="mt-4 text-center text-xs text-white/60">
          {index !== null ? index + 1 : 0} / {items.length}
        </p>
      </DialogContent>
    </Dialog>
  );
}
