# Nextjs-pdf

Este projeto é um visualizador de arquivos PDF construído com [Next.js](https://nextjs.org/), [React](https://react.dev/) e [react-pdf](https://github.com/wojtekmaj/react-pdf). Ele permite que usuários carreguem e visualizem arquivos PDF diretamente no navegador, com uma interface moderna e responsiva.

## Funcionalidades

- **Upload de PDF:** Permite ao usuário selecionar e carregar um arquivo PDF do seu computador.
- **Visualização de PDF:** Exibe o PDF carregado na tela, utilizando o componente [`ReactPDF`](src/components/ReactPDF.tsx).
- **Navegação entre páginas:** (Se implementado) Possibilidade de navegar entre as páginas do PDF.
- **Interface responsiva:** Layout dividido em duas colunas, com área de upload e área de visualização.

## Tecnologias Utilizadas

- [Next.js](https://nextjs.org/) (App Router)
- [React](https://react.dev/)
- [react-pdf](https://github.com/wojtekmaj/react-pdf)
- [Tailwind CSS](https://tailwindcss.com/) (para estilização)
- TypeScript

## Como rodar o projeto

1. Instale as dependências:

   ```bash
   pnpm install
   # ou
   npm install
   # ou
   yarn install
   ```

2. Rode o servidor de desenvolvimento:

   ```bash
   npm run dev
   # ou
   yarn dev
   # ou
   pnpm dev
   # ou
   bun dev
   ```

3. Abra [http://localhost:3000](http://localhost:3000) no seu navegador para ver o resultado.

## Estrutura do Projeto

A estrutura do projeto é a seguinte:

```
nextjs-pdf/
├── app/                       # Diretório principal do aplicativo Next.js
│   ├── page.tsx               # Página principal
│   └── components/            # Componentes reutilizáveis
│        ├── ReactPdf          # Componente responsavel por exibir pdf
│        └── NavigationPage    # Componente de paginação
├── public/                    # Arquivos estáticos
├── styles/                    # Estilos globais
├── package.json               # Dependências e scripts do projeto
└── ...
```

## Aprendizado e Referências

Para aprender mais sobre as tecnologias utilizadas, consulte os seguintes recursos:

- [Documentação do Next.js](https://nextjs.org/docs) - aprenda sobre os recursos e a API do Next.js.
- [Aprenda Next.js](https://nextjs.org/learn) - um tutorial interativo de Next.js.
- [Documentação do React](https://reactjs.org/docs/getting-started.html) - aprenda sobre os recursos e a API do React.
- [react-pdf - GitHub](https://github.com/wojtekmaj/react-pdf) - documentação e exemplos do react-pdf.
- [Tailwind CSS - Documentação](https://tailwindcss.com/docs) - aprenda sobre como usar o Tailwind CSS.

## Implantação

A maneira mais fácil de implantar seu aplicativo Next.js é usar a [Plataforma Vercel](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme), criada pelos desenvolvedores do Next.js.

Consulte nossa [documentação de implantação do Next.js](https://nextjs.org/docs/app/building-your-application/deploying) para mais detalhes.
