"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { inputClass, labelClass, buttonClass, dangerButtonClass } from "./formStyles";

const EMPTY = {
  title: "",
  shortDescription: "",
  fullDescription: "",
  features: "",
  link: "",
  featured: false,
};

export default function ProjectsTab({ initialProjects }) {
  const [projects, setProjects] = useState(initialProjects);
  const [form, setForm] = useState(EMPTY);
  const [imageFile, setImageFile] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  function resetForm() {
    setForm(EMPTY);
    setImageFile(null);
    setEditingId(null);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    const formData = new FormData();
    formData.append("title", form.title);
    formData.append("shortDescription", form.shortDescription);
    formData.append("fullDescription", form.fullDescription);
    formData.append("features", form.features);
    formData.append("link", form.link);
    formData.append("featured", String(form.featured));
    if (imageFile) formData.append("image", imageFile);
    if (editingId) formData.append("id", editingId);

    const res = await fetch("/api/projects", {
      method: editingId ? "PUT" : "POST",
      body: formData,
    });
    setSaving(false);
    if (res.ok) {
      const saved = await res.json();
      setProjects((prev) =>
        editingId ? prev.map((p) => (p.id === saved.id ? saved : p)) : [saved, ...prev]
      );
      resetForm();
      router.refresh();
    }
  }

  function startEdit(project) {
    setEditingId(project.id);
    setForm({
      title: project.title,
      shortDescription: project.shortDescription,
      fullDescription: project.fullDescription,
      features: (project.features || []).join("\n"),
      link: project.link,
      featured: project.featured,
    });
  }

  async function handleDelete(id) {
    if (!confirm("Delete this project?")) return;
    const res = await fetch(`/api/projects?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      setProjects((prev) => prev.filter((p) => p.id !== id));
      router.refresh();
    }
  }

  return (
    <div className="max-w-3xl space-y-8">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Title</label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Project link (live/demo/repo)</label>
            <input
              type="text"
              value={form.link}
              onChange={(e) => setForm((f) => ({ ...f, link: e.target.value }))}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className={labelClass}>Short description (shown on cards)</label>
          <input
            type="text"
            value={form.shortDescription}
            onChange={(e) => setForm((f) => ({ ...f, shortDescription: e.target.value }))}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Full description (shown on detail page)</label>
          <textarea
            rows={3}
            value={form.fullDescription}
            onChange={(e) => setForm((f) => ({ ...f, fullDescription: e.target.value }))}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Features (one per line)</label>
          <textarea
            rows={4}
            value={form.features}
            onChange={(e) => setForm((f) => ({ ...f, features: e.target.value }))}
            className={inputClass}
          />
        </div>

        <div className="flex items-center gap-6">
          <div>
            <label className={labelClass}>Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImageFile(e.target.files?.[0] || null)}
              className="text-sm text-muted"
            />
          </div>
          <label className="flex items-center gap-2 text-sm text-white mt-5">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => setForm((f) => ({ ...f, featured: e.target.checked }))}
            />
            Featured (show on Projects page, max 4)
          </label>
        </div>

        <div className="flex items-center gap-4">
          <button type="submit" disabled={saving} className={buttonClass}>
            {editingId ? "Update Project" : "Add Project"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="text-sm text-muted hover:text-white"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="space-y-2">
        {projects.map((p) => (
          <div
            key={p.id}
            className="flex items-center justify-between rounded-lg border border-border bg-surface px-4 py-3"
          >
            <div>
              <p className="text-sm font-semibold text-white">
                {p.title} {p.featured && <span className="text-accent text-xs">(featured)</span>}
              </p>
              <p className="text-xs text-muted line-clamp-1">{p.shortDescription}</p>
            </div>
            <div className="flex gap-2 shrink-0">
              <button
                onClick={() => startEdit(p)}
                className="text-xs text-muted hover:text-accent"
              >
                Edit
              </button>
              <button onClick={() => handleDelete(p.id)} className={dangerButtonClass}>
                Delete
              </button>
            </div>
          </div>
        ))}
        {projects.length === 0 && (
          <p className="text-sm text-muted">No projects added yet.</p>
        )}
      </div>
    </div>
  );
}
