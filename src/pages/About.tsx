import { motion } from "framer-motion";
import { content } from "@/data/content";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Layout from "@/components/Layout";

const About = () => {
  const { about } = content;
  
  return (
    <Layout>
      <main className="container py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="font-display text-4xl font-bold mb-8">About Me</h1>
          
          <div className="grid gap-8 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Background</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  I'm a passionate Computer Science Engineering student from {about.from}, 
                  currently pursuing my B.Tech at {about.education.college}. With a strong 
                  academic record (CGPA: {about.education.cgpa}), I'm dedicated to building 
                  innovative solutions and expanding my technical expertise.
                </p>
                <p className="text-muted-foreground">
                  My journey in technology spans from full-stack development to artificial 
                  intelligence, with hands-on experience in building real-world applications 
                  that solve practical problems.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Education</CardTitle>
              </CardHeader>
              <CardContent>
                <h3 className="font-semibold">{about.education.degree}</h3>
                <p className="text-muted-foreground">{about.education.college}</p>
                <p className="text-muted-foreground">{about.education.years}</p>
                <p className="text-sm text-primary font-medium mt-2">CGPA: {about.education.cgpa}</p>
              </CardContent>
            </Card>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Technical Skills</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {about.skills.map((skill) => (
                    <Badge key={skill} variant="secondary">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Interpersonal Skills</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {about.interpersonal.map((skill) => (
                    <Badge key={skill} variant="outline">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </main>
    </Layout>
  );
};

export default About;