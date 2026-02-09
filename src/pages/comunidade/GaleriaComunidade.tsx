import ComingSoonPage from "@/pages/ComingSoonPage";

export default function GaleriaComunidade() {
  return (
    <ComingSoonPage
      title="Galeria da Comunidade"
      subtitle="Fotografias de eventos e atividades da comunidade."
      breadcrumbs={[
        { label: "Comunidade" },
        { label: "Galeria" },
      ]}
    />
  );
}
