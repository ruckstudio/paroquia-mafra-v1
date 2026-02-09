import ComingSoonPage from "@/pages/ComingSoonPage";

export default function Eventos() {
  return (
    <ComingSoonPage
      title="Eventos"
      subtitle="Calendário de eventos e atividades da comunidade."
      breadcrumbs={[
        { label: "Comunidade" },
        { label: "Eventos" },
      ]}
    />
  );
}
