"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { buttonClass, dangerButtonClass } from "./formStyles";

export default function ResumeTab({ initialResume }) {
  const [resume, setResume] = useState(initialResume);
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("");
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  async function handleUpload(e) {
    e.preventDefault();
    if (!file) return;
    setSaving(true);
    setStatus("");
    const formData = new FormData();
    formData.append("resume", file);
    const res = await fetch("/api/resume", { method: "POST", body: formData });
    setSaving(false);
    if (res.ok) {
      const updated = await res.json();
      setResume(updated);
      setFile(null);
      setStatus("Resume updated.");
      router.refresh();
    } else {
      const data = await res.json().catch(() => ({}));
      setStatus(data.error || "Upload failed.");
    }
  }

  async function handleDelete() {
    if (!confirm("Remove the current resume?")) return;
    const res = await fetch("/api/resume", { method: "DELETE" });
    if (res.ok) {
      setResume({ fileName: "", originalName: "", uploadedAt: "" });
      router.refresh();
    }
  }

  return (
    <div className="max-w-xl space-y-6">
      <div className="rounded-lg border border-border bg-surface p-4">
        <p className="text-sm text-white font-semibold">
          Current resume:{" "}
          <span className="text-muted font-normal">
            {resume.originalName || "None uploaded"}
          </span>
        </p>
        {resume.uploadedAt && (
          <p className="text-xs text-muted mt-1">
            Uploaded {new Date(resume.uploadedAt).toLocaleString()}
          </p>
        )}
        {resume.fileName && (
          <div className="mt-3 flex gap-3">
            <a
              href="/api/resume?file=1&download=1"
              className="text-xs text-accent hover:underline"
            >
              Download current
            </a>
            <button onClick={handleDelete} className={dangerButtonClass}>
              Remove
            </button>
          </div>
        )}
      </div>

      <form onSubmit={handleUpload} className="space-y-4">
        <div>
          <label className="block text-sm text-muted mb-1">
            Upload new resume (PDF only)
          </label>
          <input
            type="file"
            accept="application/pdf"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="text-sm text-muted"
          />
        </div>
        <div className="flex items-center gap-4">
          <button type="submit" disabled={saving || !file} className={buttonClass}>
            {saving ? "Uploading..." : "Upload Resume"}
          </button>
          {status && <span className="text-sm text-muted">{status}</span>}
        </div>
      </form>
    </div>
  );
}
