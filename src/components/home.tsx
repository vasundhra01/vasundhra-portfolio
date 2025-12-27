import { useEffect } from "react";
import Layout from "./layout/Layout";
import Hero from "./hero/Hero";
import About from "./about/About";
import Skills from "./skills/Skills";
import Projects from "./projects/Projects";
import Education from "./education/Education";
import Contact from "./contact/Contact";
import { motion } from "framer-motion";

function Home() {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    return () => {
      document.documentElement.style.scrollBehavior = "auto";
    };
  }, []);

  return (
    <Layout>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="text-white min-h-screen"
      >
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </motion.div>
    </Layout>
  );
}

export default Home;

