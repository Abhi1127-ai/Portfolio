"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { inputClass, labelClass, buttonClass, dangerButtonClass } from "./formStyles";

export default function AchievementsTab({ initialAchievements }) {
  const [achievements, setAchievements] = useState(initialAchievements);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();
    if (!imageFile) return;
    setSaving(true);
    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("image", imageFile);

    const res = await fetch("/api/achievements", { method: "POST", body: formData });
    setSaving(false);
    if (res.ok) {
      const saved = await res.json();
      setAchievements((prev) => [saved, ...prev]);
      setTitle("");
      setDescription("");
      setImageFile(null);
      router.refresh();
    }
  }

  async function handleDelete(id) {
    if (!confirm("Delete this achievement?")) return;
    const res = await fetch(`/api/achievements?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      setAchievements((prev) => prev.filter((a) => a.id !== id));
      router.refresh();
    }
  }

  return (
    <div className="max-w-2xl space-y-8">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className={labelClass}>Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Short description</label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Image</label>
          <input
            type="file"
            accept="image/*"
            required
            onChange={(e) => setImageFile(e.target.files?.[0] || null)}
            className="text-sm text-muted"
          />
        </div>
        <button type="submit" disabled={saving} className={buttonClass}>
          {saving ? "Adding..." : "Add Achievement"}
        </button>
      </form>

      <div className="grid sm:grid-cols-2 gap-3">
        {achievements.map((a) => (
          <div
            key={a.id}
            className="flex items-center justify-between rounded-lg border border-border bg-surface px-4 py-3"
          >
            <div>
              <p className="text-sm font-semibold text-white">{a.title || "Untitled"}</p>
              <p className="text-xs text-muted line-clamp-1">{a.description}</p>
            </div>
            <button onClick={() => handleDelete(a.id)} className={dangerButtonClass}>
              Delete
            </button>
          </div>
        ))}
        {achievements.length === 0 && (
          <p className="text-sm text-muted">No achievements added yet.</p>
        )}
      </div>
    </div>
  );
}
