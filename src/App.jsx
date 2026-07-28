import "./styles/global.css";
import Hero from "./components/Hero/Hero";
import BottomNav from "./components/BottomNav/BottomNav";
import SocialLinks from "./components/SocialLinks/SocialLinks";
import Section from "./components/Section/Section";
import { profile, navItems } from "./data/profile";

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
          <li> <b>Ensino Médio</b> <br/> Cocluído em 2021 <br/> EEB Professora Maria Amin Ganhem</li>

          <br/>

          <li> <b>Ensino Superior em Análise e Desenvolvimento de Sistemas</b> <br/> Conclusão Prevista para <b>Jun/2027</b> <br/> Faculdade Senac Joinville</li>
          </ul>
        </Section>

        <Section id="trajetoria" title="Trajetória Profissional">
          <ul>

          <li>
              <b>Fogaça Lanches</b> - 2017/2019 
           <br/>
              <b>Auxiliar de Cozinha / Atendimeto ao Público</b> 
            <br/> 
            <br/> Na lanchonete dos meus pais foi minha primeira experiência Profissional
           e justamente por ser familiar acabei realizando um pouco de cada função ao longo do período que eles foram proprietários. Auxiliei na cozinha, desde 
           a limpeza até mesmo na preparação dos lanches. Era garçom e também caixa. Auxiliava na organização dos mantimentos e listagem de itens para compra.
          </li>
          
          <br/>

          <li>
              <b>Cheff Bolla</b> - 2019/2021 
           <br/>
              <b>Auxiliar de Cozinha / Atendimeto ao Público</b> 
            <br/> 
            <br/> Na lanchonete dos meus pais foi minha primeira experiência Profissional
           e justamente por ser familiar acabei realizando um pouco de cada função ao longo do período que eles foram proprietários. Auxiliei na cozinha, desde 
           a limpeza até mesmo na preparação dos lanches. Era garçom e também caixa. Auxiliava na organização dos mantimentos e listagem de itens para compra.
          </li>
          
          <br/>

          <li>
              <b>Bull Prime</b> - 2021/2022 
           <br/>
              <b>Auxiliar de Cozinha / Atendimeto ao Público</b> 
            <br/> 
            <br/> Na lanchonete dos meus pais foi minha primeira experiência Profissional
           e justamente por ser familiar acabei realizando um pouco de cada função ao longo do período que eles foram proprietários. Auxiliei na cozinha, desde 
           a limpeza até mesmo na preparação dos lanches. Era garçom e também caixa. Auxiliava na organização dos mantimentos e listagem de itens para compra.
          </li>

          <br/>

          <li>
              <b>Bela Metais</b> - 2022/Atual
           <br/>
              <b>Auxiliar de Expedição -> Assistente de Logística -> Analista de Logística</b> 
            <br/> 
            <br/> Na lanchonete dos meus pais foi minha primeira experiência Profissional
           e justamente por ser familiar acabei realizando um pouco de cada função ao longo do período que eles foram proprietários. Auxiliei na cozinha, desde 
           a limpeza até mesmo na preparação dos lanches. Era garçom e também caixa. Auxiliava na organização dos mantimentos e listagem de itens para compra.
          </li>

          
          </ul>
        </Section>

        <Section id="projetos" title="Projetos">
          <p>Seu texto aqui, ou uma lista de experiências.</p>
        </Section>


      </main>

      <BottomNav items={navItems} />
      <SocialLinks social={profile.social} />
    </>
  );
}