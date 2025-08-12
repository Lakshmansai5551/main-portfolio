import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero-tech.jpg";

const Hero = () => {
  return (
    <section id="home" className="relative overflow-hidden">
      <img
        src={heroImg}
        alt="Abstract tech background in blue tones"
        className="absolute inset-0 h-full w-full object-cover opacity-30 pointer-events-none select-none"
        loading="lazy"
      />
      <div className="relative container min-h-[70vh] flex items-center py-20">
        <div className="mx-auto max-w-3xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-sm tracking-wide text-muted-foreground"
          >
            Aspiring Software Developer | Full Stack Enthusiast
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="mt-3 font-display text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-[hsl(var(--primary)/0.8)] bg-clip-text text-transparent"
          >
            Lakshman Sai Elisetty
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mt-4 text-lg text-muted-foreground"
          >
            Building thoughtful, performant web experiences with modern tools and clean code.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="mt-8 flex items-center justify-center gap-4"
          >
            <a href="#projects">
              <Button variant="hero" size="lg" className="hover-scale">View Projects</Button>
            </a>
            <a href="#contact">
              <Button variant="outline" size="lg" className="hover-scale">Contact Me</Button>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
