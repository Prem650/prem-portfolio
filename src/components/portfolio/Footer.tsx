import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/portfolio";

export const Footer = () => (
  <footer className="relative border-t border-hairline">
    <div className="container-tight py-12 flex flex-col md:flex-row items-center justify-between gap-6">
      <div className="flex items-center gap-3">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-primary text-primary-foreground shadow-glow font-display font-semibold">
          P
        </span>
        <div>
          <p className="font-display font-semibold">{profile.name}</p>
          <p className="text-xs text-muted-foreground">
            Designed & built with care · © {new Date().getFullYear()}
          </p>
        </div>
      </div>

      <p className="text-sm text-muted-foreground italic text-center max-w-md">
        "Building intelligent, useful things — one project at a time."
      </p>

      <div className="flex items-center gap-2">
        <a
          href={`mailto:${profile.email}`}
          aria-label="Email"
          className="grid h-10 w-10 place-items-center rounded-full border border-hairline hover:bg-gradient-primary hover:text-primary-foreground hover:border-primary transition-all"
        >
          <Mail className="h-4 w-4" />
        </a>
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer noopener"
          aria-label="GitHub"
          className="grid h-10 w-10 place-items-center rounded-full border border-hairline hover:bg-gradient-primary hover:text-primary-foreground hover:border-primary transition-all"
        >
          <Github className="h-4 w-4" />
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer noopener"
          aria-label="LinkedIn"
          className="grid h-10 w-10 place-items-center rounded-full border border-hairline hover:bg-gradient-primary hover:text-primary-foreground hover:border-primary transition-all"
        >
          <Linkedin className="h-4 w-4" />
        </a>
      </div>
    </div>
  </footer>
);
