import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { content } from "@/data/content";

const About = () => {
  const { about } = content;
  return (
    <section id="about" className="container py-20">
      <motion.h2 initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="font-display text-3xl font-semibold">
        About Me
      </motion.h2>
      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-muted-foreground space-y-3">
          <p>
            From <strong className="text-foreground">{about.from}</strong>
          </p>
          <p>
            {about.education.degree}, {about.education.college} ({about.education.years}) — CGPA: {about.education.cgpa}
          </p>
          <p className="text-sm">Interpersonal: {about.interpersonal.join(", ")}</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h3 className="text-sm font-medium text-muted-foreground">Skills</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {about.skills.map((s) => (
              <Badge key={s} variant="secondary">{s}</Badge>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
