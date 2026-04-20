import { useEffect, useState } from "react";
import { ArrowRight, Download, Github, Linkedin, Mail, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/portfolio";

const useTyping = (words: string[], speed = 70, pause = 1400) => {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    const timeout = setTimeout(
      () => {
        if (!deleting) {
          const next = current.slice(0, text.length + 1);
          setText(next);
          if (next === current) setTimeout(() => setDeleting(true), pause);
        } else {
          const next = current.slice(0, text.length - 1);
          setText(next);
          if (next === "") {
            setDeleting(false);
            setWordIndex((i) => i + 1);
          }
        }
      },
      deleting ? speed / 2 : speed,
    );
    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words, speed, pause]);

  return text;
};

export const Hero = () => {
  const typed = useTyping(profile.typed);
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="home" className="relative min-h-[100svh] w-full overflow-hidden">
      {/* Background video */}
      <div className="absolute inset-0 -z-10">
        <video
          className="h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster="/placeholder.svg"
          aria-hidden="true"
        >
          <source src="/hero-bg.mp4" type="video/mp4" />
        </video>
        {/* Lighter overlays so the video stays the star */}
        <div className="absolute inset-0 bg-background/25 dark:bg-background/35" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/10 to-background" />
        <div className="absolute inset-0 bg-gradient-glow opacity-30 mix-blend-screen" />
        <div className="absolute inset-0 bg-grid opacity-[0.08] mix-blend-overlay" />
      </div>

      {/* Floating orbs */}
      <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-primary/30 blur-[120px] animate-float" />
      <div
        className="pointer-events-none absolute -bottom-32 -right-32 h-[28rem] w-[28rem] rounded-full bg-accent/30 blur-[140px] animate-float"
        style={{ animationDelay: "2s" }}
      />

      <div className="container-tight relative flex min-h-[100svh] flex-col justify-center pt-32 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-mono uppercase tracking-widest text-foreground/80">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            Available for internships & collaborations
          </span>

          <h1 className="mt-6 font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold leading-[0.95] tracking-tight">
            <span className="block text-foreground">Hi, I'm</span>
            <span className="block text-gradient">Premchand Mahanta.</span>
          </h1>

          <p className="mt-6 font-mono text-base sm:text-lg md:text-xl text-foreground/85 min-h-[2.25rem]">
            <span className="text-primary">&gt;</span> {typed}
            <span className="ml-1 inline-block h-5 w-[2px] translate-y-1 bg-primary animate-blink" />
          </p>

          <p className="mt-6 max-w-2xl text-base md:text-lg text-foreground/75 leading-relaxed">
            {profile.intro}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Button variant="hero" size="lg" onClick={() => scrollTo("projects")}>
              View Projects <ArrowRight className="h-4 w-4" />
            </Button>
            <Button asChild variant="glass" size="lg">
              <a href={profile.resumeUrl} download>
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            </Button>
            <Button variant="soft" size="lg" onClick={() => scrollTo("contact")}>
              <Mail className="h-4 w-4" />
              Contact Me
            </Button>
          </div>

          <div className="mt-10 flex items-center gap-4">
            <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
              Find me on
            </span>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub"
              className="grid h-11 w-11 place-items-center rounded-full glass hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all hover:-translate-y-0.5"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn"
              className="grid h-11 w-11 place-items-center rounded-full glass hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all hover:-translate-y-0.5"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground"
        >
          <span className="text-[10px] font-mono uppercase tracking-[0.3em]">Scroll</span>
          <div className="h-10 w-[1px] bg-gradient-to-b from-primary to-transparent" />
        </motion.div>
      </div>
    </section>
  );
};
