import { motion } from "framer-motion";
import Contact from "@/components/Contact";
import Layout from "@/components/Layout";

const ContactPage = () => {
  return (
    <Layout>
      <main className="container py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="font-display text-4xl font-bold mb-8">Get In Touch</h1>
          <p className="text-muted-foreground mb-12 text-lg">
            I'm always open to discussing new opportunities, collaborations, or just having a chat about technology.
          </p>
          <Contact />
        </motion.div>
      </main>
    </Layout>
  );
};

export default ContactPage;