import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import PageHeader from "@/components/PageHeader";
import { site } from "@/lib/data";

export const metadata: Metadata = { title: "Contact" };

const link = "break-all text-accent transition-opacity duration-200 hover:opacity-70";

export default function Contact() {
  return (
    <>
      <PageHeader title="Contact" intro="For projects or collaboration, get in touch." />
      <div className="grid gap-12 border-t border-line pt-10 md:grid-cols-[1fr_1.4fr]">
        <dl className="space-y-6">
          <div>
            <dt className="font-mono text-xs uppercase text-muted">Email</dt>
            <dd className="mt-1"><a className={link} href={`mailto:${site.email}`}>{site.email}</a></dd>
          </div>
          <div>
            <dt className="font-mono text-xs uppercase text-muted">GitHub</dt>
            <dd className="mt-1"><a className={link} href={site.github} target="_blank" rel="noreferrer">github.com/Sinjali777 ↗</a></dd>
          </div>
        </dl>
        <ContactForm />
      </div>
    </>
  );
}
