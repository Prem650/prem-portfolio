import { motion } from "framer-motion";
import { Brain, Code2, LineChart, MapPin } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { profile } from "@/data/portfolio";

const stats = [
  { label: "CGPA", value: "8.11" },
  { label: "Year", value: "3rd" },
  { label: "Projects", value: "5+" },
  { label: "Certifications", value: "6+" },
];

const focus = [
  { icon: Brain, title: "AI / ML", desc: "Models, pipelines, evaluation." },
  { icon: LineChart, title: "Data Analytics", desc: "EDA, dashboards, storytelling." },
  { icon: Code2, title: "Web Dev", desc: "Flask, JS, clean interfaces." },
];

export const About = () => (
  <section id="about" className="section-pad relative">
    <div className="container-tight">
      <SectionHeading
        eyebrow="About"
        title="Engineer in training, builder by instinct."
        description="A quick intro to who I am, what I care about, and how I work."
      />

      <div className="grid lg:grid-cols-5 gap-10 lg:gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-3 space-y-6"
        >
          <p className="text-lg leading-relaxed text-foreground/85">{profile.about}</p>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 text-primary" />
            Based in {profile.location}
          </div>

          <div className="grid grid-cols-3 gap-3 pt-4">
            {focus.map((f) => (
              <div
                key={f.title}
                className="rounded-2xl border border-hairline bg-card/40 p-4 transition-all hover:border-primary/40 hover:-translate-y-0.5"
              >
                <f.icon className="h-5 w-5 text-primary" />
                <p className="mt-3 font-display text-sm font-semibold">{f.title}</p>
                <p className="mt-1 text-xs text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-2"
        >
          <div className="relative overflow-hidden rounded-3xl border border-hairline bg-gradient-card p-8 shadow-soft">
            <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-primary/20 blur-3xl" />
            <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-accent/20 blur-3xl" />

            <p className="relative font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Snapshot
            </p>
            <div className="relative mt-6 grid grid-cols-2 gap-6">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="font-display text-4xl font-semibold text-gradient">{s.value}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
                </div>
              ))}
            </div>

            <div className="relative mt-8 hairline pt-6">
              <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                Currently
              </p>
              <p className="mt-2 text-sm leading-relaxed">
                AI/ML Intern at <span className="text-foreground font-medium">Bharatversity</span> &
                B.Tech CSE at <span className="text-foreground font-medium">GITAM University</span>.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);
