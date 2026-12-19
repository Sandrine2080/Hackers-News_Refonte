import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { Compass } from "lucide-react";
import SectionPlaceholder from "../components/SectionPlaceholder";
import { SECTIONS } from "../data/sections";
import { SITE_NAME } from "../config";

/** Page générique des sections à venir ; un slug inconnu affiche « page introuvable ». */
export default function SectionPage() {
  const { slug } = useParams();
  const section = Object.hasOwn(SECTIONS, slug) ? SECTIONS[slug] : null;

  useEffect(() => {
    document.title = `${section ? section.title : "Page introuvable"} — ${SITE_NAME}`;
    return () => {
      document.title = `${SITE_NAME} — Là où les idées tech deviennent des projets`;
    };
  }, [section]);

  if (!section) {
    return (
      <SectionPlaceholder
        Icon={Compass}
        title="Page introuvable"
        heading="Cette page n'existe pas."
        message="L'adresse est peut-être incorrecte ou la page a été déplacée. Retournez à l'accueil pour continuer."
      />
    );
  }
  return <SectionPlaceholder Icon={section.Icon} title={section.title} />;
}
