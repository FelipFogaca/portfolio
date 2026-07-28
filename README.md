# Portfólio

Site portfólio inicial em React, organizado em camadas para facilitar a evolução.

## Estrutura

```
src/
  data/               → informações do perfil (nome, bio, links) — edite aqui primeiro
    profile.js
  components/
    Hero/             → tela inicial (foto + bio)
    BottomNav/        → menu inferior
    SocialLinks/      → ícones de redes sociais
    Section/          → seção genérica reutilizada por cada item do menu
  styles/
    variables.css     → paleta de cores e tipografia (azul marinho / preto)
    global.css        → reset e estilos base
  App.jsx             → une os componentes
  main.jsx            → ponto de entrada
public/
  profile.jpg         → troque este arquivo pela sua foto (mesmo nome)
```

## Como rodar

```bash
npm install
npm run dev
```

Abra o endereço mostrado no terminal (geralmente http://localhost:5173).

## Primeiras edições

1. **Sua foto**: substitua `public/profile.jpg` por uma foto sua (mantendo o nome, ou ajuste o caminho em `src/data/profile.js`).
2. **Seus dados**: edite `src/data/profile.js` — nome, área de atuação, bio e os links das redes sociais.
3. **Menu**: os itens do menu inferior também estão em `src/data/profile.js` (array `navItems`). Cada item vira automaticamente uma seção em `App.jsx`.
4. **Conteúdo de cada seção**: por enquanto "Trajetória Profissional", "Projetos", "Formação" e "Currículo" são seções placeholder (`components/Section`). Substitua cada uma por um componente próprio à medida que for adicionando conteúdo.
5. **Cores**: a paleta fica toda em `src/styles/variables.css` — para ajustar os tons de azul marinho e preto, mude só as variáveis lá.

## Tecnologias usadas

React + Vite, CSS puro (variáveis CSS) e `react-icons` para os símbolos de LinkedIn, GitHub, Gmail, WhatsApp e Instagram.
