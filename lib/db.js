import fs from "fs/promises";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");

async function readJson(fileName, fallback) {
  try {
    const raw = await fs.readFile(path.join(DATA_DIR, fileName), "utf-8");
    return JSON.parse(raw);
  } catch (err) {
    if (err.code === "ENOENT") return fallback;
    throw err;
  }
}

async function writeJson(fileName, data) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(
    path.join(DATA_DIR, fileName),
    JSON.stringify(data, null, 2),
    "utf-8"
  );
}

export const db = {
  getProfile: () => readJson("profile.json", {}),
  setProfile: (data) => writeJson("profile.json", data),

  getResume: () => readJson("resume.json", { fileName: "", originalName: "", uploadedAt: "" }),
  setResume: (data) => writeJson("resume.json", data),

  getSkills: () => readJson("skills.json", []),
  setSkills: (data) => writeJson("skills.json", data),

  getProjects: () => readJson("projects.json", []),
  setProjects: (data) => writeJson("projects.json", data),

  getAchievements: () => readJson("achievements.json", []),
  setAchievements: (data) => writeJson("achievements.json", data),
};

export function newId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}
