// Camada de dados dos projetos.
// Para adicionar um novo projeto, copie um dos objetos abaixo e ajuste os campos.
// Para trocar a imagem, substitua o arquivo em /public/projects (mantendo o nome)
// ou aponte "image" para outro caminho.

export const projects = [
  {
    id: "frontend-entrega-final",
    title: "Frontend - Entrega Final",
    image: "/projects/frontend-entrega-final.jpg",
    description:
      "Trabalho de entrega final desenvolvido na matéria de Frontend com o intuito de consumir uma Api, qual foi desenvolvida por nós mesmos na matéria de Backend. O projeto consiste num sistema de gestão de gastos, contendo Dashboard para visualização, categorização dos gastos e também o status do mesmo.",
    link: "https://github.com/FelipFogaca/Frontend_Entrega-final",
  },
  {
    id: "testes-qa",
    title: "RouteX",
    image: "/projects/testes-qa.jpg",
    description:
      "Trabalho desenvolvido na semana acadêmica do 3º semestre do curso. O projeto consiste num sistema de roteirização de entrega a partir do XML da nota fiscal, como também, a criação de uma planilha em excel para controle. O projeto surgiu com o intuito de reduzir o tempo de preparação para as entregas.",
    link: "https://github.com/FelipFogaca/RouteX",
  },
];
