import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ExternalLink, Github, FlaskConical, Atom, BookOpen, TrendingUp, Calculator, ArrowRight, ChefHat, LucideIcon } from "lucide-react";

const featuredProjects = [
  {
    title: "Materials Kitchen",
    description:
      "AI agents that run materials simulations on a real cluster, and a loop that improves them from their own mistakes.",
    tags: ["AI Agents", "DFT", "Molecular Dynamics"],
    github: "https://github.com/RuihaoQiu/materials-kitchen",
    demo: "https://ruihaoqiu.github.io/materials-kitchen/",
    icon: ChefHat,
  },
  {
    title: "FiberX",
    description:
      "Lab software for fiber-optic biosensors: eight spectrometers read in parallel, every absorption dip tracked live, and a 96-well binding assay run from one recipe.",
    tags: ["Python", "PyQt6", "Spectrum Analysis"],
    github: "https://github.com/RuihaoQiu/FiberX",
    demo: "https://ruihaoqiu.github.io/FiberX/",
    icon: FlaskConical,
  },
];

const projects: { title: string; description: string; tags: string[]; github: string; demo: string; icon: LucideIcon }[] = [
  {
    title: "Auto Report Agents",
    description:
      "Conversational AI agent for generating and reviewing accounting reports — upload Excel data, generate Word reports from templates, and ask questions about results.",
    tags: ["Agentic AI", "LLM", "Python"],
    github: "https://github.com/RuihaoQiu/auto-report-agents",
    demo: "/#/auto-report",
    icon: Calculator,
  },
  {
    title: "ML for Material Science",
    description:
      "ML models for classification and physical property prediction trained on 10,000+ materials. Simulated electronic structures across 50+ nanomaterials using first-principles optimization on distributed HPC clusters.",
    tags: ["Graph Neural Networks", "DFT", "PyTorch"],
    github: "https://github.com/RuihaoQiu/Machine-learning-on-materials-research",
    demo: "/#/ml-materials",
    icon: Atom,
  },
  {
    title: "LiveProjects — Manning Publications",
    description:
      "A Python tutorial published by Manning covering four real-world NLP projects — from data pipelines to text classification and information extraction.",
    tags: ["Python", "NLP", "Tutorial"],
    github: "",
    demo: "/#/live-projects",
    icon: BookOpen,
  },
  {
    title: "Labor Cost Prediction",
    description:
      "End-to-end deep learning model predicting and planning labor budgets for 5,000+ employees. Reduced labor planning costs by 50% with automated cross-departmental data acquisition and analysis.",
    tags: ["Deep Learning", "Forecasting", "Time Series"],
    github: "",
    demo: "#",
    icon: TrendingUp,
  },
];

const previousProducts = [
  {
    title: "Strategic Workforce Planning",
    description: "Integrated platform uniting workforce insights with global labor market intelligence.",
    tags: ["LLM", "Workforce Planning"],
  },
  {
    title: "AI for Jobs & Profiles",
    description: "LLM-based extraction turning unstructured job posts into clean, structured data at scale.",
    tags: ["LLM", "NLP"],
  },
  {
    title: "SmartData / SmartPeople / SmartPlan",
    description: "Search, recommender systems, and agentic AI workflows for labor market intelligence.",
    tags: ["Agentic AI", "Recommender Systems"],
  },
];

function ProjectCard({ project }: { project: typeof projects[0] }) {
  const link = project.demo !== "#" ? project.demo : project.github;
  return (
    <Card className="relative flex flex-col transition-all hover:shadow-md hover:border-primary cursor-pointer">
      {link && (
        <a
          href={link}
          {...(!link.startsWith("/#/") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="absolute inset-0 z-0"
          aria-label={project.title}
        />
      )}
      <CardHeader>
        <project.icon className="h-8 w-8 text-primary mb-2" />
        <CardTitle className="text-xl">{project.title}</CardTitle>
        <div className="flex flex-wrap gap-2 pt-1">
          {project.tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
      </CardHeader>
      <CardContent className="flex flex-col flex-1 justify-between gap-4">
        <CardDescription className="text-sm leading-relaxed">
          {project.description}
        </CardDescription>
        <div className="relative z-10 flex gap-2">
          {project.github && (
            <Button variant="outline" size="sm" asChild>
              <a href={project.github} target="_blank" rel="noopener noreferrer">
                <Github className="mr-1.5 h-3.5 w-3.5" />
                Code
              </a>
            </Button>
          )}
          {project.demo !== "#" && (
            <Button size="sm" asChild>
              {project.demo.startsWith("/#/") ? (
                <a href={project.demo}>Details</a>
              ) : (
                <a href={project.demo} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-1.5 h-3.5 w-3.5" />
                  Demo
                </a>
              )}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl tracking-tight mb-4">Products & Projects</h2>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
            From scientific research to large-scale production — bridging ideas and real-world impact.
          </p>
        </div>
        <div className="max-w-6xl mx-auto space-y-16">
          {/* Current Work */}
          <div>
            <h3 className="text-xl font-semibold mb-6 pb-2 border-b">Current Work</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProjects.map((project) => (
                <ProjectCard key={project.title} project={project} />
              ))}
            </div>
          </div>

          {/* Research & Projects */}
          <div>
            <h3 className="text-xl font-semibold mb-6 pb-2 border-b">Research & Projects</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <ProjectCard key={project.title} project={project} />
              ))}
            </div>
          </div>

          {/* Previous Products */}
          <div>
            <h3 className="text-xl font-semibold mb-6 pb-2 border-b">Previous Products — TalentNeuron</h3>
            <div className="max-w-3xl space-y-3">
              {previousProducts.map((product) => (
                <div
                  key={product.title}
                  className="flex items-center justify-between gap-6 border rounded-xl px-6 py-4"
                >
                  <div className="min-w-0 flex-1">
                    <div className="font-medium text-base leading-snug">{product.title}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{product.description}</div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {product.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
