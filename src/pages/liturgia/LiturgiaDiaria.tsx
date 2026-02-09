import ComingSoonPage from "@/pages/ComingSoonPage";

export default function LiturgiaDiaria() {
  return (
    <ComingSoonPage
      title="Liturgia Diária"
      subtitle="Leituras e orações do dia."
      breadcrumbs={[
        { label: "Liturgia", href: "/liturgia/horarios" },
        { label: "Liturgia Diária" },
      ]}
    />
  );
}
