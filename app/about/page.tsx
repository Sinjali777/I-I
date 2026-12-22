import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { experience, stack } from "@/lib/data";

export const metadata: Metadata = { title: "About" };

const label = "font-mono text-xs uppercase tracking-wider text-muted";
const row = "grid gap-4 border-t border-line py-10 md:grid-cols-[11rem_1fr] md:gap-8";

export default function About() {
  return (
    <>
      <PageHeader title="About" intro="Engineering and student leadership." />
      <section className={row}>
        <h2 className={label}>Background</h2>
        <div className="max-w-xl space-y-4">
          <p>I’m a Computer Engineering student at the Advanced College of Engineering and Management (ACEM), graduating in Spring 2027.</p>
          <p>I am Vice President of the Advanced Robotics Club at ACEM and Campus Director for Hult Prize at ACEM. I also serve as Administrator of the Leo Club of Kathmandu Bhrikuti.</p>
        </div>
      </section>
      <section className={row}>
        <h2 className={label}>Roles</h2>
        <ul className="space-y-5">
          {experience.map((x) => (
            <li key={x.role}>
              <p className="font-medium">{x.role}</p>
              <p className="text-muted">{x.detail}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className={row}>
        <h2 className={label}>Core stack and tools</h2>
        <ul className="grid grid-cols-2 gap-x-8">
          {stack.map((s) => (
            <li key={s} className="border-b border-line py-2 font-mono text-sm">{s}</li>
          ))}
        </ul>
      </section>
    </>
  );
}
