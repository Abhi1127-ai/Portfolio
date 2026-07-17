import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import fs from "fs/promises";
import path from "path";
import { db } from "@/lib/db";
import { requireAuth } from "@/lib/auth";

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads", "profile");

export async function GET() {
  const profile = await db.getProfile();
  return NextResponse.json(profile);
}

export async function PUT(request) {
  const cookieStore = await cookies();
  if (!(await requireAuth(cookieStore))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const formData = await request.formData();
  const current = await db.getProfile();

  let photoPath = current.photo;
  const photoFile = formData.get("photo");
  if (photoFile && typeof photoFile !== "string" && photoFile.size > 0) {
    await fs.mkdir(UPLOAD_DIR, { recursive: true });
    const ext = (photoFile.name?.split(".").pop() || "jpg").toLowerCase();
    const fileName = `profile-${Date.now()}.${ext}`;
    const bytes = Buffer.from(await photoFile.arrayBuffer());
    await fs.writeFile(path.join(UPLOAD_DIR, fileName), bytes);
    photoPath = `/uploads/profile/${fileName}`;
  }

  const updated = {
    name: formData.get("name") ?? current.name,
    role: formData.get("role") ?? current.role,
    homeTagline: formData.get("homeTagline") ?? current.homeTagline,
    bio: formData.get("bio") ?? current.bio,
    photo: photoPath,
    dob: formData.get("dob") ?? current.dob,
    address: formData.get("address") ?? current.address,
    zip: formData.get("zip") ?? current.zip,
    email: formData.get("email") ?? current.email,
    phone: formData.get("phone") ?? current.phone,
    linkedin: formData.get("linkedin") ?? current.linkedin,
    github: formData.get("github") ?? current.github,
  };

  await db.setProfile(updated);
  return NextResponse.json(updated);
}
