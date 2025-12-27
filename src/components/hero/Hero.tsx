import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail, ExternalLink } from "lucide-react";
import { Button } from "../ui/button";

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative h-screen w-full overflow-hidden bg-black flex items-center justify-center"
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <motion.div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, #111111 0%, #000000 100%)",
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        />
        <ParticleBackground />
        <WavyBackground />
      </div>

      {/* Content */}
      <div className="z-10 container mx-auto px-4 flex flex-col md:flex-row items-center justify-between">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="md:w-1/2 md:pr-8 mb-10 md:mb-0"
        >
          <motion.div
            className="inline-block mb-2 px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-300 text-sm font-medium"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Full Stack Developer
          </motion.div>

          <motion.h1
            className="text-5xl md:text-7xl font-bold mb-4 leading-tight"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <span className="block">Hello, I'm</span>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
              Vasundhra
            </span>
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl text-gray-300 mb-8 max-w-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            I am a computer science student and developer with experience in system-level problem solving, full-stack development, and applied software design.
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <Button
              onClick={() => scrollToSection("projects")}
              className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-8 py-6 text-lg flex items-center gap-2"
            >
              View My Work <ExternalLink className="h-4 w-4" />
            </Button>

            <Button
              onClick={() => scrollToSection("contact")}
              variant="outline"
              className="border-indigo-500/50 text-indigo-300 px-8 py-6 text-lg flex items-center gap-2"
            >
              Contact Me <Mail className="h-4 w-4" />
            </Button>
          </motion.div>

          {/* Socials */}
          <motion.div
            className="flex gap-4 mt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <a
              href="https://github.com/vasundhra01"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-gray-800/50 flex items-center justify-center hover:bg-indigo-500/20 border border-white/5"
            >
              <Github className="h-5 w-5" />
            </a>

            <a
              href="https://www.linkedin.com/in/vasundhra01/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-gray-800/50 flex items-center justify-center hover:bg-indigo-500/20 border border-white/5"
            >
              <Linkedin className="h-5 w-5" />
            </a>

            <a
              href="mailto:sharmavasundhra2045@gmail.com"
              className="w-10 h-10 rounded-full bg-gray-800/50 flex items-center justify-center hover:bg-indigo-500/20 border border-white/5"
            >
              <Mail className="h-5 w-5" />
            </a>
          </motion.div>
        </motion.div>

        {/* Right */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="md:w-1/2 flex justify-center"
        >
          <div className="relative">
            <motion.div
              className="absolute -inset-4 rounded-full border-2 border-indigo-500/20"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <motion.div
              className="absolute -inset-8 rounded-full border-2 border-purple-500/20"
              animate={{ scale: [1.05, 1, 1.05] }}
              transition={{ duration: 4, repeat: Infinity }}
            />

            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 blur-xl opacity-20" />

            <motion.div
              className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border border-white/10 relative z-10"
              whileHover={{ scale: 1.03 }}
            >
              <img
                src="/imggggg.jpg"
                alt="Vasundhra profile"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Arrow */}
      <div className="absolute bottom-8 right-8">
        <Button
          onClick={() => scrollToSection("about")}
          variant="ghost"
          size="icon"
          className="rounded-full bg-black/50 border border-white/10"
        >
          <ArrowDown className="h-6 w-6" />
        </Button>
      </div>
    </section>
  );
}

/* Background helpers unchanged */

function ParticleBackground() {
  const particles = Array.from({ length: 50 }).map((_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    duration: Math.random() * 20 + 10,
  }));

  return (
    <div className="absolute inset-0">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-white opacity-20"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
          }}
          animate={{ opacity: [0, 0.5, 0], scale: [0, 1, 0] }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

function WavyBackground() {
  return (
    <motion.div className="absolute inset-0 opacity-30">
      {/* unchanged SVG */}
    </motion.div>
  );
}

