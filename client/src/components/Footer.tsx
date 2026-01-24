import { useSocials } from "@/hooks/use-content";
import * as Icons from "lucide-react";
import { LucideIcon } from "lucide-react";

export function Footer() {
  const { data: socials } = useSocials();

  return (
    <footer className="bg-card border-t border-border mt-20 py-12 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div>
          <h3 className="font-display font-bold text-2xl mb-2">AkeFx Academy</h3>
          <p className="text-muted-foreground max-w-xs">
            Empowering the next generation of tech leaders with cutting-edge education.
          </p>
        </div>

        <div className="flex gap-4">
          {socials?.map((social) => {
            // Har bir tarmoqning o'z emoticon va ikonini
            let icon: React.ReactNode = null;
            let tooltip = "";

            if (social.platform === "Telegram") {
              icon = <Icons.Send className="w-5 h-5" />;
              tooltip = "Telegram";
            } else if (social.platform === "Instagram") {
              icon = <Icons.Instagram className="w-5 h-5" />;
              tooltip = "Instagram";
            } else if (social.platform === "Youtube") {
              icon = <Icons.Youtube className="w-5 h-5" />;
              tooltip = "YouTube";
            } else if (social.platform === "Phone") {
              icon = <Icons.Phone className="w-5 h-5" />;
              tooltip = "Telefon";
            } else {
              const Icon = (Icons[social.icon as keyof typeof Icons] as LucideIcon);
              icon = Icon ? <Icon className="w-5 h-5" /> : null;
            }
            
            return (
              <a
                key={social.id}
                href={social.url}
                target={social.platform === "Phone" ? "_self" : "_blank"}
                rel={social.platform === "Phone" ? "" : "noreferrer"}
                title={tooltip}
                className="p-3 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-all duration-300 flex items-center justify-center"
              >
                {icon}
              </a>
            );
          })}
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} AkeFx Training Center. All rights reserved.
      </div>
    </footer>
  );
}
