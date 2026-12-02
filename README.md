# Instalar a Sofia

Páginas de instalação com um clique das três Sofias públicas, com a identidade da Academia Criadores do Futuro.

| Página | Idioma | Plugin |
|---|---|---|
| `br/` | Português do Brasil | `sofia-br` |
| `latam/` | Español latinoamericano | `sofia-latam` |
| `english/` | American English | `sofia-english` |
| raiz (`index.html`) | Escolha do idioma | os três |

Os plugins vêm do marketplace público [`Criadores-do-Futuro/sofia-plugins`](https://github.com/Criadores-do-Futuro/sofia-plugins).

## Como publicar

É só HTML e CSS. Não tem build, dependência nem variável de ambiente: a pasta funciona como está.

**GitHub Pages (o mais simples):**

1. No repositório, abra **Settings › Pages**.
2. Em **Source**, escolha **Deploy from a branch**, a branch `main` e a pasta `/ (root)`. Salve.
3. Em um ou dois minutos o endereço aparece no topo da mesma tela. As páginas ficam em `/br/`, `/latam/` e `/english/`.

**Outra hospedagem (Vercel, Netlify, Hostinger, servidor próprio):** suba a pasta inteira como site estático, sem comando de build.

**Domínio próprio:** em GitHub Pages, preencha **Custom domain** na mesma tela e crie no DNS o registro que ela indicar.

## O que cada botão faz

- **Instalar no Claude:** abre `claude.ai/desktop/customize/plugins/new` com o marketplace e o plugin já preenchidos. A pessoa clica em Sincronizar. É o mesmo formato que a Anthropic usa nas páginas de plugin dela; se o Claude mudar esse endereço, a tela abre sem o preenchimento, e o caminho manual está em "Se algo falhar".
- **Instalar no ChatGPT:** abre `codex://new?prompt=...`, o Codex dentro do app do ChatGPT no computador, com o pedido de instalação escrito. A pessoa aperta Enter. Sem o app instalado, o link não abre nada: por isso "Se algo falhar" traz os comandos do terminal.
- **Se algo falhar:** o caminho pelo menu do Claude e os comandos do Claude Code e do Codex, com botão de copiar.

## Arquivos

```
index.html            escolha do idioma
br/index.html         página em português
latam/index.html      página em espanhol
english/index.html    página em inglês
assets/estilo.css     cores, fontes e layout (um arquivo para as três)
assets/copiar.js      botão de copiar dos comandos
assets/banner-*.webp  banner da Academia (computador e celular)
assets/icone.png      ícone da aba
```

## Para mudar um texto

Cada página é um arquivo HTML simples. Os textos estão em português, espanhol e inglês dentro de cada `index.html`. As cores e as fontes ficam no topo de `assets/estilo.css`.

## Identidade visual

Banners e cores da pasta de banners da Academia Criadores do Futuro: roxo `#67244d`, creme, papel quadriculado e fonte pixelada nas etiquetas. Fontes do Google Fonts: Federo (títulos) e Silkscreen (etiquetas), escolhidas por serem parecidas com as do logo. Se a Academia tiver os arquivos das fontes originais, basta trocar as duas famílias no `estilo.css` e no `<link>` de cada página.
