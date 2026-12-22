import Link from "next/link";
import { site } from "@/lib/data";

const selected = [
  { title: "AIQ Framework", note: "Assessing human–AI collaboration", type: "Project", href: "/projects" },
  { title: "ElectroV", note: "Conversational laptop e-commerce", type: "Project", href: "/projects" },
];

export default function Home() {
  return (
    <>
      <section>
        <p className="font-mono text-xs uppercase tracking-wider text-muted">Kathmandu, Nepal</p>
        <h1 className="mt-4 max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl sm:leading-[1.05]">
          Computer engineering student and builder.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-muted">
          I’m Sugam. I study at the Advanced College of Engineering and Management and graduate in Spring 2027.
        </p>
        <div className="mt-8 flex items-center gap-6 text-sm">
          <Link href="/contact" className="rounded bg-ink px-5 py-2.5 font-medium text-white transition-opacity duration-200 hover:opacity-80">Contact</Link>
          <a href={site.github} target="_blank" rel="noreferrer" className="text-accent transition-opacity duration-200 hover:opacity-70">GitHub ↗</a>
        </div>
      </section>

      <section className="mt-24">
        <h2 className="pb-4 text-sm font-medium">Selected work</h2>
        <ul>
          {selected.map((item) => (
            <li key={item.title} className="border-t border-line last:border-b">
              <Link href={item.href} className="grid gap-1 py-5 transition-opacity duration-200 hover:opacity-60 sm:grid-cols-[1fr_1fr_auto] sm:items-baseline sm:gap-6">
                <span className="font-medium">{item.title}</span>
                <span className="text-muted">{item.note}</span>
                <span className="font-mono text-xs uppercase text-muted">{item.type}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
