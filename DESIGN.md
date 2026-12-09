# DESIGN.md

Portfólio da Cris Bianchi. Site estático de uma página, sem build. Leia antes de mexer em qualquer coisa visual.

## Território

Design gráfico de estúdio criativo: tipografia editorial refinada (serifa de revista, grande, em minúsculas) com ilustração rabiscada a giz e lápis por cima. A cozinha é a história dela e aparece como apoio, nunca como tema principal.

O que o site não é: material de professora, convite infantil, cardápio de restaurante. Se uma mudança deixar a página fofa, arredondada ou escolar, está errada.

## Regras de voz

- Título principal é publicitário e direto: "projetos", "trajetória", "como eu trabalho", "vamos conversar?".
- A cozinha entra no subtítulo escrito à mão e no texto de apoio: "tem lugar na mesa", "o método veio da cozinha".
- Primeira pessoa, frase curta, português do Brasil falado. Sem travessão.
- Todo projeto fictício diz que é exercício, no cartão e dentro do case.

## Cor

| nome | hex | uso |
|---|---|---|
| tomate | #DA3024 | nome, títulos de destaque, rabisco |
| tomate de campo | #D12C21 | fundo com texto claro (contato) |
| cobalto | #2346B4 | títulos, letra de mão, chão da mesa |
| gema | #F4CB35 | fita, processo, sublinhado |
| creme | #F6F2E7 | papel de fundo |
| branco | #FFFFFF | cartões e fichas |
| tinta | #282722 | texto e traço de lápis |

Cores chapadas. Nada de gradiente, brilho ou sombra difusa. Sombra é sempre dura e curta (papel sobre papel).

## Tipografia

Três papéis, cada um com dez opções no painel (`fonts/`, `css/fontes.css`):

- Título: Gloock (padrão). Serifa de alto contraste, minúsculas, entrelinha apertada.
- Texto: Instrument Sans. Grotesca seca.
- Letra de mão: Reenie Beanie. Só para subtítulos, anotações e legendas curtas, sempre levemente torta.
- Ficha: Courier Prime, só em rótulos de formulário (ano, cliente, código de cor).

Cada fonte de título e de mão tem um fator de tamanho em `js/app.js` (`F_TIT`, `F_MAO`) para que a troca não quebre o layout.

## Rabisco

Traço de lápis gerado por código (`svg.rb` com `data-t`: `sub` sublinha, `circ` circula, `seta` aponta, `linha` régua). Ele se desenha quando entra na tela. Na mesa, uma elipse de lápis se fecha em volta do projeto em foco e há rabiscos no chão. Use rabisco para apontar algo que importa, não como enfeite solto.

## Colagem

Peças inteiras e reconhecíveis: polaroid, ficha, bilhete rasgado, objetos de mesa de trabalho em giz (lápis, tesoura, amostras de cor, caderno). Não usar recortes de foto em preto e branco soltos; foto só dentro de moldura.

## A mesa

Canvas com câmera que percorre uma mesa comprida ao rolar. Cada travessa grande é um projeto.

- Não existe braço solto no meio da mesa. Quem está sentado perto se inclina para o projeto. Braços extras só entram cortados pela borda da tela.
- Pratos vizinhos abrem espaço quando o projeto entra em foco.
- No celular a mesa continua: ocupa a largura toda e o cartão do projeto vira uma faixa embaixo.

## Estrutura de um projeto (case)

Capa com cor própria, ficha (cliente, ano, papel, ferramentas), desafio em frase grande, prancha com legenda à mão, "como eu fiz" em passos numerados, cores e entregas, o que aprendi, próximo projeto. O conteúdo fica em `js/conteudo.js`.

## Responsivo

Tamanhos fluidos com `clamp`. Quebra principal em 820 px. Conferir sempre em 360, 390, 820, 1440 e 1920 de largura. Alvos de toque com 44 px ou mais. `prefers-reduced-motion` desliga rolagem suave, entradas e inclinações.

## Painel de ajustes

`js/painel.js`. Abas por seção, seis combinações prontas, seletor de fonte que mostra a própria fonte. Os valores padrão vêm de `PADRAO` em `js/app.js` e de `window.AJUSTES` em `js/config.js`. Controle novo: acrescente a chave em `PADRAO`, use-a no código e inclua a linha na aba certa de `ABAS`.

## Arquivos

- `index.html`: textos das seções.
- `js/conteudo.js`: projetos e bilhetes da mesa.
- `js/config.js`: ajustes fixos e botão do painel.
- `js/app.js`: mesa, colagem, rabisco, case.
- `css/app.css`: estilo. `css/fontes.css`: fontes.
- `img/`: ilustrações em webp. Depois de trocar imagens, rode `python3 tools/dims.py`.
