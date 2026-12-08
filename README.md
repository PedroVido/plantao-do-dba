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
- Publicação automática no GitHub Pages a cada `git push`.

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

O repositório tem um workflow em `.github/workflows/deploy.yml`. A cada push na branch `main`, o GitHub Actions roda o build e publica a pasta `dist/` no GitHub Pages.

```
git add .
git commit -m "novo post"
git push
```

Para ativar, vá em **Settings > Pages** e escolha **Source: GitHub Actions**. O guia completo, com domínio próprio, está em [GUIA.md](GUIA.md).

## Estrutura

```
posts/            um arquivo .md por post
assets/           foto, selos das certificações, ícones e imagens dos posts
config.json       nome do blog, perfil, tecnologias e assuntos
template.html     página (HTML, CSS e JavaScript)
build.js          gera o dist/index.html
GUIA.md           guia técnico detalhado
```

## Ferramentas auxiliares

- `blogger-para-md.js`: converte a exportação do Blogger em posts Markdown.
- `baixar-imagens.js`: baixa para o projeto as imagens que os posts ainda buscam em servidores externos.
- `aplicar-revisao.js`: aplica correções ortográficas a partir do `revisao.json`.

## Autor

**Pedro Vido** é DBA Oracle e Multi Cloud na Accenture Brasil, formado pelo Centro Universitário de Jaguariúna e pós-graduado em Banco de Dados Oracle pela Metrocamp em parceria com a IBTA.

- [LinkedIn](https://www.linkedin.com/in/pedrohvido/)
- [Instagram](https://www.instagram.com/pedrohvido/)

## Licença

Os textos e as imagens dos posts são de autoria de Pedro Vido, todos os direitos reservados. Para reutilizar o conteúdo, entre em contato.
