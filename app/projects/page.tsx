import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ProjectList from "@/components/ProjectList";

export const metadata: Metadata = { title: "Projects" };

export default function Projects() {
  return (
    <>
      <PageHeader title="Projects" intro="Engineering and software projects." />
      <ProjectList />
    </>
  );
}
