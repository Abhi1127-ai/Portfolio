import { db } from "@/lib/db";
import SectionHeading from "@/components/SectionHeading";

export const metadata = { title: "Contact | Portfolio" };

function ContactCard({ label, value, href }) {
  if (!value) return null;
  return (
    <a
      href={href}
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel="noopener noreferrer"
      className="block rounded-2xl border border-border bg-surface p-6 hover:border-accent/60 transition-colors"
    >
      <p className="text-xs uppercase tracking-wide text-accent font-semibold mb-2">
        {label}
      </p>
      <p className="text-white font-medium break-words">{value}</p>
    </a>
  );
}

export default async function ContactPage() {
  const profile = await db.getProfile();

  return (
    <section className="max-w-4xl mx-auto px-6 py-16">
      <SectionHeading eyebrow="Contact" title="Get In Touch" center />

      <div className="mt-12 grid sm:grid-cols-2 gap-6">
        <ContactCard label="Phone" value={profile.phone} href={`tel:${profile.phone}`} />
        <ContactCard label="Email" value={profile.email} href={`mailto:${profile.email}`} />
        <ContactCard label="LinkedIn" value={profile.linkedin} href={profile.linkedin} />
        <ContactCard label="GitHub" value={profile.github} href={profile.github} />
      </div>

      {!profile.phone && !profile.email && !profile.linkedin && !profile.github && (
        <p className="mt-8 text-center text-muted">
          Contact details haven&apos;t been added yet.
        </p>
      )}
    </section>
  );
}
