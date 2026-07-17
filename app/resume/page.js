import { db } from "@/lib/db";
import SectionHeading from "@/components/SectionHeading";

export const metadata = { title: "Resume | Portfolio" };

export default async function ResumePage() {
  const resume = await db.getResume();

  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <SectionHeading eyebrow="Resume" title="My Resume" center />

      <div className="mt-12 flex flex-col items-center">
        {resume.fileName ? (
          <>
            <a
              href="/api/resume?file=1&download=1"
              className="px-6 py-3 rounded-full bg-accent text-bg font-semibold hover:bg-accent-dark transition-colors mb-8"
            >
              Download Resume
            </a>
            <div className="w-full max-w-3xl aspect-[3/4] rounded-2xl overflow-hidden border border-border bg-surface">
              <iframe
                src={`/api/resume?file=1#view=fitH`}
                title="Resume preview"
                className="w-full h-full"
              />
            </div>
          </>
        ) : (
          <p className="text-muted">Resume hasn&apos;t been uploaded yet. Check back soon.</p>
        )}
      </div>
    </section>
  );
}
