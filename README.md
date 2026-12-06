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

Cada página tem dois cartões, um por app, com o logo, um guia animado e a caixa com o endereço para copiar. Todo botão de instalar também copia `Criadores-do-Futuro/sofia-plugins` no mesmo clique, mostra a confirmação e recomeça o guia daquele app do passo 1.

| Cartão | Botão | Endereço | O que a pessoa faz |
|---|---|---|---|
| Claude | No app | `https://claude.ai/desktop/customize/plugins/new?marketplace=Criadores-do-Futuro/sofia-plugins&plugin=sofia-xx` | O app do Claude no computador abre a tela já preenchida. Clica em Sync, depois na Sofia e em Adicionar. Se o campo vier vazio, cola o endereço que o clique copiou. |
| Claude | No navegador | `https://claude.ai/customize/plugins/new?marketplace=...&plugin=sofia-xx` | O mesmo, no claude.ai. |
| ChatGPT | Copiar e abrir o ChatGPT | `codex://plugins/install/sofia-xx?marketplace=sofia-plugins` | O clique copia `Criadores-do-Futuro/sofia-plugins` e abre o app do ChatGPT. A pessoa segue a animação: Plugins › Adicionar › Adicionar um marketplace, cola em Origem, clica em Adicionar marketplace e, na Sofia, em Instalar plugin. |

- Os links do Claude seguem o formato que o próprio Claude usa para abrir a tela de plugins. Se o Claude mudar esse endereço, a tela abre sem o preenchimento, e o caminho manual está em "Se algo falhar".
- **Por que o ChatGPT é guiado e não preenchido:** o app do ChatGPT não tem link que adicione um marketplace (conferido na [lista oficial de links](https://learn.chatgpt.com/docs/reference/commands) e no próprio app). O `codex://plugins/install/...` abre a instalação quando o marketplace já está adicionado; quando não está, cai na página de Plugins, que é o passo 1 da animação. Pedir ao Codex por chat para instalar não funcionou nos testes.
- **Só no app do computador:** o chatgpt.com não aceita marketplace de fora, por isso o cartão do ChatGPT não tem botão "No navegador", e sim o link para baixar o app.
- **Os guias animados** (`assets/guia.js`) desenham a tela em SVG com os textos dos `data-*` de cada `<figure class="guia" data-guia="claude|chatgpt">`, e acendem os passos do `<ol data-guia-passos="…">` do mesmo app. No ChatGPT, os rótulos repetem os do app em pt-BR, es-419 e inglês. No Claude, o desenho segue o caminho Sync › Sofia › Adicionar (a tela de Personalizar do Claude não abre por automação, então o desenho não é cópia dela). Se um rótulo mudar no app, troque o `data-*` e o passo numerado da página. Cada guia pausa pelo botão, descansa fora da tela e, com "reduzir movimento" ligado no sistema, pula de alvo em alvo sem deslizar.
- **Quando a Sofia for publicada na loja da OpenAI:** dá para trocar o guia por um link direto da loja, nas três páginas.
- **Se algo falhar:** o caminho pelo menu do Claude e os comandos do Claude Code e do Codex, com botão de copiar.

## Ver as páginas antes de publicar

Abrir o `index.html` com dois cliques não funciona: o navegador bloqueia o CSS e as imagens de `assets/` quando a página vem direto do disco. Sirva a pasta por um servidor local:

```
python3 -m http.server 8765
```

e abra `http://localhost:8765/br/`, `/latam/` ou `/english/`.

## Arquivos

```
index.html            escolha do idioma
br/index.html         página em português
latam/index.html      página em espanhol
english/index.html    página em inglês
assets/estilo.css     cores, fontes e layout (um arquivo para as três)
assets/copiar.js      botões de copiar e a cópia automática dos botões de instalar
assets/guia.js        guias animados do Claude e do ChatGPT
assets/banner-*.webp  banner da Academia (computador e celular)
assets/icone.png      ícone da aba
assets/logo-*.svg     logos do Claude e da OpenAI (Simple Icons, CC0)
```

## Para mudar um texto

Cada página é um arquivo HTML simples. Os textos estão em português, espanhol e inglês dentro de cada `index.html`. As cores e as fontes ficam no topo de `assets/estilo.css`.

## Identidade visual

Banners e cores da pasta de banners da Academia Criadores do Futuro: roxo `#67244d`, creme, papel quadriculado e fonte pixelada nas etiquetas. Fontes do Google Fonts: Federo (títulos) e Silkscreen (etiquetas), escolhidas por serem parecidas com as do logo. Se a Academia tiver os arquivos das fontes originais, basta trocar as duas famílias no `estilo.css` e no `<link>` de cada página.
