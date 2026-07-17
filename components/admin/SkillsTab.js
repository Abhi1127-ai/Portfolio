"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { inputClass, labelClass, buttonClass, dangerButtonClass } from "./formStyles";

const EMPTY = { name: "", percent: 80, category: "Backend" };

export default function SkillsTab({ initialSkills }) {
  const [skills, setSkills] = useState(initialSkills);
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    const method = editingId ? "PUT" : "POST";
    const body = editingId ? { ...form, id: editingId } : form;
    const res = await fetch("/api/skills", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    setSaving(false);
    if (res.ok) {
      const saved = await res.json();
      setSkills((prev) =>
        editingId ? prev.map((s) => (s.id === saved.id ? saved : s)) : [...prev, saved]
      );
      setForm(EMPTY);
      setEditingId(null);
      router.refresh();
    }
  }

  function startEdit(skill) {
    setEditingId(skill.id);
    setForm({ name: skill.name, percent: skill.percent, category: skill.category });
  }

  async function handleDelete(id) {
    if (!confirm("Delete this skill?")) return;
    const res = await fetch(`/api/skills?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      setSkills((prev) => prev.filter((s) => s.id !== id));
      router.refresh();
    }
  }

  return (
    <div className="max-w-2xl space-y-8">
      <form onSubmit={handleSubmit} className="grid sm:grid-cols-4 gap-4 items-end">
        <div className="sm:col-span-2">
          <label className={labelClass}>Skill name</label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Category</label>
          <input
            type="text"
            value={form.category}
            onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
            className={inputClass}
            placeholder="Backend"
          />
        </div>
        <div>
          <label className={labelClass}>Percent</label>
          <input
            type="number"
            min={0}
            max={100}
            value={form.percent}
            onChange={(e) => setForm((f) => ({ ...f, percent: e.target.value }))}
            className={inputClass}
          />
        </div>
        <div className="sm:col-span-4 flex items-center gap-3">
          <button type="submit" disabled={saving} className={buttonClass}>
            {editingId ? "Update Skill" : "Add Skill"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(EMPTY);
              }}
              className="text-sm text-muted hover:text-white"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="space-y-2">
        {skills.map((s) => (
          <div
            key={s.id}
            className="flex items-center justify-between rounded-lg border border-border bg-surface px-4 py-3"
          >
            <div>
              <p className="text-sm font-semibold text-white">
                {s.name}{" "}
                <span className="text-muted font-normal">— {s.category}</span>
              </p>
              <p className="text-xs text-accent">{s.percent}%</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => startEdit(s)}
                className="text-xs text-muted hover:text-accent"
              >
                Edit
              </button>
              <button onClick={() => handleDelete(s.id)} className={dangerButtonClass}>
                Delete
              </button>
            </div>
          </div>
        ))}
        {skills.length === 0 && (
          <p className="text-sm text-muted">No skills added yet.</p>
        )}
      </div>
    </div>
  );
}
