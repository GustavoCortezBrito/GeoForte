import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/legal/LegalPage";
import { companyInfo, projects } from "@/lib/data";
import { getAllPosts } from "@/lib/blog";

const description =
  "Termos de uso do site da Geoforte Fundações: navegação, conteúdo do blog, propriedade intelectual, créditos de imagens e pedido de diagnóstico.";

export const metadata: Metadata = {
  title: "Termos de Uso do site",
  description,
  alternates: { canonical: "/termos-de-uso" },
  openGraph: {
    type: "website",
    url: "/termos-de-uso",
    title: "Termos de Uso | Geoforte Fundações",
    description,
    locale: "pt_BR",
    siteName: companyInfo.name,
    images: ["/opengraph-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Termos de Uso | Geoforte Fundações",
    description,
    images: ["/opengraph-image.png"],
  },
};

export default function TermosDeUsoPage() {
  // Créditos saem dos próprios dados do site: a foto de terceiros (lib/data) e as
  // capas ilustrativas dos artigos (imageKind: ilustrativa no cabeçalho do post).
  const thirdParty = projects.filter((p) => p.credit);
  const illustrativeCovers = getAllPosts().filter((p) => p.cover?.illustrative);

  return (
    <LegalPage
      title="Termos de Uso"
      updatedAt="9 de dezembro de 2026"
      intro={`Estes Termos de Uso regem o acesso e a navegação no site da Geoforte, mantido pela ${companyInfo.fullName}. Ao usar este site, você concorda com as condições abaixo.`}
    >
      <section>
        <h2>1. Aceitação dos termos</h2>
        <p>
          O acesso e a navegação neste site implicam a aceitação destes Termos de Uso. Caso não
          concorde com alguma disposição, recomendamos que interrompa o uso do site e entre em
          contato pelos canais indicados na seção 14.
        </p>
      </section>

      <section>
        <h2>2. Quem somos</h2>
        <p>
          Este site é mantido pela <strong>{companyInfo.fullName}</strong>, inscrita no CNPJ
          sob o nº {companyInfo.cnpj}, que atua com a marca Geoforte em fundações profundas e
          contenções, com sede em {companyInfo.address.city} – {companyInfo.address.state}.
        </p>
      </section>

      <section>
        <h2>3. Uso do site</h2>
        <p>
          O conteúdo publicado tem caráter institucional e informativo: apresenta serviços,
          projetos de referência, a trajetória da empresa, artigos do blog e canais de contato.
          Você concorda em usar o site apenas para finalidades lícitas e em não:
        </p>
        <ul>
          <li>Tentar obter acesso não autorizado a sistemas ou dados da Geoforte;</li>
          <li>
            Reproduzir ou redistribuir o conteúdo do site sem autorização, exceto no que a seção 4
            permite e no que a licença de cada imagem de terceiros permitir (veja{" "}
            <a href="#creditos">Créditos de imagens</a>);
          </li>
          <li>Usar o site para envio de spam, phishing ou qualquer prática fraudulenta;</li>
          <li>
            Interferir no funcionamento normal do site por meio de scripts, robôs, coleta
            automatizada em massa ou ataques automatizados.
          </li>
        </ul>
      </section>

      <section>
        <h2>4. Blog e conteúdo técnico</h2>
        <p>
          Os artigos do blog têm finalidade <strong>educativa e informativa</strong>. Eles
          explicam conceitos e práticas de fundações em linguagem geral e citam normas técnicas da
          ABNT apenas como referência.
        </p>
        <p>
          Esse conteúdo <strong>não constitui projeto, laudo, parecer técnico, orçamento nem
          recomendação para um caso concreto</strong>, e não substitui a análise de um engenheiro
          habilitado, que considera a sondagem, as cargas, o entorno e as demais condições de
          cada obra. Decisões de projeto e de execução devem ser tomadas com base em estudo
          técnico próprio e na versão vigente das normas aplicáveis.
        </p>
        <p>
          Você pode compartilhar links para os artigos e citar trechos curtos, desde que indique
          a fonte e o endereço do artigo original.
        </p>
      </section>

      <section>
        <h2>5. Propriedade intelectual</h2>
        <p>
          A marca Geoforte, o símbolo, o logotipo e a identidade visual descrita na{" "}
          <Link href="/marca">página de identidade visual</Link> são de uso exclusivo da empresa.
          Os textos, os artigos, as fotos próprias e os desenhos feitos para este site também não
          podem ser reproduzidos, distribuídos ou usados comercialmente sem autorização por
          escrito, exceto no que a seção 4 permite.
        </p>
        <p>
          Ficam fora dessa regra os itens de terceiros: as fontes Space Grotesk e Manrope,
          distribuídas sob a licença SIL Open Font License, e as imagens de terceiros listadas em{" "}
          <a href="#creditos">Créditos de imagens</a>, que seguem as condições de cada uma e não
          podem ser reutilizadas sem a autorização de quem as detém.
        </p>
      </section>

      <section>
        <h2>6. Imagens ilustrativas e fotos de obras</h2>
        <p>
          Algumas imagens deste site são <strong>ilustrativas</strong> e foram geradas com
          inteligência artificial: o vídeo e a imagem de fundo do topo da página inicial, a imagem
          do topo do blog e as capas de artigos marcadas como “Imagem ilustrativa” (a lista está
          em <a href="#creditos">Créditos de imagens</a>). Elas servem para ambientar o conteúdo e{" "}
          <strong>não mostram obras, equipamentos, equipes ou clientes</strong> da Geoforte.
        </p>
        <p>
          As fotos da seção Projetos de referência, dos registros de obra e das páginas de
          serviço são fotos reais, apenas recortadas. A exceção é a foto do card Parque Shopping:
          ela é de divulgação do shopping, usada com autorização, e mostra o empreendimento
          pronto (veja{" "}
          <a href="#creditos">Créditos de imagens</a>).
        </p>
      </section>

      <section>
        <h2>7. Diagnóstico técnico e canais de atendimento</h2>
        <p>
          O formulário de contato e o atendimento pelo WhatsApp servem para iniciar uma conversa
          técnica sobre o seu projeto. O envio de dados por esses canais <strong>não
          constitui</strong> proposta comercial, orçamento vinculante ou contrato de prestação de
          serviços: esses instrumentos são formalizados separadamente, após a análise técnica da
          equipe de engenharia.
        </p>
        <p>
          Ao usar o formulário, você declara que as informações fornecidas são verdadeiras e que
          tem o direito de compartilhá-las. Para proteger o site, podemos limitar ou bloquear
          envios repetidos ou automatizados. O tratamento dos dados enviados está descrito na{" "}
          <Link href="/politica-de-privacidade">Política de Privacidade</Link>.
        </p>
      </section>

      <section>
        <h2>8. Links e serviços de terceiros</h2>
        <p>
          Este site tem links para serviços de terceiros, como WhatsApp, Google Maps, LinkedIn,
          Instagram, Facebook e Wikimedia Commons. Ao abrir um desses links, você sai do site da
          Geoforte e passa a seguir os termos e a política de privacidade do serviço. A Geoforte
          não responde pelo conteúdo nem pela disponibilidade desses serviços.
        </p>
      </section>

      <section>
        <h2>9. Disponibilidade e isenção de responsabilidade</h2>
        <p>
          Empregamos esforços razoáveis para manter o site disponível e as informações
          atualizadas e precisas, mas não garantimos a ausência de erros, interrupções ou
          imprecisões pontuais, nem o funcionamento ininterrupto. As informações técnicas
          apresentadas têm caráter geral e não substituem a análise de engenharia específica para
          cada projeto.
        </p>
      </section>

      <section>
        <h2>10. Contratos de prestação de serviço</h2>
        <p>
          A execução de serviços de fundação, projetos e demais soluções técnicas oferecidas pela
          Geoforte é regida por contratos específicos, negociados diretamente com cada cliente,
          que prevalecem sobre estes Termos de Uso em caso de conflito quanto ao objeto
          contratado.
        </p>
      </section>

      <section>
        <h2>11. Privacidade</h2>
        <p>
          O tratamento de dados pessoais feito por meio deste site segue a nossa{" "}
          <Link href="/politica-de-privacidade">Política de Privacidade</Link>, que integra estes
          Termos.
        </p>
      </section>

      <section>
        <h2>12. Alterações destes termos</h2>
        <p>
          Estes Termos de Uso podem ser atualizados para refletir mudanças legais, operacionais ou
          no próprio site. A data no topo desta página indica a versão vigente, e o uso continuado
          do site após a atualização indica que você a aceita.
        </p>
      </section>

      <section>
        <h2>13. Legislação aplicável e foro</h2>
        <p>
          Estes Termos seguem as leis brasileiras. Eventuais disputas serão resolvidas no foro da
          comarca de {companyInfo.address.city} – {companyInfo.address.state}, exceto quando a lei
          garantir a você o direito de usar o foro do seu domicílio, como nas relações de
          consumo.
        </p>
      </section>

      <section>
        <h2>14. Contato</h2>
        <p>
          Dúvidas sobre estes Termos de Uso podem ser encaminhadas para{" "}
          <a href={`mailto:${companyInfo.email}`}>{companyInfo.email}</a> ou pelo telefone{" "}
          {companyInfo.phone}.
        </p>
      </section>

      <section id="creditos">
        <h2>15. Créditos de imagens</h2>

        {thirdParty.length > 0 && (
          <>
            <h3>Fotos de terceiros</h3>
            {thirdParty.map((p) => {
              const c = p.credit!;
              if (c.kind === "autorizada") {
                return (
                  <p key={p.title}>
                    Foto de divulgação do <strong>{c.owner}</strong>, usada no card {p.title} da
                    seção Projetos de referência, com autorização do shopping. Todos os direitos
                    sobre a imagem pertencem a {c.owner}. A foto mostra o empreendimento pronto e
                    não registra a execução das fundações.
                  </p>
                );
              }
              return (
                <p key={p.title}>
                  <strong>“{c.title}”</strong>, de {c.author}, usada no card {p.title} da seção
                  Projetos de referência. Fonte:{" "}
                  <a href={c.source} target="_blank" rel="noopener noreferrer">
                    Wikimedia Commons
                  </a>
                  . Licença:{" "}
                  <a href={c.licenseUrl} target="_blank" rel="noopener noreferrer">
                    Creative Commons Atribuição-CompartilhaIgual 4.0 Internacional ({c.license})
                  </a>
                  . Alterações: {c.changes}; a versão alterada segue sob a mesma licença. A foto
                  mostra o empreendimento pronto e não registra a execução das fundações.
                </p>
              );
            })}
          </>
        )}

        <h3>Imagens geradas por inteligência artificial</h3>
        <ul>
          <li>Vídeo e imagem de fundo do topo da página inicial</li>
          <li>Imagem de fundo do topo do blog</li>
          {illustrativeCovers.map((p) => (
            <li key={p.slug}>
              Capa do artigo <Link href={`/blog/${p.slug}`}>{p.title}</Link>
            </li>
          ))}
        </ul>
        <p>
          São ilustrações. Não mostram obras, equipamentos, equipes ou clientes da Geoforte.
        </p>

        <h3>Fotos da Geoforte</h3>
        <p>
          As demais fotos de obras, equipamentos e do escritório foram fornecidas pela Geoforte.
        </p>
      </section>
    </LegalPage>
  );
}
