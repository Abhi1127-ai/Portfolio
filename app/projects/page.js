import { db } from "@/lib/db";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";

export const metadata = { title: "Projects | Portfolio" };

export default async function ProjectsPage() {
  const projects = await db.getProjects();
  const featured = projects.filter((p) => p.featured).slice(0, 4);
  const toShow = featured.length > 0 ? featured : projects.slice(0, 4);

  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <SectionHeading eyebrow="Projects" title="My Projects" center />
      <p className="mt-4 text-center text-muted">
        <span className="text-accent font-bold">{projects.length}</span>{" "}
        total project{projects.length === 1 ? "" : "s"} completed
      </p>

      {toShow.length === 0 ? (
        <p className="mt-12 text-center text-muted">
          Projects haven&apos;t been added yet.
        </p>
      ) : (
        <div className="mt-12 grid sm:grid-cols-2 gap-6">
          {toShow.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </section>
  );
}
