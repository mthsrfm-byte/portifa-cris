# Como ter este site na sua conta e continuar mexendo nele

Você não precisa instalar nada. Tudo é feito pelo navegador.

## 1. Copiar o projeto para a sua conta

1. Crie uma conta em github.com, se ainda não tiver.
2. Abra https://github.com/mthsrfm-byte/portifa-cris
3. Clique em **Fork** (canto de cima, à direita) e depois em **Create fork**.

Pronto: existe agora uma cópia sua em `github.com/SEU-USUARIO/portifa-cris`. O que você mudar nela não afeta o original.

## 2. Publicar o site (uma vez só)

1. Na sua cópia, abra a aba **Actions** e clique no botão verde **I understand my workflows, go ahead and enable them**.
2. Abra **Settings**, depois **Pages** no menu da esquerda. Em **Source**, escolha **GitHub Actions**.
3. Volte em **Actions**, clique em **publicar** na lista da esquerda, depois em **Run workflow** e confirme.
4. Espere cerca de um minuto. O endereço do site é `https://SEU-USUARIO.github.io/portifa-cris/`.

Dali em diante, toda mudança salva na cópia publica sozinha.

## 3. Deixar com a sua cara pelo painel

1. Abra o site e clique em **ajustes**. No celular o painel abre embaixo, para você ver o site enquanto mexe.
2. Comece pela aba **pronto**: são seis combinações. Depois refine nas outras abas (letra, rabisco, mesa, câmera e assim por diante).
3. No computador, dá para arrastar as peças do topo (polaroid, ficha, bilhete) com o mouse.
4. Quando gostar, clique em **copiar ajustes**. O navegador baixa um arquivo `config.js` com tudo: os valores de todas as abas e o lugar de cada peça do topo. O mesmo texto vai para a área de transferência.
5. No GitHub, abra a pasta `js/`, clique em **Add file**, **Upload files**, envie o `config.js` baixado e clique em **Commit changes**. (Ou abra `js/config.js`, clique no lápis, apague tudo e cole o texto copiado.)

Enquanto você não fizer o passo 5, as mudanças ficam só no seu navegador, guardadas por um ano. Para desfazer tudo, use **voltar tudo ao padrão**.

As peças do topo são arrumadas no computador. Para o celular e as outras telas, peça ao Claude: "otimiza o topo para as outras telas a partir do config.js".

Quando for mandar o link para recrutadores, troque `window.PAINEL = true;` por `window.PAINEL = false;` no mesmo arquivo. O botão some, e você continua abrindo o painel com `?ajustes` no fim do endereço.

## 4. Trocar textos e projetos

| o que | onde |
|---|---|
| frases das seções, trajetória, contato | `index.html` |
| os quatro projetos (nome, desafio, passos, cores, entregas) | `js/conteudo.js` |
| bilhetes em cima da mesa | fim do `js/conteudo.js` |
| imagens | pasta `img/` |

Para editar: abra o arquivo no GitHub, clique no lápis, mude o texto entre aspas e clique em **Commit changes**.

Para trocar uma imagem sem quebrar nada, envie a nova com o mesmo nome e formato (`.webp`) da antiga, em **Add file**, **Upload files**, dentro de `img/`.

## 5. Pedir mudanças maiores ao Claude

1. Abra claude.ai/code e entre com a sua conta.
2. Conecte o GitHub quando ele pedir e escolha o repositório `portifa-cris` da sua conta.
3. Escreva o que quer em português, do jeito que você falaria. Exemplos:
   - "troca o projeto Sodinha por este aqui" e cole o texto e as imagens;
   - "quero a seção de trajetória mais curta";
   - "adiciona um quinto projeto na mesa".
4. O Claude faz a mudança e abre um pedido de alteração (pull request). Abra o link, clique em **Merge pull request** e o site atualiza em um minuto.

Dica: peça sempre que ele leia o `DESIGN.md` antes de mexer no visual. É ali que estão as regras do site.

## Se algo der errado

- **O site não abre:** confira o passo 2. Em **Actions**, a última execução precisa estar com o sinal verde.
- **Mudei e não apareceu:** espere um minuto e recarregue com Ctrl+Shift+R (no celular, feche e abra a aba).
- **Quebrei alguma coisa:** no GitHub, abra **Commits**, encontre a mudança e clique em **Revert**. Ou peça ao Claude: "desfaz a última mudança".
