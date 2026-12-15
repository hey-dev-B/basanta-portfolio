export function Chips({ items, label }: { items: string[]; label: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-lg border border-line bg-surface-2 px-2.5 py-1 font-mono text-xs">{item}</li>
      ))}
    </ul>
  );
}
