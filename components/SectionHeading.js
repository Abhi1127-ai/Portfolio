export default function SectionHeading({ eyebrow, title, center = false }) {
  return (
    <div className={center ? "text-center" : ""}>
      {eyebrow && <p className="section-eyebrow mb-2">{eyebrow}</p>}
      <h2 className="text-3xl md:text-4xl font-extrabold text-white">
        {title}
      </h2>
    </div>
  );
}
