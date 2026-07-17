"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { inputClass, labelClass, buttonClass } from "./formStyles";

const FIELDS = [
  { name: "name", label: "Full Name" },
  { name: "role", label: "Role / Title (used on About page)" },
  { name: "homeTagline", label: "Home Page Tagline (e.g. Full Stack Developer)" },
  { name: "dob", label: "Date of Birth" },
  { name: "address", label: "Address" },
  { name: "zip", label: "Zip Code" },
  { name: "email", label: "Email" },
  { name: "phone", label: "Phone" },
  { name: "linkedin", label: "LinkedIn URL" },
  { name: "github", label: "GitHub URL" },
];

export default function ProfileTab({ initialProfile }) {
  const [profile, setProfile] = useState(initialProfile);
  const [photoFile, setPhotoFile] = useState(null);
  const [status, setStatus] = useState("");
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  function update(name, value) {
    setProfile((p) => ({ ...p, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setStatus("");
    const formData = new FormData();
    Object.entries(profile).forEach(([key, value]) => {
      if (key !== "photo") formData.append(key, value || "");
    });
    if (photoFile) formData.append("photo", photoFile);

    const res = await fetch("/api/profile", { method: "PUT", body: formData });
    setSaving(false);
    if (res.ok) {
      const updated = await res.json();
      setProfile(updated);
      setPhotoFile(null);
      setStatus("Saved.");
      router.refresh();
    } else {
      setStatus("Something went wrong.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
      <div>
        <label className={labelClass}>Photo</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setPhotoFile(e.target.files?.[0] || null)}
          className="text-sm text-muted"
        />
        {profile.photo && (
          <p className="text-xs text-muted mt-1">Current: {profile.photo}</p>
        )}
      </div>

      <div>
        <label className={labelClass}>Bio (shown on About page)</label>
        <textarea
          rows={4}
          value={profile.bio || ""}
          onChange={(e) => update("bio", e.target.value)}
          className={inputClass}
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {FIELDS.map((f) => (
          <div key={f.name}>
            <label className={labelClass}>{f.label}</label>
            <input
              type="text"
              value={profile[f.name] || ""}
              onChange={(e) => update(f.name, e.target.value)}
              className={inputClass}
            />
          </div>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <button type="submit" disabled={saving} className={buttonClass}>
          {saving ? "Saving..." : "Save Profile"}
        </button>
        {status && <span className="text-sm text-muted">{status}</span>}
      </div>
    </form>
  );
}
