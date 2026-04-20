import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { education } from "@/data/portfolio";

export const Education = () => (
  <section id="education" className="section-pad relative">
    <div className="container-tight">
      <SectionHeading
        eyebrow="Education"
        title="Academic foundation."
        description="A consistent academic record built on curiosity and steady effort."
      />

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/60 via-hairline to-transparent" />

        <div className="space-y-10">
          {education.map((item, i) => (
            <motion.div
              key={item.school}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={`relative pl-12 md:pl-0 md:grid md:grid-cols-2 md:gap-12 ${
                i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
              }`}
            >
              <div className={i % 2 === 1 ? "md:text-left md:pl-8" : "md:text-right md:pr-8"}>
                <div className="absolute left-0 md:left-1/2 top-2 -translate-x-1/2 grid h-9 w-9 place-items-center rounded-full bg-background border-2 border-primary shadow-glow">
                  <GraduationCap className="h-4 w-4 text-primary" />
                </div>
                <p className="font-mono text-xs uppercase tracking-widest text-primary">
                  {item.period}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold">{item.school}</h3>
              </div>
              <div className={i % 2 === 1 ? "md:pr-8 md:text-right" : "md:pl-8"}>
                <div className="rounded-2xl border border-hairline bg-card/40 p-5 hover:border-primary/40 hover:-translate-y-0.5 transition-all">
                  <p className="text-sm text-muted-foreground">{item.degree}</p>
                  <p className="mt-2 font-display text-xl text-gradient font-semibold">
                    {item.grade}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);
