import { Button } from "@/components/ui/button";
import { Globe } from "lucide-react";
import { useLanguage } from "@/hooks/use-language";

export function LangToggle() {
  const { language, setLanguage } = useLanguage();

  const toggleLang = () => {
    const nextLang = language === "uz" ? "ru" : language === "ru" ? "en" : "uz";
    setLanguage(nextLang);
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleLang}
      className="rounded-full bg-background/50 hover:bg-background/80 backdrop-blur-md transition-all font-display font-bold"
    >
      <Globe className="mr-2 h-4 w-4" />
      {language.toUpperCase()}
    </Button>
  );
}
