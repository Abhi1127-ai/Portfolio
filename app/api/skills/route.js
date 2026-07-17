import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { db, newId } from "@/lib/db";
import { requireAuth } from "@/lib/auth";

export async function GET() {
  const skills = await db.getSkills();
  return NextResponse.json(skills);
}

export async function POST(request) {
  const cookieStore = await cookies();
  if (!(await requireAuth(cookieStore))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await request.json();
  const skills = await db.getSkills();
  const skill = {
    id: newId(),
    name: body.name || "New Skill",
    percent: Math.max(0, Math.min(100, Number(body.percent) || 0)),
    category: body.category || "General",
  };
  skills.push(skill);
  await db.setSkills(skills);
  return NextResponse.json(skill, { status: 201 });
}

export async function PUT(request) {
  const cookieStore = await cookies();
  if (!(await requireAuth(cookieStore))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await request.json();
  const skills = await db.getSkills();
  const idx = skills.findIndex((s) => s.id === body.id);
  if (idx === -1) {
    return NextResponse.json({ error: "Skill not found" }, { status: 404 });
  }
  skills[idx] = {
    ...skills[idx],
    name: body.name ?? skills[idx].name,
    percent: body.percent !== undefined
      ? Math.max(0, Math.min(100, Number(body.percent)))
      : skills[idx].percent,
    category: body.category ?? skills[idx].category,
  };
  await db.setSkills(skills);
  return NextResponse.json(skills[idx]);
}

export async function DELETE(request) {
  const cookieStore = await cookies();
  if (!(await requireAuth(cookieStore))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  const skills = await db.getSkills();
  const filtered = skills.filter((s) => s.id !== id);
  await db.setSkills(filtered);
  return NextResponse.json({ ok: true });
}
