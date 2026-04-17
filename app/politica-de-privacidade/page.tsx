import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import type { Metadata } from 'next';

const canonical = 'https://jeffymesquita.dev/politica-de-privacidade';

export const metadata: Metadata = {
  title: 'Política de Privacidade — Placar de Judô e Timer Tabata',
  description:
    'Política de privacidade do aplicativo Placar de Judô e Timer Tabata (Google Play). Informações sobre dados, LGPD e prestadores de serviço.',
  alternates: { canonical },
  openGraph: {
    title: 'Política de Privacidade — Placar de Judô e Timer Tabata',
    description:
      'Política de privacidade do aplicativo para Android. Transparência sobre tratamento de dados e direitos do titular.',
    url: canonical,
    type: 'article',
  },
};

const article =
  'space-y-4 text-gray-300 [&_h2]:scroll-mt-24 [&_h2]:mt-10 [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-gray-100 [&_h2]:first:mt-0 [&_p]:leading-relaxed [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_a]:text-emerald-400 [&_a]:underline-offset-2 hover:[&_a]:underline [&_strong]:text-gray-100 [&_code]:rounded [&_code]:bg-white/10 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:text-sm [&_code]:text-emerald-200';

export default function PoliticaDePrivacidadePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#131316] text-gray-100 antialiased">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
          <article className={article}>
            <h1 className="mb-4 mt-0 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Política de Privacidade — Placar de Judô e Timer Tabata
            </h1>
            <p className="mt-0 text-sm text-gray-400">
              <strong className="text-gray-300">Última atualização:</strong> 16 de abril de 2026
            </p>

            <h2>1. Responsável pelo tratamento</h2>
            <p>
              O responsável pelo tratamento dos dados pessoais descritos nesta política é{' '}
              <strong>Jeferson Mesquita</strong>, pessoa física desenvolvedora do aplicativo. Para
              questões sobre privacidade ou exercício de direitos, contacte:{' '}
              <a href="mailto:je_2742@hotmail.com">je_2742@hotmail.com</a>.
            </p>

            <h2>2. Aplicativo abrangido</h2>
            <p>
              Esta política aplica-se ao aplicativo <strong>Placar de Judô e Timer Tabata</strong>,
              disponível na Google Play, com identificador de pacote Android{' '}
              <code>com.jeffymesquita.judoscoreboardtabata</code>. O app oferece funcionalidades de
              placar para judô e temporizador no estilo Tabata, com operação principalmente no seu
              dispositivo.
            </p>

            <h2>3. Dados que coletamos e como</h2>
            <p>
              O aplicativo foi concebido para funcionar <strong>sem conta de utilizador</strong>,{' '}
              <strong>sem início de sessão</strong> e, na versão descrita nesta política,{' '}
              <strong>sem ferramentas de analytics ou publicidade</strong> integradas por nós.
            </p>
            <ul>
              <li>
                <strong>Dados que você introduz no app:</strong> informações como nomes ou
                etiquetas exibidas no placar, pontuações e configurações do temporizador são
                processadas <strong>localmente no seu dispositivo</strong> para o funcionamento do
                app. Não enviamos esses conteúdos aos nossos servidores, porque não operamos backend
                próprio para essas funcionalidades na versão atual.
              </li>
              <li>
                <strong>Dados técnicos e de loja:</strong> ao instalar, atualizar ou usar o app
                pela Google Play, a Google pode processar dados técnicos e de utilização conforme a
                política da Google. Da mesma forma, para distribuir <strong>atualizações OTA</strong>{' '}
                (over-the-air) via Expo, o app pode comunicar com a infraestrutura da Expo; nesse
                fluxo podem ser tratados dados técnicos do dispositivo e da instalação, conforme a
                documentação e política de privacidade da Expo.
              </li>
            </ul>

            <h2>4. Finalidades do tratamento</h2>
            <ul>
              <li>
                <strong>Execução do aplicativo:</strong> permitir o uso do placar e do timer Tabata
                no dispositivo.
              </li>
              <li>
                <strong>Atualizações:</strong> entregar correções e melhorias através da Google Play
                e, quando aplicável, do serviço de atualizações Expo (ex.: <code>expo-updates</code>
                ).
              </li>
              <li>
                <strong>Cumprimento de obrigações legais</strong> e resposta a pedidos legítimos de
                autoridades, quando aplicável.
              </li>
            </ul>
            <p>
              As bases legais previstas na LGPD podem incluir execução de políticas de transparência
              e consentimento onde exigido, legítimo interesse na segurança e melhoria técnica do
              ecossistema de distribuição, e cumprimento de obrigação legal ou regulatória,
              conforme cada hipótese concreta.
            </p>

            <h2>5. Compartilhamento e prestadores (terceiros)</h2>
            <p>
              Não vendemos os seus dados pessoais. Podem intervir prestadores essenciais à
              distribuição e manutenção do app:
            </p>
            <ul>
              <li>
                <strong>Google Play</strong> — distribuição, atualizações e políticas da loja. Saiba
                mais:{' '}
                <a href="https://policies.google.com/privacy" rel="noopener noreferrer">
                  Política de Privacidade do Google
                </a>
                .
              </li>
              <li>
                <strong>Expo</strong> — serviços relacionados a builds e atualizações OTA, conforme
                a configuração do projeto. Saiba mais:{' '}
                <a href="https://expo.dev/privacy" rel="noopener noreferrer">
                  Privacidade na Expo
                </a>
                .
              </li>
            </ul>

            <h2>6. Transferência internacional</h2>
            <p>
              Os serviços da Google e da Expo podem envolver tratamento de dados em servidores
              localizados fora do Brasil, inclusive nos Estados Unidos ou na União Europeia,
              conforme as práticas e documentação de cada fornecedor. Recomendamos a leitura das
              políticas de privacidade citadas acima para detalhes sobre salvaguardas e bases
              jurídicas aplicáveis.
            </p>

            <h2>7. Segurança</h2>
            <p>
              Adotamos boas práticas de desenvolvimento para reduzir riscos, incluindo minimização de
              dados e ausência de backend próprio para o conteúdo do placar na versão atual. Nenhum
              mecanismo é absolutamente seguro; recomendamos manter o sistema operativo e o app
              atualizados.
            </p>

            <h2>8. Retenção</h2>
            <p>
              Os dados introduzidos por si no aplicativo permanecem no dispositivo enquanto o app os
              mantiver em armazenamento local ou até serem apagados por si (reinstalação do app ou
              limpeza de dados da aplicação podem eliminar essas informações). Dados tratados pela
              Google ou pela Expo seguem os prazos e políticas desses fornecedores.
            </p>

            <h2>9. Direitos dos titulares (Brasil — LGPD)</h2>
            <p>
              Nos termos da Lei nº 13.709/2018 (LGPD), consoante aplicável à atividade e ao papel de
              cada entidade no tratamento, você pode solicitar, entre outros:
            </p>
            <ul>
              <li>confirmação da existência de tratamento;</li>
              <li>acesso aos dados;</li>
              <li>correção de dados incompletos, inexatos ou desatualizados;</li>
              <li>anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em
                desconformidade;</li>
              <li>informação sobre entidades com as quais compartilhamos dados;</li>
              <li>revogação do consentimento, quando o tratamento tiver fundamento nele.</li>
            </ul>
            <p>
              Para pedidos relacionados ao tratamento sob nossa responsabilidade, utilize o
              e-mail{' '}
              <a href="mailto:je_2742@hotmail.com">je_2742@hotmail.com</a>. Para dados tratados
              exclusivamente pela Google ou pela Expo, poderá ser necessário contactar esses
              fornecedores diretamente. Em caso de dúvidas sobre seus direitos, você também pode
              consultar a Autoridade Nacional de Proteção de Dados (ANPD):{' '}
              <a href="https://www.gov.br/anpd" rel="noopener noreferrer">
                www.gov.br/anpd
              </a>
              .
            </p>

            <h2>10. Crianças e adolescentes</h2>
            <p>
              O aplicativo não se destina a recolher dados de forma específica de menores de 13
              anos. Pais ou responsáveis devem orientar o uso de dispositivos e aplicativos por
              crianças. Se tomar conhecimento de que tratamos dados de menor de forma indevida,
              contacte-nos para que possamos avaliar a situação.
            </p>

            <h2>11. Alterações desta política</h2>
            <p>
              Podemos atualizar este texto para refletir mudanças no app, nos prestadores ou na
              legislação. A data da última atualização será indicada no topo desta página. Recomendamos
              revisitar periodicamente esta política; alterações relevantes podem ser comunicadas por
              meios razoáveis (por exemplo, atualização na loja ou no site), quando aplicável.
            </p>

            <h2>12. Contato</h2>
            <p>
              Dúvidas sobre esta política ou sobre privacidade:{' '}
              <a href="mailto:je_2742@hotmail.com">je_2742@hotmail.com</a>
            </p>

            <hr className="my-10 border-white/10" />
            <p className="text-sm text-gray-500">
              Este documento tem caráter informativo e visa transparência junto a utilizadores e
              plataformas de distribuição. Não substitui aconselhamento jurídico. Se no futuro forem
              adicionadas funcionalidades que tratem dados pessoais de outra forma (por exemplo,
              analytics, contas na nuvem ou anúncios), esta política e o formulário «Segurança dos
              dados» (Data safety) na Google Play deverão ser atualizados para refletir a prática
              real.
            </p>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
