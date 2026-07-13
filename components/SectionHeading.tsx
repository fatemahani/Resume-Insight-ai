export default function SectionHeading({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div>
      <h3 className="text-xl font-semibold tracking-tight text-[#F5F5F5]">{title}</h3>
      {subtitle && <p className="mt-1 text-sm text-[#F5F5F5]/60">{subtitle}</p>}
    </div>
  );
}
