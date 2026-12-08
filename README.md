# Plantão do DBA - Pedro Vido

Blog pessoal sobre banco de dados, com foco em Oracle e Cloud, escrito por Pedro Vido, DBA com 9 anos de experiência e Oracle ACE Associate.

**Site:** https://pedrovidodba.com.br

![Página inicial do blog](docs/preview.png)

## O que tem aqui

- Posts em Markdown, um arquivo por publicação, na pasta `posts/`.
- Página única gerada por um script em Node.js, sem dependências e sem framework.
- Cartão de perfil fixo na lateral, com foto, bio, certificações e redes sociais.
- Busca, filtros por tecnologia e por assunto, e fundo animado.
- Instalável como app no iPhone (Adicionar à Tela de Início), com ícone próprio.
- Contador de acessos no rodapé.
- Publicação automática no Cloudflare Pages a cada `git push`.

## Como funciona

```
posts/*.md  +  config.json  +  template.html   --(node build.js)-->   dist/index.html
```

O `build.js` lê os posts, converte o Markdown e monta um único `dist/index.html`, junto com as imagens e os ícones. Essa pasta `dist/` é o que vai para a hospedagem.

## Rodar no seu computador

Requisitos: [Node.js](https://nodejs.org) 18 ou mais novo. Não há nada para instalar.

```
git clone https://github.com/SEU_USUARIO/plantao-do-dba.git
cd plantao-do-dba
node build.js
```

Depois abra o arquivo `dist/index.html` no navegador.

## Escrever um post

1. Copie `posts/_modelo.md` para um nome novo, por exemplo `posts/meu-post.md`.
2. Preencha o cabeçalho (título, data, tecnologia, assunto e resumo) e escreva o texto.
3. Coloque as imagens em `assets/posts/` e referencie com `![descrição](assets/posts/imagem.png)`.
4. Rode `node build.js` para conferir o resultado.

Enquanto o cabeçalho tiver `draft: true`, o post fica fora do site.

## Publicar

O repositório está conectado ao Cloudflare Pages. A cada push na branch `main`, o Cloudflare roda o build e publica o site no domínio.

```
git add .
git commit -m "novo post"
git push
```

Configuração do projeto no Cloudflare Pages:

| Campo | Valor |
| --- | --- |
| Build command | `node build.js` |
| Build output directory | `dist` |
| Production branch | `main` |
| Variável de ambiente (se o build falhar por
