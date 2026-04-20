import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface Props {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export const SectionHeading = ({ eyebrow, title, description, align = "left" }: Props) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    className={cn("mb-12 md:mb-16 max-w-2xl", align === "center" && "mx-auto text-center")}
  >
    <span className="inline-flex items-center gap-2 rounded-full border border-hairline bg-card/50 px-3 py-1 text-xs font-mono uppercase tracking-widest text-muted-foreground">
      <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
      {eyebrow}
    </span>
    <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-[1.05]">
      {title}
    </h2>
    {description && (
      <p className="mt-4 text-base md:text-lg text-muted-foreground leading-relaxed">
        {description}
      </p>
    )}
  </motion.div>
);
