import { motion } from "framer-motion";
import { content } from "@/data/content";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Github, ExternalLink } from "lucide-react";

const Projects = () => {
  const { projects } = content;
  return (
    <section id="projects" className="container py-20">
      <motion.h2 initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="font-display text-3xl font-semibold">
        Projects
      </motion.h2>
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        {projects.map((p) => (
          <motion.div key={p.title} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <Card className="h-full flex flex-col">
              <CardHeader>
                <CardTitle>{p.title}</CardTitle>
                <p className="text-sm text-muted-foreground">{p.description}</p>
              </CardHeader>
              <CardContent className="grow">
                <ul className="list-disc ml-5 text-sm text-muted-foreground space-y-1">
                  {p.features.map((f) => <li key={f}>{f}</li>)}
                </ul>
                <div className="mt-3 text-xs text-muted-foreground">Tech: {p.tech.join(", ")}</div>
              </CardContent>
              <CardFooter className="flex gap-3">
                <Button variant="outline" asChild>
                  <a href={p.github ?? '#'} aria-disabled={!p.github} className={!p.github ? 'pointer-events-none opacity-60' : ''}>
                    <Github /> GitHub
                  </a>
                </Button>
                <Button variant="default" asChild>
                  <a href={p.demo ?? '#'} aria-disabled={!p.demo} className={!p.demo ? 'pointer-events-none opacity-60' : ''}>
                    <ExternalLink /> Live Demo
                  </a>
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
