import Image from "next/image";
import { db } from "@/lib/db";
import SectionHeading from "@/components/SectionHeading";

export const metadata = { title: "Achievements | Portfolio" };

export default async function AchievementsPage() {
  const achievements = await db.getAchievements();

  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <SectionHeading eyebrow="Achievements" title="My Achievements" center />

      {achievements.length === 0 ? (
        <p className="mt-12 text-center text-muted">
          Achievements haven&apos;t been added yet.
        </p>
      ) : (
        <div className="mt-12 grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {achievements.map((a) => (
            <div
              key={a.id}
              className="rounded-2xl overflow-hidden bg-surface border border-border"
            >
              <div className="relative w-full aspect-video bg-surface-2">
                <Image src={a.image} alt={a.title} fill className="object-cover" />
              </div>
              <div className="p-4">
                {a.title && <h3 className="font-bold text-white">{a.title}</h3>}
                {a.description && (
                  <p className="mt-1 text-sm text-muted">{a.description}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
