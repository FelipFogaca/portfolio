import "./styles/global.css";
import Hero from "./components/Hero/Hero";
import BottomNav from "./components/BottomNav/BottomNav";
import SocialLinks from "./components/SocialLinks/SocialLinks";
import Section from "./components/Section/Section";
import Projects from "./components/Projects/Projects";
import { profile, navItems } from "./data/profile";
import { projects } from "./data/projects";

export default function App() {
  return (
    <>
      <main>
        <Hero
          name={profile.name}
          role={profile.role}
          bio={profile.bio}
          photo={profile.photo}
        />

        <Section id="formacao" title="Formação">
          <ul>

            <li>
              <b>Ensino Médio</b>
              <br /> Cocluído em 2021
              <br /> EEB Professora Maria Amin Ganhem
            </li>

            <br />

            <li>
              <b>Ensino Superior em Análise e Desenvolvimento de Sistemas</b>
              <br /> Conclusão Prevista para <b>Jun/2027</b>
              <br /> Faculdade Senac Joinville
            </li>

            <br />

            <li>
              <b>Introdução ao Pacote Office</b>
              <br /> Conclusão em Jun/2016
              <br /> Escola Profissionalizante Visão do Futuro
            </li>

            <br />

            <li>
              <b>Montagem e manutenção de Hardware</b>
              <br /> Fev/Abril - 2015
              <br /> Master Brasil
            </li>

            <br />

            <li>
              <b>Gestão de Microeempresa</b>
              <br /> Realizado em 2018
              <br /> Ajorpeme
            </li>

            <br />

            <li>
              <b>Operador de paleteira elétrica</b>
              <br /> Realizado em 2023 com reciclagem em 2025
              <br /> Assessoritec
            </li>

            <br />

            <li>
              <b>Operador de empilhadeira à gás</b>
              <br /> Realizado em 2023 com reciclagem em 2025
              <br /> Assessoritec
            </li>

            <br />

            <li>
              <b>Produtividade: hábitos e práticas para o dia a dia</b>
              <br /> Conclusão Agosto/2024
              <br /> Alura
            </li>

            <br />

            <li>
              <b>Power BI Impressionador</b>
              <br /> Conclusão Prevista para <b>Dez/2026</b>
              <br /> Hashtag Treinamentos
            </li>

          </ul>
        </Section>

        <Section id="trajetoria" title="Trajetória Profissional">
          <ul>

            <li>
              <b>Fogaça Lanches</b> - 2017/2019
              <br />
              <b>Auxiliar de Cozinha / Atendimeto ao Público</b>
              <br />
              <br /> Na lanchonete dos meus pais foi minha primeira experiência Profissional
              e justamente por ser familiar acabei realizando um pouco de cada função ao longo do período que eles foram proprietários. Auxiliei na cozinha, desde
              a limpeza até mesmo na preparação dos lanches. Era garçom e também caixa. Auxiliava na organização dos mantimentos e listagem de itens para compra.
            </li>

            <br />

            <li>
              <b>Cheff Bolla</b> - 2019/2021
              <br />
              <b>Auxiliar de Cozinha / Atendimeto ao Público</b>
              <br />
              <br /> Comecei como cumim, porém em poucas semanas com meu bom desempenho virei garçom. Mesmo sendo de menor, acabei desempenhando muitas funções além a de garçom.
              Auxiliei na cozinha, desde a produção base, como na finalização e preparo dos pratos. Trabalhei no bar, onde conquistei a liberdade de criar drinks autorais, além de
              opções que não eram ofertadas no restaurante. Conquistei a confiança dos proprietários e acabei sendo gerente mesmo sem a formalização aos 17 anos, onde liderava a equipe
              como um todo, porém justamente pela falta de formalização das atividades realizadas acabei buscando novas oportunidades.
            </li>

            <br />

            <li>
              <b>Bull Prime</b> - 2020/2022
              <br />
              <b>Auxiliar de Cozinha / Atendimeto ao Público</b>
              <br />
              <br /> Assim como na minha experiência anterior trabalhei principalmente como garçom, porém pela experiência cheguei a substituir o Chef da cozinha em seus dias de folga, 
              trabalhei no bar. Como além de restaurante era um açougue aprendi muito sobre cortes de carne chegando a trabalhar como auxiliar de açougueiro cobrindo a folga de alguns colegas.
              Por motivos pessoais acabei tendo de mudar minha função, virando apenas vendedor de loja, pois assim trabalhava apenas em horário comercial. Sai da empresa por buscar um emprego
              que trabalhasse apenas em dias úteis e com oportunidades de crescimento.
            </li>

            <br />

            <li>
              <b>Bela Metais</b> - 2022/Atual
              <br />
              <b>Auxiliar de Expedição {"->"} Assistente de Logística {"->"} Analista de Logística</b>
              <br />
              <br /> Tive a oportunidade de iniciar num mundo completamente diferente da minha trajetória profissional, apesar de ter iniciado como separador, minhas atividades envolviam a separação
              de mercadorias, emissão de NF, embalagem, despacho e contato com clientes no momento de retirada. Em abril de 2024 recebi a oportunidade de evoluir na área assumindo o cargo de 
              assistente de logística, onde minhas principais tarefas foram a liberação de vendas, rastreamento, tratativa com transportadores e clientes. Consegui desempenhar um bom papel e evoluir
              até Assistente II, onde em Novembro de 2025 assumi o cargo de Analista de Logística, me tornando refência do setor, responsável pela negociação com parceiros logísticos, analista de desempenhos
              operacionais, responsável por alinhamentos internos entre setores. Obs em janeiro de 2025 deixamos de ter coordenador e nos dirigiamos diretamente ao nosso gestor. 
            </li>


          </ul>
        </Section>

        <Section id="projetos" title="Projetos">
          <Projects projects={projects} />
        </Section>


      </main>

      <BottomNav items={navItems} />
      <SocialLinks social={profile.social} />
    </>
  );
}