import { useState, type ImgHTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { ImageOff } from "lucide-react";
import { photos, photoRatio, photoSrcSet, photoWebp, type PhotoKey } from "@/data/photos";
import { useT } from "@/i18n";

interface CommonProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt" | "width" | "height"> {
  alt: string;
  /** Force eager loading for above-the-fold imagery. */
  priority?: boolean;
  wrapperClassName?: string;
  /** Responsive `sizes` attribute — keep it honest so mobile downloads stay small. */
  sizes?: string;
}

interface PhotoProps extends CommonProps {
  photo: PhotoKey;
  src?: never;
}

interface SrcProps extends CommonProps {
  src: string;
  photo?: never;
  width?: number;
  height?: number;
}

type SmartImageProps = PhotoProps | SrcProps;

/**
 * Image with fade-in on load and a graceful fallback panel when the source
 * cannot be fetched. When given a `photo` key it emits an AVIF/WebP `<picture>`
 * with a full `srcSet`; otherwise it renders a plain `<img>`.
 */
export function SmartImage(props: SmartImageProps) {
  const t = useT();
  const { alt, className, wrapperClassName, priority = false, sizes, ...rest } = props;
  const [status, setStatus] = useState<"loading" | "loaded" | "error">("loading");

  const imgClasses = cn(
    "h-full w-full object-cover transition-[opacity,transform] duration-700 ease-[var(--ease-out-expo)]",
    status === "loaded" ? "opacity-100" : "opacity-0",
    className,
  );
  const loading = priority ? "eager" : "lazy";
  const fetchPriority = priority ? "high" : "auto";
  const onLoad = () => setStatus("loaded");
  const onError = () => setStatus("error");

  let media: React.ReactNode = null;

  if (props.photo) {
    const key = props.photo;
    const ratio = photoRatio(key);
    const defaultSizes = sizes ?? "(min-width: 1024px) 50vw, 100vw";
    media = (
      <picture>
        <source type="image/avif" srcSet={photoSrcSet(key, "avif")} sizes={defaultSizes} />
        <source type="image/webp" srcSet={photoSrcSet(key, "webp")} sizes={defaultSizes} />
        <img
          src={photoWebp(key)}
          alt={alt}
          width={photos[key].widths[photos[key].widths.length - 1]}
          height={Math.round(photos[key].widths[photos[key].widths.length - 1] / ratio)}
          loading={loading}
          decoding="async"
          fetchPriority={fetchPriority}
          onLoad={onLoad}
          onError={onError}
          className={imgClasses}
        />
      </picture>
    );
  } else {
    media = (
      <img
        src={props.src}
        alt={alt}
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
        onLoad={onLoad}
        onError={onError}
        className={imgClasses}
        {...(rest as ImgHTMLAttributes<HTMLImageElement>)}
      />
    );
  }

  return (
    <span className={cn("relative block overflow-hidden bg-mist", wrapperClassName)}>
      {status !== "error" ? (
        media
      ) : (
        <span
          role="img"
          aria-label={alt}
          className="flex h-full min-h-32 w-full flex-col items-center justify-center gap-2 bg-linear-to-br from-mist to-mist-200 px-4 py-8 text-center text-navy/45"
        >
          <ImageOff className="size-6" aria-hidden="true" />
          <span className="text-[11px] font-600 tracking-wide uppercase">
            {t("Image unavailable")}
          </span>
        </span>
      )}
    </span>
  );
}
