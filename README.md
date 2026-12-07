# Dev Academy — Catálogo de Cursos

## Sobre o projeto

O Dev Academy é uma aplicação de catálogo de cursos de tecnologia desenvolvida com React, Vite, React Router e Tailwind CSS.

O projeto tem como objetivo praticar a criação de aplicações de múltiplas páginas utilizando o conceito de Single Page Application (SPA), permitindo a navegação entre páginas sem o recarregamento completo do navegador.

## Tecnologias utilizadas

- React
- JavaScript
- Vite
- React Router DOM
- Tailwind CSS 3
- HTML

## Funcionalidades

- Página inicial.
- Listagem de cursos.
- Pesquisa de cursos por nome.
- Página de detalhes de cada curso.
- Rotas dinâmicas utilizando parâmetros.
- Captura de parâmetros com useParams.
- NavBar fixa e responsiva.
- Identificação de links ativos com NavLink.
- Layout compartilhado utilizando Outlet.
- Tratamento de cursos inexistentes.
- Página de erro 404.

## Rotas da aplicação

| Rota | Descrição |
|---|---|
| / | Página inicial |
| /cursos | Listagem de cursos |
| /curso/:id | Detalhes de um curso |
| * | Página não encontrada |

## Componentes desenvolvidos

- **NavBar:** menu de navegação com links ativos.
- **Footer:** rodapé compartilhado.
- **CardCurso:** apresentação dos cursos.
- **Layout:** estrutura compartilhada utilizando Outlet.
- **Home:** página inicial.
- **Listagem:** apresentação e pesquisa dos cursos.
- **Detalhes:** apresentação de informações de um curso específico.
- **NotFound:** tratamento de páginas inexistentes.
- **App:** configuração das rotas.

## Como executar

1. Clone o repositório.
2. Execute `npm install` para instalar as dependências.
3. Execute `npm run dev` para iniciar a aplicação.
4. Acesse o endereço disponibilizado pelo Vite.

## Reflexão

**Qual a diferença entre o roteamento tradicional do HTML e o roteamento de uma SPA com React Router?**

No roteamento tradicional do HTML, cada página geralmente possui seu próprio arquivo HTML. Quando o usuário acessa outra página através de um link, o navegador solicita um novo documento ao servidor e realiza seu carregamento.

Em uma Single Page Application, a aplicação utiliza um documento HTML principal e modifica dinamicamente o conteúdo exibido conforme a rota acessada.

O React Router permite controlar essa navegação através de componentes como BrowserRouter, Routes, Route, Link e NavLink, sem a necessidade de recarregar completamente a página durante a navegação interna.

Essa abordagem proporciona uma experiência mais fluida, permite preservar estados de componentes que permanecem montados e facilita a reutilização de elementos compartilhados, como cabeçalhos e rodapés.

Além disso, o React Router permite criar rotas dinâmicas, capturando parâmetros da URL através do hook useParams. Dessa forma, uma única página de detalhes pode apresentar informações diferentes de acordo com o identificador recebido.

Por outro lado, aplicações SPA exigem atenção à configuração do servidor para que rotas internas também funcionem quando acessadas diretamente ou recarregadas.

## Limitações

Os dados dos cursos são armazenados em um array local. A aplicação não possui integração com banco de dados, autenticação ou plataforma real de ensino.

## Objetivo de aprendizagem

Compreender o funcionamento do React Router, a navegação entre páginas, a criação de rotas dinâmicas, a reutilização de layouts e o desenvolvimento de Single Page Applications.
