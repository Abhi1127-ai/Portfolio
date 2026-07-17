import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const projects = await db.getProjects();
  const project = projects.find((p) => p.id === id);
  return { title: project ? `${project.title} | Projects` : "Project | Portfolio" };
}

export default async function ProjectDetailPage({ params }) {
  const { id } = await params;
  const projects = await db.getProjects();
  const project = projects.find((p) => p.id === id);

  if (!project) notFound();

  return (
    <section className="max-w-4xl mx-auto px-6 py-16">
      <Link href="/projects" className="text-sm text-muted hover:text-accent">
        &larr; Back to Projects
      </Link>

      <div className="relative w-full aspect-video mt-6 rounded-2xl overflow-hidden bg-surface border border-border">
        {project.image ? (
          <Image src={project.image} alt={project.title} fill className="object-cover" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-muted text-sm">
            No image
          </div>
        )}
      </div>

      <h1 className="mt-8 text-3xl md:text-4xl font-extrabold text-white">
        {project.title}
      </h1>

      <p className="mt-4 text-muted leading-relaxed">{project.fullDescription}</p>

      {project.features?.length > 0 && (
        <div className="mt-8">
          <h2 className="text-lg font-bold text-white mb-3">Features</h2>
          <ul className="space-y-2">
            {project.features.map((feature, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-white/80">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                {feature}
              </li>
            ))}
          </ul>
        </div>
      )}

      {project.link && (
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-10 px-6 py-3 rounded-full bg-accent text-bg font-semibold hover:bg-accent-dark transition-colors"
        >
          View Project
        </a>
      )}
    </section>
  );
}
