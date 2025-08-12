import { motion } from "framer-motion";
import { content } from "@/data/content";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Achievements = () => {
  const { achievements } = content;
  return (
    <section id="achievements" className="container py-20">
      <motion.h2 initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="font-display text-3xl font-semibold">
        Achievements & Certifications
      </motion.h2>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Highlights</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc ml-5 text-sm text-muted-foreground space-y-1">
              {achievements.highlights.map((a) => <li key={a}>{a}</li>)}
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Certifications</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc ml-5 text-sm text-muted-foreground space-y-1">
              {achievements.certifications.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Achievements;
