import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { achievements } from "@/data/portfolio";

export const Achievements = () => (
  <section id="achievements" className="section-pad relative">
    <div className="container-tight">
      <SectionHeading
        eyebrow="Highlights"
        title="Achievements & recognition."
        description="Moments where the work paid off."
      />

      <div className="grid md:grid-cols-2 gap-5">
        {achievements.map((a, i) => (
          <motion.div
            key={a.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="group relative overflow-hidden rounded-3xl border border-hairline bg-gradient-card p-7 shadow-soft hover:border-primary/40 hover:-translate-y-1 transition-all"
          >
            <div className="absolute -top-20 -right-20 h-44 w-44 rounded-full bg-accent/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative flex items-start gap-4">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-glow">
                <Trophy className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <h3 className="font-display text-lg font-semibold">{a.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{a.detail}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
