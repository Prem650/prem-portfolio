import { useState } from "react";
import { motion } from "framer-motion";
import { z } from "zod";
import { Download, Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import { profile } from "@/data/portfolio";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  message: z.string().trim().min(10, "Message should be at least 10 characters").max(1000),
});

export const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = contactSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((i) => {
        if (i.path[0]) fieldErrors[i.path[0] as string] = i.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("https://formsubmit.co/ajax/premchandmahanta2341@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: result.data.name,
          email: result.data.email,
          message: result.data.message,
        }),
      });

      if (response.ok) {
        toast({ title: "Message sent!", description: "Thanks for reaching out! I'll get back to you soon." });
        setForm({ name: "", email: "", message: "" });
      } else {
        throw new Error("Failed to send message");
      }
    } catch (error) {
      toast({ title: "Error", description: "Failed to send message. Please try again later.", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-pad relative">
      <div className="absolute inset-x-0 bottom-0 -z-10 h-[30rem] bg-gradient-glow opacity-60" />
      <div className="container-tight">
        <SectionHeading
          eyebrow="Get in touch"
          title="Let's build something great."
          description="Have a role, a project idea, or just want to say hi? Drop a message — I usually reply within a day."
        />

        <div className="grid lg:grid-cols-5 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-4"
          >
            <a
              href={`mailto:${profile.email}`}
              className="group flex items-start gap-4 rounded-2xl border border-hairline bg-gradient-card p-5 hover:border-primary/40 hover:-translate-y-0.5 transition-all"
            >
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-secondary text-primary group-hover:bg-gradient-primary group-hover:text-primary-foreground group-hover:shadow-glow transition-all">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Email</p>
                <p className="mt-1 text-sm font-medium break-all">{profile.email}</p>
              </div>
            </a>

            <a
              href={`tel:${profile.phone.replace(/\s/g, "")}`}
              className="group flex items-start gap-4 rounded-2xl border border-hairline bg-gradient-card p-5 hover:border-primary/40 hover:-translate-y-0.5 transition-all"
            >
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-secondary text-primary group-hover:bg-gradient-primary group-hover:text-primary-foreground group-hover:shadow-glow transition-all">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Phone</p>
                <p className="mt-1 text-sm font-medium">{profile.phone}</p>
              </div>
            </a>

            <div className="flex items-start gap-4 rounded-2xl border border-hairline bg-gradient-card p-5">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-secondary text-primary">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Location</p>
                <p className="mt-1 text-sm font-medium">{profile.location}</p>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="GitHub"
                className="flex-1 grid place-items-center h-12 rounded-2xl border border-hairline bg-gradient-card hover:bg-gradient-primary hover:text-primary-foreground hover:border-primary hover:shadow-glow transition-all"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="LinkedIn"
                className="flex-1 grid place-items-center h-12 rounded-2xl border border-hairline bg-gradient-card hover:bg-gradient-primary hover:text-primary-foreground hover:border-primary hover:shadow-glow transition-all"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <Button asChild variant="hero" className="flex-1 h-12">
                <a href={profile.resumeUrl} download>
                  <Download className="h-4 w-4" />
                  Resume
                </a>
              </Button>
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-3 rounded-3xl border border-hairline bg-gradient-card p-7 md:p-9 shadow-soft space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="Your full name"
                  maxLength={100}
                  className="h-12 rounded-xl bg-background/60"
                />
                {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  placeholder="you@example.com"
                  maxLength={255}
                  className="h-12 rounded-xl bg-background/60"
                />
                {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                placeholder="Tell me about your project, role or idea…"
                maxLength={1000}
                rows={6}
                className="rounded-xl bg-background/60 resize-none"
              />
              {errors.message && <p className="text-xs text-destructive">{errors.message}</p>}
            </div>
            <div className="flex items-center justify-between pt-2">
              <p className="text-xs text-muted-foreground">
                Or email me directly at{" "}
                <a href={`mailto:${profile.email}`} className="text-primary hover:underline">
                  {profile.email}
                </a>
              </p>
              <Button type="submit" variant="hero" size="lg" disabled={isSubmitting}>
                {isSubmitting ? "Sending..." : "Send Message"}
                {!isSubmitting && <Send className="h-4 w-4" />}
              </Button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
};
