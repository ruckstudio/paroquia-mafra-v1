import ComingSoonPage from "@/pages/ComingSoonPage";

export default function Irmandade() {
  return (
    <ComingSoonPage
      title="Irmandade do Santíssimo Sacramento"
      subtitle="Conheça a história e atividades da Irmandade."
      breadcrumbs={[
        { label: "Paróquia", href: "/paroquia/historia" },
        { label: "Irmandade" },
      ]}
    />
  );
}
