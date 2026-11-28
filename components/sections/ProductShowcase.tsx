import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Screenshot } from "@/components/ui/Screenshot";

export function ProductShowcase() {
  return (
    <Section id="produto">
      <SectionHeading
        eyebrow="Produto"
        title="Nureal Database IDE"
        description="Uma interface rápida e organizada para explorar, consultar e entender seus bancos de dados."
      />

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <Screenshot
          src="/screenshots/02-nova-conexao.webp"
          alt="Diálogo de nova conexão da Nureal Database IDE com banco, ambiente, host, porta e usuário"
          caption="Conexões por ambiente, com senha criptografada"
          sizes="(min-width: 768px) 50vw, 100vw"
        />
        <Screenshot
          src="/screenshots/03-inspetor-e-estrutura.webp"
          alt="Inspetor de registros e estrutura de tabela com colunas, tipos e chaves"
          caption="Inspetor de registros e estrutura de tabelas"
          sizes="(min-width: 768px) 50vw, 100vw"
        />
      </div>
    </Section>
  );
}
