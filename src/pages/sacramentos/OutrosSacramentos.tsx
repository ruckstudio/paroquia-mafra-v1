import ComingSoonPage from "@/pages/ComingSoonPage";

export default function OutrosSacramentos() {
  return (
    <ComingSoonPage
      title="Outros Sacramentos"
      subtitle="Informações sobre Crisma, Confissão, Unção dos Enfermos e outros sacramentos."
      breadcrumbs={[
        { label: "Sacramentos", href: "/sacramentos/batismo" },
        { label: "Outros Sacramentos" },
      ]}
    />
  );
}
