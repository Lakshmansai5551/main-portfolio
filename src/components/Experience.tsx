import { motion } from "framer-motion";
import { content } from "@/data/content";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

const Experience = () => {
  const exp = content.experience;
  return (
    <section id="experience" className="container py-20">
      <motion.h2 initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="font-display text-3xl font-semibold">
        Experience
      </motion.h2>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {exp.map((e) => (
          <motion.div key={e.company} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">{e.role} @ {e.company}</CardTitle>
                <p className="text-sm text-muted-foreground">{e.period}</p>
              </CardHeader>
              <CardContent className="space-y-2">
                {e.highlights.map((h) => (
                  <div key={h} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 size-4 text-primary" />
                    <span>{h}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
