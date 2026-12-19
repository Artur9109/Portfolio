import type { Metadata } from "next";
import ProjectCatalog from "../project-catalog";
import SiteFooter from "../site-footer";

export const metadata: Metadata = {
  title: "Projekty — ARTUR.DEV",
  description: "Wybrane projekty stron dla firm usługowych, Artur Kowalczyk, ARTUR.DEV.",
};

export default function ProjectsPage() {
  return (
    <>
      <ProjectCatalog />
      <SiteFooter />
    </>
  );
}