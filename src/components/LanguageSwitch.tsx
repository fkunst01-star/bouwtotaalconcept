import { useI18n, type Lang } from "@/lib/i18n";

const flags: { code: Lang; label: string; emoji: string }[] = [
  { code: "nl", label: "Nederlands", emoji: "🇳🇱" },
  { code: "en", label: "English", emoji: "🇬🇧" },
  { code: "es", label: "Español", emoji: "🇪🇸" },
];

export function LanguageSwitch() {
  const { lang, setLang } = useI18n();
  return (
    <div className="flex items-center gap-1 rounded-full border border-border bg-card/60 backdrop-blur px-1 py-1">
      {flags.map((f) => (
        <button
          key={f.code}
          aria-label={f.label}
          onClick={() => setLang(f.code)}
          className={`text-lg leading-none w-8 h-8 rounded-full transition grid place-items-center ${
            lang === f.code ? "bg-foreground text-background scale-105" : "hover:bg-muted"
          }`}
        >
          <span>{f.emoji}</span>
        </button>
      ))}
    </div>
  );
}
