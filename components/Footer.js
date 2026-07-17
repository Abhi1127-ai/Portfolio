import Link from "next/link";

export default function Footer({ profile }) {
  return (
    <footer className="border-t border-border mt-24">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted">
        <p>
          &copy; {new Date().getFullYear()} {profile?.name || "Portfolio"}.
          All rights reserved.
        </p>
        <div className="flex items-center gap-5">
          {profile?.github && (
            <Link
              href={profile.github}
              target="_blank"
              className="hover:text-accent transition-colors"
            >
              GitHub
            </Link>
          )}
          {profile?.linkedin && (
            <Link
              href={profile.linkedin}
              target="_blank"
              className="hover:text-accent transition-colors"
            >
              LinkedIn
            </Link>
          )}
          <Link href="/contact" className="hover:text-accent transition-colors">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
