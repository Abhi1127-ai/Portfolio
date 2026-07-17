import { db } from "@/lib/db";
import SectionHeading from "@/components/SectionHeading";
import SkillBar from "@/components/SkillBar";

export const metadata = { title: "Skills | Portfolio" };

export default async function SkillsPage() {
  const skills = await db.getSkills();

  const categories = skills.reduce((acc, skill) => {
    const rawLabel = (skill.category || "General").trim() || "General";
    const key = rawLabel.toLowerCase();
    if (!acc[key]) {
      acc[key] = { label: rawLabel, items: [] };
    }
    acc[key].items.push(skill);
    return acc;
  }, {});

  const categoryKeys = Object.keys(categories);

  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <SectionHeading eyebrow="Skills" title="My Skills" center />

      {skills.length === 0 ? (
        <p className="mt-12 text-center text-muted">
          Skills haven&apos;t been added yet.
        </p>
      ) : (
        <div className="mt-12 grid md:grid-cols-2 gap-x-16 gap-y-10">
          {categoryKeys.map((key) => (
            <div key={key}>
              <h3 className="text-accent text-sm font-semibold uppercase tracking-wide mb-4">
                {categories[key].label}
              </h3>
              {categories[key].items.map((skill) => (
                <SkillBar key={skill.id} name={skill.name} percent={skill.percent} />
              ))}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
