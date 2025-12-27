import { motion } from "framer-motion";
import { ArrowDown, ArrowUp, ExternalLink, Github } from "lucide-react";
import { Button } from "../ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";

type Project = {
  title: string;
  description: string;
  image: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
};

const projects: Project[] = [
  {
    title: "Hybrid RAG System",
    description:
      "A hybrid Retrieval-Augmented Generation system combining vector search with structured knowledge for more accurate responses.",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
    tags: ["RAG", "LLMs", "NLP", "Python"],
    githubUrl: "https://github.com/vasundhra01/Hybrid-RAG.git",
  },
  {
    title: "CPU Scheduling Algorithm Simulator",
    description:
      "Interactive simulation of CPU scheduling algorithms (FCFS, SJF, Round Robin, Priority) with visual performance metrics.",
    image:
      "https://miro.medium.com/1*oxYIOqinHtuExgKsxlHm3A.jpeg",
    tags: ["OS", "JavaScript", "Algorithms", "Simulation"],
    githubUrl:
      "https://github.com/vasundhra01/CPU-Scheduling-Algorithm-Simulator.git",
  },
  {
    title: "Accessibility AI",
    description:
      "AI tool focused on enhancing accessibility across digital platforms by assisting users with disabilities.",
    image:
      "https://www.tpgi.com/wp-content/uploads/ai.jpg",
    tags: ["AI", "Accessibility", "Machine Learning", "Python"],
    githubUrl: "https://github.com/vasundhra01/AcessibilityAI.git",
  },
  {
    title: "Movie Recommendation System",
    description:
      "A system recommending movies based on user preference using collaborative filtering and content-based techniques.",
    image:
      "https://img.freepik.com/free-photo/assortment-cinema-elements-red-background-with-copy-space_23-2148457848.jpg?semt=ais_hybrid&w=740&q=80",
    tags: ["Machine Learning", "Recommender Systems", "Data Science"],
    githubUrl: "https://github.com/vasundhra01/DBMS-Project.git",
  },
];

export default function Projects() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="projects"
      className="relative min-h-screen w-full bg-black flex items-center justify-center py-20 px-4 md:px-8"
    >
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
            Projects
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 right-8 flex flex-col gap-4">
        <Button
          onClick={() => scrollToSection("skills")}
          variant="ghost"
          size="icon"
          className="rounded-full bg-black/50 backdrop-blur-sm border border-white/10"
        >
          <ArrowUp className="h-6 w-6" />
        </Button>
        <Button
          onClick={() => scrollToSection("Education")}
          variant="ghost"
          size="icon"
          className="rounded-full bg-black/50 backdrop-blur-sm border border-white/10"
        >
          <ArrowDown className="h-6 w-6" />
        </Button>
      </div>
    </section>
  );
}

interface ProjectCardProps {
  project: Project;
  index: number;
}

function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1 * index }}
      viewport={{ once: true }}
    >
      <Card className="overflow-hidden bg-gray-900/50 backdrop-blur-sm border border-white/5 text-white h-full flex flex-col">
        <div className="relative aspect-video overflow-hidden">
          <motion.div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${project.image})` }}
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.5 }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent opacity-60" />
        </div>

        <CardHeader>
          <CardTitle>{project.title}</CardTitle>
          <div className="flex flex-wrap gap-2 mt-2">
            {project.tags.map((tag, i) => (
              <span
                key={i}
                className="text-xs px-2 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30"
              >
                {tag}
              </span>
            ))}
          </div>
        </CardHeader>

        <CardContent>
          <CardDescription className="text-gray-300">
            {project.description}
          </CardDescription>
        </CardContent>

        <CardFooter className="mt-auto">
          <div className="flex gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="outline"
                  size="sm"
                  className="border-indigo-500/50 text-indigo-300 hover:bg-indigo-500/10 flex items-center gap-2"
                >
                  <Github className="h-4 w-4" />
                  Code
                </Button>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="sm"
                  className="bg-gradient-to-r from-indigo-500 to-indigo-700 flex items-center gap-2"
                >
                  <ExternalLink className="h-4 w-4" />
                  View
                </Button>
              </a>
            )}
          </div>
        </CardFooter>
      </Card>
    </motion.div>
  );
}


