import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { certifications } from "@/data/portfolio";

export const Certifications = () => (
  <section id="certifications" className="section-pad relative">
    <div className="container-tight">
      <SectionHeading
        eyebrow="Certifications"
        title="Certifications"
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {certifications.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="group relative overflow-hidden rounded-2xl border border-hairline bg-gradient-card p-5 shadow-soft hover:border-primary/40 hover:-translate-y-1 transition-all"
          >
            <div className="flex items-start gap-4">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-secondary text-primary group-hover:bg-gradient-primary group-hover:text-primary-foreground group-hover:shadow-glow transition-all">
                <Award className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-display font-semibold leading-snug">{c.title}</h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  {c.issuer} · <span className="text-primary">{c.year}</span>
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
