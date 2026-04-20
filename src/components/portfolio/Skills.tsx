import { motion } from "framer-motion";
import { Code, Database, Globe, Wrench } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { skills } from "@/data/portfolio";

const ICONS = [Code, Database, Globe, Wrench];

export const Skills = () => (
  <section id="skills" className="section-pad relative">
    <div className="container-tight">
      <SectionHeading
        eyebrow="Toolkit"
        title="Skills & technologies."
        description="The stack I reach for when shipping ML pipelines, dashboards and web apps."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {skills.map((group, i) => {
          const Icon = ICONS[i % ICONS.length];
          return (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group rounded-3xl border border-hairline bg-gradient-card p-6 shadow-soft hover:border-primary/40 hover:-translate-y-1 transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-secondary text-primary group-hover:bg-gradient-primary group-hover:text-primary-foreground group-hover:shadow-glow transition-all">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display font-semibold">{group.category}</h3>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-hairline bg-background/60 px-3 py-1 text-xs font-medium text-foreground/85 hover:border-primary/50 hover:text-primary transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);
