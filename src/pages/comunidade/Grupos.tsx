import ComingSoonPage from "@/pages/ComingSoonPage";

export default function Grupos() {
  return (
    <ComingSoonPage
      title="Grupos e Movimentos"
      subtitle="Conheça os grupos e movimentos da nossa paróquia."
      breadcrumbs={[
        { label: "Comunidade" },
        { label: "Grupos" },
      ]}
    />
  );
}
