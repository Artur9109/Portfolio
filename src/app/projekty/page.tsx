import type { Metadata } from "next";
import ProjectCatalog from "../project-catalog";
import SiteFooter from "../site-footer";

export const metadata: Metadata = {
  title: "Projekty — ARTUR.DEV",
  description: "Wybrane projekty stron internetowych i interfejsów Artura.",
};

export default function ProjectsPage() {
  return (
    <>
      <ProjectCatalog />
      <SiteFooter />
    </>
  );
}