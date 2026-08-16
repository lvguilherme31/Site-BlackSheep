# Black Sheep AI — código-fonte

Este arquivo contém o código-fonte da landing page da Black Sheep AI.

## Estrutura

O código principal está em `client/src`. A página inicial está em `client/src/pages/Home.tsx`, os estilos globais estão em `client/src/index.css` e a configuração da aplicação está em `client/src/App.tsx`.

## Abrir localmente

É necessário ter Node.js instalado. Dentro da pasta do projeto, execute:

```bash
pnpm install
pnpm dev
```

Depois abra o endereço local indicado pelo Vite no terminal.

## Nota sobre assets

A logo original está incluída em `assets-source/black-sheep-logo.png`. Os fundos visuais gerados e a logo usada no ambiente Manus são referenciados por caminhos `/manus-storage/...` no código, porque esses assets ficam associados ao projecto publicado.
