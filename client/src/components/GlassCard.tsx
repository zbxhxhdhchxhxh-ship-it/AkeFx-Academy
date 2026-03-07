import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  hoverEffect?: boolean;
}

export function GlassCard({ children, className, delay = 0, hoverEffect = true }: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className={cn(
        "bg-card/40 backdrop-blur-md border border-border/50 rounded-2xl p-6 shadow-lg shadow-black/5",
        hoverEffect && "hover:bg-card/60 hover:border-primary/20 hover:shadow-xl hover:-translate-y-1 transition-all duration-300",
        className
      )}
    >
      {children}
    </motion.div>
  );
}
