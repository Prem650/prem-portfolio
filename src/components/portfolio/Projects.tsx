import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { projects } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export const Projects = () => (
  <section id="projects" className="section-pad relative">
    <div className="absolute inset-x-0 top-0 -z-10 h-[40rem] bg-gradient-glow opacity-60" />
    <div className="container-tight">
      <SectionHeading
        eyebrow="Selected Work"
        title="Projects I've built."
        description="A mix of ML pipelines, analytics work and full-stack systems — each one solving a clear problem end to end."
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-5">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "group relative overflow-hidden rounded-3xl border border-hairline bg-gradient-card p-6 shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-elevated hover:border-primary/40",
              // Bento layout: first two cards bigger, then alternating
              i === 0 && "lg:col-span-4 lg:row-span-1",
              i === 1 && "lg:col-span-2",
              i === 2 && "lg:col-span-2",
              i === 3 && "lg:col-span-2",
              i === 4 && "lg:col-span-2",
            )}
          >
            <div
              className={cn(
                "absolute -top-24 -right-24 h-56 w-56 rounded-full blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100",
                p.accent === "primary" ? "bg-primary/30" : "bg-accent/30",
              )}
            />

            <div className="relative flex items-start justify-between gap-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                {String(i + 1).padStart(2, "0")} / Project
              </span>
              <a
                href={p.github}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${p.title} on GitHub`}
                className="grid h-9 w-9 place-items-center rounded-full border border-hairline bg-background/60 text-muted-foreground transition-all group-hover:border-primary group-hover:text-primary group-hover:bg-primary/10"
              >
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-12" />
              </a>
            </div>

            <h3 className="relative mt-5 font-display text-xl md:text-2xl font-semibold leading-snug">
              {p.title}
            </h3>
            <p className="relative mt-3 text-sm text-muted-foreground leading-relaxed">
              {p.description}
            </p>

            <div className="relative mt-5 flex flex-wrap gap-1.5">
              {p.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-secondary/70 px-2.5 py-0.5 text-[11px] font-medium text-foreground/80"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="relative mt-6">
              <a
                href={p.github}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary transition-colors"
              >
                <Github className="h-4 w-4" />
                View on GitHub
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);
