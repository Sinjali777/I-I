export default function PageHeader({ title, intro }: { title: string; intro: string }) {
  return (
    <header className="pb-12">
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
      <p className="mt-4 max-w-xl text-lg text-muted">{intro}</p>
    </header>
  );
}
