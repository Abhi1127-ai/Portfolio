import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import fs from "fs/promises";
import path from "path";
import { db, newId } from "@/lib/db";
import { requireAuth } from "@/lib/auth";

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads", "projects");

export async function GET() {
  const projects = await db.getProjects();
  return NextResponse.json(projects);
}

async function saveImage(file) {
  if (!file || typeof file === "string") return "";
  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  const ext = (file.name?.split(".").pop() || "jpg").toLowerCase();
  const fileName = `project-${Date.now()}.${ext}`;
  const bytes = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(path.join(UPLOAD_DIR, fileName), bytes);
  return `/uploads/projects/${fileName}`;
}

export async function POST(request) {
  const cookieStore = await cookies();
  if (!(await requireAuth(cookieStore))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const formData = await request.formData();
  const projects = await db.getProjects();

  const imageFile = formData.get("image");
  const imagePath = await saveImage(imageFile);

  const project = {
    id: newId(),
    title: formData.get("title") || "Untitled Project",
    shortDescription: formData.get("shortDescription") || "",
    fullDescription: formData.get("fullDescription") || "",
    features: (formData.get("features") || "")
      .toString()
      .split("\n")
      .map((f) => f.trim())
      .filter(Boolean),
    link: formData.get("link") || "",
    image: imagePath,
    featured: formData.get("featured") === "true",
  };

  projects.unshift(project);
  await db.setProjects(projects);
  return NextResponse.json(project, { status: 201 });
}

export async function PUT(request) {
  const cookieStore = await cookies();
  if (!(await requireAuth(cookieStore))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const formData = await request.formData();
  const id = formData.get("id");
  const projects = await db.getProjects();
  const idx = projects.findIndex((p) => p.id === id);
  if (idx === -1) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }

  const imageFile = formData.get("image");
  let imagePath = projects[idx].image;
  if (imageFile && typeof imageFile !== "string" && imageFile.size > 0) {
    imagePath = await saveImage(imageFile);
  }

  projects[idx] = {
    ...projects[idx],
    title: formData.get("title") || projects[idx].title,
    shortDescription: formData.get("shortDescription") ?? projects[idx].shortDescription,
    fullDescription: formData.get("fullDescription") ?? projects[idx].fullDescription,
    features: formData.has("features")
      ? formData.get("features").toString().split("\n").map((f) => f.trim()).filter(Boolean)
      : projects[idx].features,
    link: formData.get("link") ?? projects[idx].link,
    image: imagePath,
    featured: formData.get("featured") === "true",
  };

  await db.setProjects(projects);
  return NextResponse.json(projects[idx]);
}

export async function DELETE(request) {
  const cookieStore = await cookies();
  if (!(await requireAuth(cookieStore))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  const projects = await db.getProjects();
  const filtered = projects.filter((p) => p.id !== id);
  await db.setProjects(filtered);
  return NextResponse.json({ ok: true });
}
