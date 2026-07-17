import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import fs from "fs/promises";
import path from "path";
import { db, newId } from "@/lib/db";
import { requireAuth } from "@/lib/auth";

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads", "achievements");

export async function GET() {
  const achievements = await db.getAchievements();
  return NextResponse.json(achievements);
}

export async function POST(request) {
  const cookieStore = await cookies();
  if (!(await requireAuth(cookieStore))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const formData = await request.formData();
  const file = formData.get("image");
  if (!file || typeof file === "string") {
    return NextResponse.json({ error: "Image is required" }, { status: 400 });
  }

  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  const ext = (file.name?.split(".").pop() || "jpg").toLowerCase();
  const fileName = `achievement-${Date.now()}.${ext}`;
  const bytes = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(path.join(UPLOAD_DIR, fileName), bytes);

  const achievements = await db.getAchievements();
  const achievement = {
    id: newId(),
    title: formData.get("title") || "",
    description: formData.get("description") || "",
    image: `/uploads/achievements/${fileName}`,
  };
  achievements.unshift(achievement);
  await db.setAchievements(achievements);
  return NextResponse.json(achievement, { status: 201 });
}

export async function DELETE(request) {
  const cookieStore = await cookies();
  if (!(await requireAuth(cookieStore))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  const achievements = await db.getAchievements();
  const target = achievements.find((a) => a.id === id);
  if (target?.image) {
    await fs.rm(path.join(process.cwd(), "public", target.image), { force: true });
  }
  const filtered = achievements.filter((a) => a.id !== id);
  await db.setAchievements(filtered);
  return NextResponse.json({ ok: true });
}
