import Image from "next/image";
import Link from "next/link";

export default function ProjectCard({ project }) {
  return (
    <Link
      href={`/projects/${project.id}`}
      className="group block rounded-2xl overflow-hidden bg-surface border border-border hover:border-accent/60 transition-colors"
    >
      <div className="relative w-full aspect-video bg-surface-2">
        {project.image ? (
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-muted text-sm">
            No image
          </div>
        )}
      </div>
      <div className="p-5">
        <h3 className="text-lg font-bold text-white group-hover:text-accent transition-colors">
          {project.title}
        </h3>
        <p className="mt-2 text-sm text-muted line-clamp-2">
          {project.shortDescription}
        </p>
      </div>
    </Link>
  );
}
