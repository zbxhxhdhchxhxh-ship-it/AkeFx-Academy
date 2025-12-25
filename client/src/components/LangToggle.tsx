import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Globe } from "lucide-react";

type Lang = "uz" | "ru";

export function LangToggle() {
  const [lang, setLang] = useState<Lang>("uz");

  const toggleLang = () => {
    setLang((prev) => (prev === "uz" ? "ru" : "uz"));
    // In a real app, this would update a context
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleLang}
      className="rounded-full bg-background/50 hover:bg-background/80 backdrop-blur-md transition-all font-display font-bold"
    >
      <Globe className="mr-2 h-4 w-4" />
      {lang.toUpperCase()}
    </Button>
  );
}
