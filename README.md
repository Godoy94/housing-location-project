# Homes

Aplicação para procurar imóveis para alugar, abrir um anúncio e enviar uma candidatura. O ponto de partida é o tutorial [Build your first Angular app](https://angular.dev/tutorials/first-app), da documentação do Angular. Nesta versão a busca, os filtros e o layout responsivo são próprios do repositório, e os dados saem de um JSON estático para o demo funcionar na Vercel sem `json-server`.

Repositório de [Gustavo Godoy](https://github.com/Godoy94).

## Capturas de tela

![Página inicial com busca e cartões de imóveis](docs/home.png)

![Detalhe de um imóvel com formulário de candidatura](docs/details.png)

## O que a aplicação faz

- Lista 10 imóveis com foto, cidade, unidades disponíveis, Wi-Fi e lavanderia
- Busca por cidade, estado ou nome, atualizada enquanto a pessoa digita
- Filtra por Wi-Fi, lavanderia e unidades disponíveis, e mostra quantos resultados restam
- Avisa quando nenhum imóvel corresponde e permite limpar os filtros
- Abre o detalhe do imóvel e valida o formulário de candidatura antes de confirmar
- Trata id inexistente e rotas desconhecidas
- Funciona no celular: busca, cartões e formulário cabem na largura da tela

A candidatura não é enviada a um servidor. A confirmação aparece na página, e o mesmo registro vai para o console do navegador.

## Stack

- Angular 17 (componentes standalone, roteador e formulários reativos)
- TypeScript 5.2
- CSS
- Dados em `src/assets/locations.json` (os mesmos anúncios do tutorial)
- Fotos servidas pelos endereços publicados no tutorial da Angular

## Como rodar

É preciso Node.js 18.13 ou mais recente e npm. O projeto foi instalado e compilado com Node.js 22.

```bash
npm install
npm start
```

Abra [http://localhost:4200](http://localhost:4200).

Build de produção:

```bash
npm run build
```

Os arquivos ficam em `dist/browser`.

## Deploy na Vercel

O `vercel.json` já define:

- comando de build: `npm run build`
- pasta de saída: `dist/browser`
- rewrite de SPA, para um recarregamento em `/details/1` continuar na aplicação

Passos:

1. Importe este repositório na Vercel.
2. Se a interface pedir, confirme o comando de build e a pasta de saída acima.
3. Faça o deploy. Não há variável de ambiente nem API para configurar.

## Demo

Ainda não há um endereço publicado. Depois do primeiro deploy, substitua esta frase pela URL do projeto.

## Licença

MIT, conforme o campo `license` em `package.json`.
