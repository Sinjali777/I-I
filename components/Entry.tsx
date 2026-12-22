type Props = { label: string; title: string; description: string; tags: string[] };

export default function Entry({ label, title, description, tags }: Props) {
  return (
    <article className="grid gap-3 border-t border-line py-10 md:grid-cols-[11rem_1fr] md:gap-8">
      <p className="font-mono text-xs uppercase tracking-wider text-muted">{label}</p>
      <div>
        <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
        <p className="mt-2 max-w-xl text-muted">{description}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li key={tag} className="rounded border border-line bg-surface px-2 py-1 font-mono text-xs">{tag}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
