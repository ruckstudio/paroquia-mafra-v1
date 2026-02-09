import ComingSoonPage from "@/pages/ComingSoonPage";

export default function CentroSocial() {
  return (
    <ComingSoonPage
      title="Centro Social Paroquial"
      subtitle="Atividades e serviços do Centro Social."
      breadcrumbs={[
        { label: "Comunidade" },
        { label: "Centro Social" },
      ]}
    />
  );
}
