import { ProjectCard } from "./ProjectCard.tsx";
import { PROJECTS } from "@/data/project.ts";
import { SEOHead } from "@/components/seo-head";

export default function HomePage() {
  return (
    <>
      <SEOHead
        title="Davit Goglidze"
        description="Schwifter's personal site — software engineering projects, learning resources, articles, music, and more."
        path="/"
      />

      <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
        <div className="flex flex-col items-center justify-center bg-muted/50 min-h-[calc(75vh-4rem-0.5rem)] rounded-xl p-6 pt-4">
          <img
            className="h-64 w-64 rounded-full"
            src="/alien-300-300.jpg"
            alt="Alien Avatar"
            width={300}
            height={300}
            fetchPriority="high"
          />
          <p className="font-medium mt-4">I'm Schwifter</p>
          <p className="font-medium mt-4">Software Engineer</p>
        </div>

        <div className="bg-muted/50 flex-1 rounded-xl p-6 pt-4">
          <h1 className="text-2xl font-medium mb-4">Projects</h1>
          <div className="grid auto-rows-min gap-4 grid-cols-[repeat(auto-fill,minmax(min(100%,17rem),1fr))]">
            {PROJECTS.map((project) => (
              <ProjectCard key={project.id} project={project} />
            )).reverse()}
          </div>
        </div>
      </div>
    </>
  );
}
