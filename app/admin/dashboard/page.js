import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { requireAuth } from "@/lib/auth";
import { db } from "@/lib/db";
import AdminDashboard from "@/components/admin/AdminDashboard";

export const metadata = { title: "Admin Dashboard" };

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const authed = await requireAuth(cookieStore);
  if (!authed) redirect("/admin/login");

  const [profile, resume, skills, projects, achievements] = await Promise.all([
    db.getProfile(),
    db.getResume(),
    db.getSkills(),
    db.getProjects(),
    db.getAchievements(),
  ]);

  return (
    <AdminDashboard
      initialProfile={profile}
      initialResume={resume}
      initialSkills={skills}
      initialProjects={projects}
      initialAchievements={achievements}
    />
  );
}
