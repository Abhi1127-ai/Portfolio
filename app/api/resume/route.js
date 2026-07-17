import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import fs from "fs/promises";
import path from "path";
import { db } from "@/lib/db";
import { requireAuth } from "@/lib/auth";

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads", "resume");

export async function GET(request) {
  const resume = await db.getResume();
  const { searchParams } = new URL(request.url);

  if (searchParams.get("file") && resume.fileName) {
    const filePath = path.join(UPLOAD_DIR, resume.fileName);
    const disposition = searchParams.get("download") ? "attachment" : "inline";
    try {
      const file = await fs.readFile(filePath);
      return new NextResponse(file, {
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": `${disposition}; filename="${resume.originalName || "resume.pdf"}"`,
        },
      });
    } catch {
      return NextResponse.json({ error: "Resume file not found" }, { status: 404 });
    }
  }

  return NextResponse.json(resume);
}

export async function POST(request) {
  const cookieStore = await cookies();
  if (!(await requireAuth(cookieStore))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const formData = await request.formData();
  const file = formData.get("resume");

  if (!file || typeof file === "string") {
    return NextResponse.json({ error: "No file provided" }, { status: 400 });
  }

  if (file.type !== "application/pdf") {
    return NextResponse.json({ error: "Only PDF files are allowed" }, { status: 400 });
  }

  await fs.mkdir(UPLOAD_DIR, { recursive: true });

  // Remove any previous resume file
  const previous = await db.getResume();
  if (previous.fileName) {
    await fs.rm(path.join(UPLOAD_DIR, previous.fileName), { force: true });
  }

  const fileName = `resume-${Date.now()}.pdf`;
  const bytes = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(path.join(UPLOAD_DIR, fileName), bytes);

  const resume = {
    fileName,
    originalName: file.name || "resume.pdf",
    uploadedAt: new Date().toISOString(),
  };
  await db.setResume(resume);

  return NextResponse.json(resume);
}

export async function DELETE() {
  const cookieStore = await cookies();
  if (!(await requireAuth(cookieStore))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const previous = await db.getResume();
  if (previous.fileName) {
    await fs.rm(path.join(UPLOAD_DIR, previous.fileName), { force: true });
  }
  const empty = { fileName: "", originalName: "", uploadedAt: "" };
  await db.setResume(empty);
  return NextResponse.json(empty);
}
