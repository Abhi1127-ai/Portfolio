import Image from "next/image";
import { db } from "@/lib/db";
import SectionHeading from "@/components/SectionHeading";

export const metadata = { title: "About | Portfolio" };

function Row({ label, value }) {
  return (
    <div className="flex gap-3 py-2 border-b border-border/70 text-sm">
      <span className="w-32 shrink-0 font-semibold text-white">{label}</span>
      <span className="text-muted">{value || "—"}</span>
    </div>
  );
}

export default async function AboutPage() {
  const profile = await db.getProfile();
  const projects = await db.getProjects();
  const resume = await db.getResume();

  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <SectionHeading eyebrow="About" title="About Me" />

      <div className="mt-12 grid md:grid-cols-2 gap-12 items-start">
        <div className="relative w-full aspect-[4/5] max-w-sm">
          {profile.photo ? (
            <Image
              src={profile.photo}
              alt={profile.name}
              fill
              className="object-cover rounded-2xl"
            />
          ) : (
            <div className="absolute inset-0 rounded-2xl border border-dashed border-white/20 flex items-center justify-center text-muted text-sm text-center p-6">
              Add your photo from the admin panel
            </div>
          )}
        </div>

        <div>
          <p className="text-muted leading-relaxed">
            {profile.bio || "Add a short bio from the admin panel."}
          </p>

          <div className="mt-8">
            <Row label="Name" value={profile.name} />
            <Row label="Date of birth" value={profile.dob} />
            <Row label="Address" value={profile.address} />
            <Row label="Zip code" value={profile.zip} />
            <Row label="Email" value={profile.email} />
            <Row label="Phone" value={profile.phone} />
          </div>

          <p className="mt-8">
            <span className="text-accent text-2xl font-extrabold">
              {projects.length}
            </span>{" "}
            <span className="text-white/90">Project{projects.length === 1 ? "" : "s"} complete</span>
          </p>

          {resume.fileName ? (
            <a
              href={`/api/resume?file=1&download=1`}
              className="inline-block mt-6 px-6 py-3 rounded-full bg-accent text-bg font-semibold hover:bg-accent-dark transition-colors"
            >
              Download CV
            </a>
          ) : (
            <p className="mt-6 text-sm text-muted">Resume not uploaded yet.</p>
          )}
        </div>
      </div>
    </section>
  );
}
