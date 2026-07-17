"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ProfileTab from "./ProfileTab";
import ResumeTab from "./ResumeTab";
import SkillsTab from "./SkillsTab";
import ProjectsTab from "./ProjectsTab";
import AchievementsTab from "./AchievementsTab";

const TABS = ["Profile", "Resume", "Skills", "Projects", "Achievements"];

export default function AdminDashboard({
  initialProfile,
  initialResume,
  initialSkills,
  initialProjects,
  initialAchievements,
}) {
  const [tab, setTab] = useState("Profile");
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <section className="max-w-5xl mx-auto px-6 py-16">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-extrabold text-white">Admin Dashboard</h1>
        <button
          onClick={handleLogout}
          className="text-sm text-muted hover:text-accent transition-colors"
        >
          Log out
        </button>
      </div>

      <div className="flex gap-2 flex-wrap border-b border-border mb-8">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2.5 text-sm font-semibold border-b-2 -mb-px transition-colors ${
              tab === t
                ? "border-accent text-accent"
                : "border-transparent text-muted hover:text-white"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "Profile" && <ProfileTab initialProfile={initialProfile} />}
      {tab === "Resume" && <ResumeTab initialResume={initialResume} />}
      {tab === "Skills" && <SkillsTab initialSkills={initialSkills} />}
      {tab === "Projects" && <ProjectsTab initialProjects={initialProjects} />}
      {tab === "Achievements" && (
        <AchievementsTab initialAchievements={initialAchievements} />
      )}
    </section>
  );
}
