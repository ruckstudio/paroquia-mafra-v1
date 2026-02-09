import ComingSoonPage from "@/pages/ComingSoonPage";

export default function Homilias() {
  return (
    <ComingSoonPage
      title="Homilias"
      subtitle="Ouça as homilias do nosso pároco."
      breadcrumbs={[
        { label: "Liturgia", href: "/liturgia/horarios" },
        { label: "Homilias" },
      ]}
    />
  );
}
