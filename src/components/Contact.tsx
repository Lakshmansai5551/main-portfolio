import { useState } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import { content } from "@/data/content";
import { Github, Linkedin } from "lucide-react";

const Contact = () => {
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    if (!data.name || !data.email || !data.message) {
      toast({ title: "Please fill all fields" });
      return;
    }
    try {
      setLoading(true);
      // TODO: Connect to backend API to store message and email notification
      await new Promise((res) => setTimeout(res, 600));
      toast({ title: "Message sent", description: "Thanks! I'll get back to you soon." });
      form.reset();
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="container py-20">
      <motion.h2 initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="font-display text-3xl font-semibold">
        Contact
      </motion.h2>
      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <div className="text-muted-foreground space-y-3">
          <p>Email: <a className="story-link" href={`mailto:${content.contact.email}`}>{content.contact.email}</a></p>
          <p>Location: {content.contact.location}</p>
          <div className="flex gap-3 pt-2">
            <Button variant="outline" asChild className="hover-scale">
              <a href={content.contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
                <Linkedin className="mr-2 size-4" /> LinkedIn
              </a>
            </Button>
            <Button variant="outline" asChild className="hover-scale">
              <a href={content.contact.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
                <Github className="mr-2 size-4" /> GitHub
              </a>
            </Button>
          </div>
        </div>
        <form onSubmit={onSubmit} className="space-y-3">
          <div>
            <label className="text-sm">Name</label>
            <Input name="name" placeholder="Your name" />
          </div>
          <div>
            <label className="text-sm">Email</label>
            <Input type="email" name="email" placeholder="you@example.com" />
          </div>
          <div>
            <label className="text-sm">Message</label>
            <Textarea name="message" placeholder="Say hello..." rows={4} />
          </div>
          <Button type="submit" disabled={loading}>{loading ? "Sending..." : "Send Message"}</Button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
