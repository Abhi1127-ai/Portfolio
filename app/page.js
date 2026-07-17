import Image from "next/image";
import Link from "next/link";
import { db } from "@/lib/db";

export default async function HomePage() {
  const profile = await db.getProfile();

  return (
    <section className="max-w-6xl mx-auto px-6 py-16 md:py-24">
      <div className="grid md:grid-cols-2 items-center gap-12">
        <div>
          <p className="section-eyebrow mb-4">Hello!</p>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-white">
            I&apos;m <span className="text-accent">{profile.name || "Your Name"}</span>
          </h1>
          <p className="mt-4 text-xl md:text-2xl text-white/80 font-medium">
            {profile.homeTagline || "Full Stack Developer"}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="px-6 py-3 rounded-full bg-accent text-bg font-semibold hover:bg-accent-dark transition-colors"
            >
              Hire Me
            </Link>
            <Link
              href="/projects"
              className="px-6 py-3 rounded-full border border-white/30 text-white font-semibold hover:border-accent hover:text-accent transition-colors"
            >
              My Works
            </Link>
          </div>
        </div>

        <div className="relative w-full aspect-square max-w-md mx-auto">
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-accent/20 to-transparent" />
          {profile.photo ? (
            <Image
              src={profile.photo}
              alt={profile.name}
              fill
              className="object-cover rounded-3xl"
              priority
            />
          ) : (
            <div className="absolute inset-0 rounded-3xl border border-dashed border-white/20 flex items-center justify-center text-muted text-sm text-center p-6">
              Add your photo from the admin panel
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
