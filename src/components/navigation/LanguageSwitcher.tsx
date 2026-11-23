import { useLanguage, type Language } from "@/i18n";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { language, setLanguage } = useLanguage();
  return (
    <div dir="ltr" role="group" aria-label={language === "ur" ? "زبان" : "Language"} className={cn("inline-flex shrink-0 items-center rounded-full border border-navy/12 p-0.5 text-xs", compact && "bg-white")}>
      {(["en", "ur"] as const).map((locale: Language) => (
        <button key={locale} type="button" lang={locale} aria-pressed={language === locale}
          onClick={() => setLanguage(locale)}
          className={cn("whitespace-nowrap rounded-full px-2.5 py-1.5 transition", language === locale ? "bg-navy text-white" : compact ? "text-navy hover:bg-mist" : "text-white hover:bg-white/10")}>
          {locale === "en" ? "English" : "اردو"}
        </button>
      ))}
    </div>
  );
}
