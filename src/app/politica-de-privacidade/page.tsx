import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/legal/LegalPage";
import CookiePreferencesButton from "@/components/analytics/CookiePreferencesButton";
import { companyInfo } from "@/lib/data";
import { GA_MEASUREMENT_ID } from "@/lib/site";

const description =
  "Como a Geoforte Fundações coleta, usa e protege os dados pessoais enviados pelo site, em conformidade com a LGPD.";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description,
  alternates: { canonical: "/politica-de-privacidade" },
  openGraph: {
    type: "website",
    url: "/politica-de-privacidade",
    title: "Política de Privacidade | Geoforte Fundações",
    description,
    locale: "pt_BR",
    siteName: companyInfo.name,
    images: ["/opengraph-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Política de Privacidade | Geoforte Fundações",
    description,
    images: ["/opengraph-image.png"],
  },
};

const a = companyInfo.address;

export default function PoliticaDePrivacidadePage() {
  return (
    <LegalPage
      title="Política de Privacidade"
      updatedAt="23 de dezembro de 2026"
      intro={`Esta Política explica quais dados pessoais a ${companyInfo.fullName}, que atua com a marca Geoforte, coleta por meio deste site, para quê, com quem os compartilha e quais direitos você tem sobre eles, conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018, LGPD).`}
    >
      <section>
        <h2>1. Quem é o controlador dos dados</h2>
        <p>
          O controlador dos dados pessoais tratados por meio deste site é a{" "}
          <strong>{companyInfo.fullName}</strong>, que atua com a marca Geoforte, inscrita no
          CNPJ sob o nº {companyInfo.cnpj}, com sede em {a.street}, {a.complement},{" "}
          {a.neighborhood}, {a.city} – {a.state}.
        </p>
      </section>

      <section>
        <h2>2. Quais dados coletamos</h2>
        <p>Coletamos dados pessoais nas seguintes situações:</p>
        <ul>
          <li>
            <strong>Formulário de diagnóstico técnico:</strong> nome, empresa, e-mail,
            telefone/WhatsApp, tipo de empreendimento e os detalhes do projeto que você optar
            por informar. Nome, empresa, e-mail e telefone são necessários para que possamos
            responder.
          </li>
          <li>
            <strong>Pesquisa de satisfação e depoimento (links enviados a clientes):</strong> nome, empresa,
            e-mail (opcional), obra, as notas dadas e os comentários. O comentário só é publicado
            se você marcar a autorização, e então com nome, cargo e empresa.
          </li>
          <li>
            <strong>Atendimento pelo WhatsApp:</strong> número de telefone e o conteúdo das
            mensagens trocadas com nossa equipe.
          </li>
          <li>
            <strong>Navegação:</strong> dados técnicos gerados automaticamente quando você acessa
            o site, como endereço IP, tipo de navegador e dispositivo, data e hora do acesso e
            páginas visitadas. Eles ficam nos registros (logs) do provedor de hospedagem e servem
            para a segurança e o funcionamento do site.
          </li>
          <li>
            <strong>Medição de audiência (somente se você aceitar):</strong> com o Google
            Analytics, registramos as páginas visitadas e interações como rolagem, cliques em
            links externos e de contato (WhatsApp, telefone e e-mail), downloads e o envio do
            formulário, além do tipo de navegador e de dispositivo e da localização aproximada.
            O site não envia ao Google Analytics nada do que você digita no formulário (nome,
            empresa, e-mail, telefone ou mensagem). Segundo o Google, o endereço IP é usado para
            estimar a localização e não é guardado no Google Analytics.
          </li>
          <li>
            <strong>Preferências:</strong> o tema (claro ou escuro) e a sua escolha sobre os
            cookies de análise ficam guardados no próprio navegador, apenas para lembrá-los na
            próxima visita.
          </li>
        </ul>
        <p>
          Não pedimos dados pessoais sensíveis. Pedimos que você também não os inclua no campo
          livre do formulário. A leitura do blog não exige cadastro nem coleta dados além dos de
          navegação e, se você aceitar, dos de medição de audiência descritos acima.
        </p>
      </section>

      <section>
        <h2>3. Para que usamos seus dados</h2>
        <ul>
          <li>Responder à sua solicitação de diagnóstico técnico e dar retorno sobre o seu projeto;</li>
          <li>Manter contato comercial e técnico durante a avaliação da sua obra;</li>
          <li>Avaliar e melhorar os nossos serviços com as respostas da pesquisa de satisfação e, só com a sua autorização expressa, publicar o seu comentário como depoimento;</li>
          <li>Proteger o site contra spam, abuso e uso automatizado indevido;</li>
          <li>Cumprir obrigações legais e regulatórias;</li>
          <li>Medir a audiência do site e entender o que melhorar, quando você aceita os cookies de análise;</li>
          <li>Manter a segurança, a estabilidade e a experiência de navegação no site.</li>
        </ul>
        <p>
          Não usamos seus dados para decisões automatizadas que produzam efeitos sobre você, nem
          para perfilamento publicitário.
        </p>
      </section>

      <section>
        <h2>4. Base legal</h2>
        <p>Cada uso dos seus dados tem uma base legal do art. 7º da LGPD:</p>
        <ul>
          <li>
            <strong>Responder ao pedido de diagnóstico e conversar sobre a obra:</strong>{" "}
            procedimentos preliminares de um contrato, a seu pedido (inciso V), quando você
            contrata em nome próprio; ou legítimo interesse da Geoforte em responder a quem a
            procura (inciso IX), quando você fala em nome de uma empresa.
          </li>
          <li>
            <strong>Proteger o site contra spam e abuso e manter os registros técnicos de acesso:</strong>{" "}
            legítimo interesse (inciso IX).
          </li>
          <li>
            <strong>Guardar documentos quando o contato vira contrato:</strong> cumprimento de
            obrigação legal (inciso II) e exercício regular de direitos (inciso VI).
          </li>
          <li>
            <strong>Pesquisa de satisfação e depoimento:</strong> legítimo interesse da Geoforte em avaliar e
            melhorar o serviço prestado (inciso IX). A publicação do comentário como depoimento
            depende do seu consentimento (inciso I), que pode ser retirado a qualquer momento.
          </li>
          <li>
            <strong>Medir a audiência com o Google Analytics:</strong> consentimento (inciso I),
            que você pode retirar a qualquer momento em Preferências de cookies.
          </li>
        </ul>
        <p>
          Quando usamos o legítimo interesse, tratamos só os dados necessários para aquela
          finalidade, e você pode se opor pelo canal da seção 12.
        </p>
      </section>

      <section>
        <h2>5. Como o formulário funciona</h2>
        <p>
          Quando você envia um formulário (o de diagnóstico, a pesquisa de satisfação ou o depoimento), os dados vão ao servidor do site e seguem por e-mail,
          pelo serviço de envio Resend, para a equipe da Geoforte. O site não tem banco de dados
          próprio: o pedido fica na caixa de e-mail que o recebe, numa cópia técnica no serviço
          de envio pelo prazo desse serviço e, se a conversa continuar, nos registros de
          atendimento da empresa.
        </p>
        <p>
          Para evitar abuso, o servidor guarda por pouco tempo, só na memória, o endereço IP e o
          horário das tentativas recentes de envio, sem gravar isso em banco de dados ou
          arquivo. O formulário também tem um campo invisível que só robôs preenchem.
        </p>
      </section>

      <section>
        <h2>6. Com quem compartilhamos seus dados</h2>
        <p>Não vendemos nem alugamos seus dados. Compartilhamos só o necessário com:</p>
        <ul>
          <li>
            <strong>Vercel</strong> (hospedagem): publica o site, recebe o envio do formulário e
            guarda registros técnicos de acesso. Atua como operadora.
          </li>
          <li>
            <strong>Resend</strong> (envio de e-mail): entrega à Geoforte o pedido feito no
            formulário. Atua como operadora.
          </li>
          <li>
            <strong>Provedor de e-mail da empresa:</strong> guarda os e-mails recebidos pela
            Geoforte. Atua como operador.
          </li>
          <li>
            <strong>Google</strong> (Google Analytics): só se você aceitar os cookies de análise.
            Atua como operador.
          </li>
          <li>
            <strong>WhatsApp (Meta):</strong> se você escolher falar pelo WhatsApp, a conversa
            acontece na plataforma da Meta, que trata os dados conforme os próprios termos e a
            própria política de privacidade. A mensagem que você escreve na janela do WhatsApp do
            site abre direto no aplicativo e não passa pelo nosso servidor.
          </li>
          <li>
            <strong>Autoridades públicas:</strong> quando a lei, uma ordem judicial ou uma
            requisição de autoridade competente exigir.
          </li>
        </ul>
      </section>

      <section>
        <h2>7. Transferência internacional de dados</h2>
        <p>
          Vercel, Resend e Google têm servidores fora do Brasil, principalmente nos Estados
          Unidos, e os dados enviados pelo site podem ser tratados lá. Essas transferências
          seguem o art. 33 da LGPD, com base nos termos de proteção de dados que esses
          prestadores oferecem. Você pode pedir mais informações pelo canal da seção 12.
        </p>
      </section>

      <section>
        <h2>8. Por quanto tempo guardamos seus dados</h2>
        <ul>
          <li>
            <strong>Pedidos do formulário e conversas que não viraram contrato:</strong> pelo
            tempo necessário para concluir o atendimento. Depois disso, são apagados.
          </li>
          <li>
            <strong>Se o contato virar contrato:</strong> pelo prazo que a lei exige para
            documentos fiscais e contratuais e para a defesa em eventual processo.
          </li>
          <li>
            <strong>Respostas da pesquisa de satisfação e depoimentos:</strong> enquanto forem úteis para
            melhorar o serviço. Comentários publicados com autorização ficam no ar até você pedir
            a retirada.
          </li>
          <li>
            <strong>Cópia técnica do e-mail no serviço de envio:</strong> pelo prazo definido por
            esse serviço.
          </li>
          <li>
            <strong>Dados do Google Analytics:</strong> por 14 meses, prazo configurado na
            ferramenta. O prazo dos dados de um visitante recomeça a cada nova visita dele ao site.
          </li>
          <li>
            <strong>Registros técnicos de acesso na hospedagem:</strong> pelo prazo limitado
            definido pelo provedor.
          </li>
          <li>
            <strong>Preferências guardadas no seu navegador:</strong> até você apagá-las.
          </li>
        </ul>
      </section>

      <section id="cookies">
        <h2>9. Cookies e armazenamento no navegador</h2>
        <p>Este site usa poucos itens no seu navegador:</p>
        <ul>
          <li>
            <strong>geoforte-consent</strong> (armazenamento local, da Geoforte): guarda sua
            escolha sobre os cookies de análise. Fica até você apagar os dados do site no
            navegador. Necessário.
          </li>
          <li>
            <strong>geoforte-theme</strong> (armazenamento local, da Geoforte): guarda o tema
            claro ou escuro, se você mudar. Fica até você apagar. Funcional.
          </li>
          <li>
            <strong>_ga</strong> e <strong>_ga_{GA_MEASUREMENT_ID.replace(/^G-/, "")}</strong> (cookies do
            Google Analytics): distinguem visitantes e visitas. Duram até 2 anos. Só são criados
            se você aceitar.
          </li>
          <li>
            <strong>Cookie de segurança da hospedagem:</strong> quando a verificação de segurança
            da Vercel aparece, ela pode gravar um cookie técnico que confirma que o acesso vem de
            um navegador, e não de um robô. Necessário para a segurança do site.
          </li>
        </ul>
        <p>
          Se você recusar, a etiqueta do Google Analytics nem é carregada, e nada é enviado ao
          Google. Não usamos cookies de publicidade.
        </p>
        <p>
          Você pode mudar sua escolha a qualquer momento em{" "}
          <CookiePreferencesButton className="text-brand-ink underline underline-offset-2" />,
          aqui ou no rodapé do site. Se recusar depois de ter aceitado, os cookies do Google
          Analytics deste site são apagados e a página recarrega sem ele. Você também pode apagar
          cookies e dados do site nas configurações do navegador.
        </p>
      </section>

      <section>
        <h2>10. Seus direitos como titular dos dados</h2>
        <p>Nos termos do art. 18 da LGPD, você pode:</p>
        <ul>
          <li>Confirmar se tratamos dados seus;</li>
          <li>Acessar os seus dados;</li>
          <li>Corrigir dados incompletos, inexatos ou desatualizados;</li>
          <li>
            Pedir a anonimização, o bloqueio ou a eliminação de dados desnecessários, excessivos
            ou tratados em desconformidade com a LGPD;
          </li>
          <li>Pedir a portabilidade dos dados a outro fornecedor, conforme a regulamentação da ANPD;</li>
          <li>Pedir a eliminação dos dados tratados com base no seu consentimento;</li>
          <li>Saber com quem compartilhamos seus dados;</li>
          <li>
            Saber que pode não dar o consentimento e o que acontece se não der: recusar os
            cookies de análise não muda nada no uso do site;
          </li>
          <li>Revogar o consentimento a qualquer momento;</li>
          <li>Se opor a um tratamento feito sem consentimento, se ele descumprir a LGPD;</li>
          <li>Reclamar à Autoridade Nacional de Proteção de Dados (ANPD).</li>
        </ul>
        <p>
          Para exercer qualquer desses direitos, use o canal da seção 12. Respondemos aos pedidos
          de confirmação e de acesso em até 15 dias, como prevê o art. 19 da LGPD.
        </p>
      </section>

      <section>
        <h2>11. Segurança da informação</h2>
        <p>
          Adotamos medidas técnicas e administrativas razoáveis para proteger seus dados contra
          acesso não autorizado, perda, alteração ou divulgação indevida, como conexão
          criptografada (HTTPS), validação dos dados no servidor e verificação contra robôs.
          Nenhum sistema é imune a falhas. Se houver um incidente de segurança que possa causar
          risco ou dano relevante a você, comunicaremos a ANPD e as pessoas afetadas, como manda o
          art. 48 da LGPD.
        </p>
      </section>

      <section>
        <h2>12. Como falar com a gente sobre privacidade</h2>
        <p>
          Para exercer seus direitos ou tirar dúvidas sobre seus dados pessoais, escreva para{" "}
          <a href={`mailto:${companyInfo.email}`}>{companyInfo.email}</a> ou ligue para{" "}
          {companyInfo.phone}. Antes de entregar dados, podemos pedir uma informação que confirme
          a sua identidade.
        </p>
      </section>

      <section>
        <h2>13. Crianças e adolescentes</h2>
        <p>
          Este site é voltado a profissionais e empresas do setor da construção e não se destina
          a menores de 18 anos. Não coletamos intencionalmente dados de crianças e adolescentes.
        </p>
      </section>

      <section>
        <h2>14. Alterações desta política</h2>
        <p>
          Esta Política pode ser atualizada para refletir mudanças no site ou na legislação. A
          data no topo desta página indica a versão vigente. Veja também os{" "}
          <Link href="/termos-de-uso">Termos de Uso</Link>.
        </p>
      </section>
    </LegalPage>
  );
}
