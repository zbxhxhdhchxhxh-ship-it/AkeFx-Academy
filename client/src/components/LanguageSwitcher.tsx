import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/use-language";
import { type Language } from "@/lib/translations";

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex gap-2">
      {(["uz", "ru", "en"] as Language[]).map((lang) => (
        <Button
          key={lang}
          variant={language === lang ? "default" : "outline"}
          size="sm"
          onClick={() => setLanguage(lang)}
          className="min-w-[40px]"
          data-testid={`button-lang-${lang}`}
        >
          {lang.toUpperCase()}
        </Button>
      ))}
    </div>
  );
}
