export default function SkillBar({ name, percent }) {
  return (
    <div className="mb-6">
      <div className="flex justify-between text-sm font-semibold text-white mb-2">
        <span>{name}</span>
        <span className="text-accent">{percent}%</span>
      </div>
      <div className="h-2 rounded-full bg-surface-2 overflow-hidden">
        <div
          className="h-full rounded-full bg-accent"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
