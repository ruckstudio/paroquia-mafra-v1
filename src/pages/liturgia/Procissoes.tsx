import ComingSoonPage from "@/pages/ComingSoonPage";

export default function Procissoes() {
  return (
    <ComingSoonPage
      title="Procissões e Celebrações"
      subtitle="Calendário de procissões e celebrações especiais."
      breadcrumbs={[
        { label: "Liturgia", href: "/liturgia/horarios" },
        { label: "Procissões" },
      ]}
    />
  );
}
