import { motion } from "framer-motion";
import { Briefcase, Check } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { experience } from "@/data/portfolio";

export const Experience = () => (
  <section id="experience" className="section-pad relative">
    <div className="absolute inset-0 -z-10 bg-grid opacity-[0.15]" />
    <div className="container-tight">
      <SectionHeading
        eyebrow="Experience"
        title="Where I've been building."
        description="Roles where I've shipped, learned, and contributed beyond the classroom."
      />

      <div className="grid md:grid-cols-2 gap-6">
        {experience.map((exp, i) => (
          <motion.article
            key={exp.role}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="group relative rounded-3xl border border-hairline bg-gradient-card p-7 shadow-soft transition-all hover:border-primary/40 hover:shadow-elevated hover:-translate-y-1"
          >
            <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-primary/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />

            <div className="flex items-start gap-4">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-glow">
                <Briefcase className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  {exp.period}
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold">{exp.role}</h3>
                <p className="text-sm text-primary">{exp.company}</p>
              </div>
            </div>

            <ul className="mt-6 space-y-3">
              {exp.bullets.map((b) => (
                <li key={b} className="flex gap-3 text-sm text-muted-foreground leading-relaxed">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);
