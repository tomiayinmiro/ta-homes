export default function SectionLabel({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p className={`label-caps text-xs ${dark ? "text-brass" : "text-clay"}`}>{children}</p>
  );
}
