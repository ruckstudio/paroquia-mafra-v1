import SimplePageHero from "@/components/SimplePageHero";
import { useConfiguracoes } from "@/hooks/useConfiguracoes";

export default function Privacidade() {
  const { data: config } = useConfiguracoes(["paroquia_nome", "paroquia_contacto"]);
  const nome = config?.paroquia_nome || "Paróquia de Santo André de Mafra";
  const email = config?.paroquia_contacto || "paroquia.mafra@patriarcado-lisboa.pt";

  return (
    <>
      <SimplePageHero
        title="Política de Privacidade"
        subtitle="Informação sobre o tratamento dos seus dados pessoais."
        breadcrumbs={[{ label: "Privacidade" }]}
      />

      <section className="heritage-section">
        <div className="heritage-container max-w-3xl">
          <p className="text-sm text-muted-foreground mb-8">Última atualização: 10 de fevereiro de 2026</p>

          <div className="prose prose-sm max-w-none text-foreground space-y-6">
            <section>
              <h2 className="font-serif text-xl font-semibold">1. Responsável pelo Tratamento</h2>
              <p className="text-muted-foreground">
                O responsável pelo tratamento dos dados pessoais é a <strong>{nome}</strong>, com contacto através do email <a href={`mailto:${email}`} className="text-accent hover:underline">{email}</a>.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-semibold">2. Dados Pessoais Recolhidos</h2>
              <p className="text-muted-foreground">Podemos recolher os seguintes dados pessoais:</p>
              <ul className="list-disc list-inside text-muted-foreground space-y-1">
                <li>Nome completo</li>
                <li>Endereço de email</li>
                <li>Número de telefone</li>
                <li>Morada</li>
                <li>Data de nascimento (no contexto de sacramentos)</li>
                <li>Dados de navegação (cookies técnicos)</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl font-semibold">3. Finalidades do Tratamento</h2>
              <p className="text-muted-foreground">Os seus dados são tratados para as seguintes finalidades:</p>
              <ul className="list-disc list-inside text-muted-foreground space-y-1">
                <li>Gestão de pedidos de sacramentos (batismo, casamento, etc.)</li>
                <li>Resposta a mensagens de contacto</li>
                <li>Inscrições em atividades e eventos paroquiais</li>
                <li>Comunicação de avisos e informações paroquiais</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl font-semibold">4. Base Legal</h2>
              <p className="text-muted-foreground">
                O tratamento dos seus dados baseia-se no consentimento do titular, na execução de diligências pré-contratuais ou contratuais, e no cumprimento de obrigações legais, conforme o artigo 6.º do Regulamento Geral sobre a Proteção de Dados (RGPD – Regulamento UE 2016/679).
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-semibold">5. Direitos do Titular</h2>
              <p className="text-muted-foreground">Nos termos do RGPD, tem direito a:</p>
              <ul className="list-disc list-inside text-muted-foreground space-y-1">
                <li>Aceder aos seus dados pessoais</li>
                <li>Retificar dados incorretos ou incompletos</li>
                <li>Solicitar a eliminação dos seus dados (direito ao esquecimento)</li>
                <li>Limitar ou opor-se ao tratamento dos seus dados</li>
                <li>Portabilidade dos dados</li>
                <li>Retirar o consentimento a qualquer momento</li>
                <li>Apresentar reclamação junto da CNPD (Comissão Nacional de Proteção de Dados)</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl font-semibold">6. Cookies</h2>
              <p className="text-muted-foreground">
                Este website utiliza apenas cookies técnicos estritamente necessários ao seu funcionamento. Não utilizamos cookies de rastreamento, publicidade ou analíticos de terceiros.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-semibold">7. Conservação dos Dados</h2>
              <p className="text-muted-foreground">
                Os dados pessoais são conservados apenas durante o período necessário para as finalidades para que foram recolhidos, ou conforme exigido por lei.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-semibold">8. Contacto</h2>
              <p className="text-muted-foreground">
                Para exercer qualquer dos seus direitos ou para esclarecimentos sobre o tratamento dos seus dados pessoais, contacte-nos através do email <a href={`mailto:${email}`} className="text-accent hover:underline">{email}</a>.
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
