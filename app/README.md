# Xadrezim (app)

Versão que vira site instalável e, depois, app nas lojas. Nasceu do Project Clay de 17/12/2026, que segue intacto na pasta ao lado.

**Jogar no PC:** dois cliques em `Abrir jogo.cmd` (precisa do Node instalado).

**Desenvolver:** `npm install`, depois `npm run dev`. `npm test` confere as regras e `npm run build` gera a pasta `dist`.

## Caminho
1. **Site instalável (agora).** Three.js + Vite, com instalação pelo navegador e jogo solo sem internet.
2. **Jogo fechado.** Animações próprias das peças novas, teste em celulares reais, multiplayer com servidor próprio.
3. **App Android e iOS.** O mesmo código empacotado com Capacitor.
4. **Outras plataformas.** Computador (Steam) com Electron ou Tauri; consoles só se o jogo provar público.
5. **Skins.** Golden City e parceiros entram como pastas novas em `public/skins`.

## Onde fica cada coisa
- `src/mesa.js`: a mesa em uso. O jogo fala só com ela, e ela usa a visão 3D (`src/board3d.js`, baixada só quando precisa) ou a 2D (`src/board2d.js` e o desenho das peças em `src/arte2d.js`, sem Three.js e sem modelos). Aqui também fica o toque: tocar escolhe, arrastar leva a peça.
- `src/engine.js`: regras e computador. `src/board3d.js`: cena, câmera e animações. `src/app.js`: partida e multiplayer. `src/ui.js`: painéis, relógio e estúdio.
- Peças com ossos: `src/boneco.js` é a base (poses, mistura, coroa solta). Cada peça tem um arquivo de poses e parada (`onca.js`, `caramelo.js`, `motoboy.js`, `filtro.js`, `planta.js`, `arara.js`) e um de cenas (o mesmo nome com `-cena`). `FICHAS`, em `src/board3d.js`, liga os dois.
- `src/quatro-patas-cena.js`: corrida, freada e salto de base em base, usados pela onça e pelo caramelo. `src/quadrupede.js`: o galope, com cada pata fixa no chão enquanto apoia.
- `src/motoboy-cena.js`: estrada em L quando o caminho está livre, rampa e salto por cima quando há peça no caminho. `src/motoboy-enfeites.js`: estrada, celular, farol e petisco.
- `src/duplas.js`: o encontro próprio de cada dupla (quem captura + quem é capturada), com adereços, sons e partículas. `src/reacoes.js`: vizinhas que reagem, rei assustado no xeque e a promoção.
- `src/saidas.js`: como cada peça capturada sai de cena na variação comum. `src/particulas.js`: água, terra, folhas e penas, sempre em função do tempo. `src/rosto.js`: pálpebras, língua e o pingo do filtro. `src/sound.js`: todos os sons, sintetizados na hora (sem arquivos).
- `src/skin.js`: carrega a skin. `src/models.js`: peças de reserva, usadas enquanto uma peça não tem modelo final.
- `public/skins/brazilian-core/skin.json`: quais peças a skin tem e a altura de cada uma (1 = uma casa).

## Lugares (temas)
Cada tabuleiro é um lugar. `src/temas.js` tem a lista: nome, foto, peças, cores do tabuleiro (3D e 2D), cor da tela da partida, mesa e o desenho do X da marca. A escolha fica em `Clay.tema` e troca na hora, até no meio da partida (`T3.lugar` em `board3d.js`).

Para criar outro (Golden City, por exemplo):
1. Acrescente um item em `TEMAS`, com as cores e a foto do cartão (480 x 274, em `public/cenarios/`).
2. Para usar outras peças, ponha a pasta em `public/skins` e o nome dela em `pecas`.
3. O ambiente é uma função em `src/cenario.js`, que devolve o grupo 3D, a luz e o que se mexe. A praça serve de modelo: um 360 do Blender projetado no chão (`praca-360.webp`), a mesa em GLB e a luz do sol. O material chamado `time` da mesa recebe a cor de quem joga.
4. O 360 também ilumina e reflete nas peças nas qualidades alta e média (`reflete`). Na leve fica só a luz simples, sem folhas nem pétalas caindo.

## Cores dos times
Amarelo (`w`) e Vermelho (`b`). As coroas são amarelas nos dois. Cada peça tem `nome.webp` (Amarelo) e `nome-vermelho.webp`.
- `tools/pintura/mapa.py` diz em que ponto da peça fica cada pixel da textura; `tools/pintura/pintar.py` usa isso para pintar por parte (tampa, borda do vaso, ponta da asa) sem mexer na escultura. As texturas de origem ficam fora do Git, em `xadrez-brasil/identidade/texturas-originais`.
- `src/enfeites.js`: o pelo do caramelo Vermelho e a gola de bandeirinhas da onça, montados na hora. Ligados pelo campo `enfeite` do `skin.json`. Regra para qualquer enfeite ou pintura nova: tem de servir também para a impressão (bico 0,4 mm), com relevo de 1,2 mm ou mais de espessura, traço pintado de 1 mm ou mais, sem ponta solta e com cor em área cheia.
- Cores que acompanham o time fora da textura: disco (`TEAM3`), pálpebras (`rosto.js`), penas soltas (`particulas.js`), bag (`duplas.js`), 2D (`arte2d.js`) e mesa (`temas.js`).

## Colocar uma peça nova
1. `npx gltfpack -i peca.obj -o alta.glb -si 0.2 -noq`
2. `python tools/converter-peca.py alta.glb basecolor.jpg saida nome 11000` (precisa de trimesh, xatlas, fast-simplification, scipy e pillow). O outro time sai de `tools/pintura/pintar.py`.
3. `npx gltfpack -i saida/nome.raw.glb -o nome.glb -kn -vtf`
4. Copie `nome.glb` e os três `.webp` para a skin e acrescente a peça no `skin.json`.

## Peça com ossos (animada por partes)
1. `python tools/articular/rainha.py alta.glb basecolor.jpg saida`: corta a escultura em tronco, corpo, rabo e coroa, põe os ossos e assa as texturas (precisa também de manifold3d). Cada peça ganha o seu roteiro de cortes; `comum.py` tem as ferramentas.
2. Se a peça corre, `python tools/articular/corrida.py alta.glb basecolor.jpg saida` faz o corpo de corrida em pé, com a cabeça e as cores da escultura (precisa de scikit-image). O caramelo usa `caramelo.py` e `caramelo_corrida.py`. O motoboy usa só `motoboy.py`: a mesma escultura, com as rodas, o piloto, o capacete e a mochila soltos. Parada, a peça é sempre a escultura original. Torre, bispo e rei usam `torre.py`, `bispo.py` e `rei.py`; as asas abertas da arara não existem na escultura e são modeladas pena por pena em `rei.py`. O ritmo do galope, do pescoço e da cabeça foi medido na corrida do gato do [Mesh2Motion](https://github.com/Mesh2Motion/mesh2motion-app) (animações CC0, livres para uso comercial); os números estão em `GALOPE`, em `src/quadrupede.js`.
3. No `skin.json`, a peça leva `"boneco"` e `"corrida"`. As cenas ficam em `src/onca-cena.js` e são testadas em `tests/`.
4. Para ver as poses: `npm run dev` e abrir `/tools/articular/poses.html` e `/tools/articular/ver.html`; para a peça parada ao longo do tempo, `/tools/articular/parada.html`.

## Telas, qualidade e teclado
- `index.html` tem as telas e `src/style.css` o visual (marca: goiaba, jabuticaba, tapioca e caju, letra Titan One). O logo e o símbolo saem de `src/marca.js`. As listas `<select hidden>` guardam o valor; os botões de `data-para` só comandam a lista de mesmo id (`ui.js`).
- O menu abre na hora e o tabuleiro carrega por trás. Com o menu na frente a cena 3D fica parada (`T3.coberta`).
- Níveis contra o computador: 1 fácil, 2 médio, 3 difícil.
- Minhas partidas (`src/historico.js`): toda partida terminada fica guardada no aparelho (até 200), com os lances. Pontos de treino só contra o computador: 10, 25 e 60; empate vale um terço; com dica ou desfazer, metade. Rever abre a partida em `G.mode = 'rever'` (`revisa`, em `app.js`), que não mexe na partida em andamento.
- Entrada: a primeira tela (`#startAparelho`) pergunta celular, tablet ou computador, com o detectado já marcado (`detecta()` em `src/assentos.js`). A escolha fica em `Clay.aparelho` e vira a classe `ap-celular`, `ap-tablet` ou `ap-pc` no `body`. `.so-tablet` e `.so-pc` escondem o que é exclusivo. Quem chega por link de sala pula essa tela.
- Dois no mesmo aparelho, só no tablet: `G.mode = 'dupla'` e `Clay.dupla`:
  - `'mesa'` (padrão): tablet deitado, tabuleiro parado, um painel para cada jogador virado para ele. Tudo em `src/assentos.js`; `Clay.assento` diz se sentam nas pontas ou nos lados compridos. No 2D o quadro gira por inteiro e cada figurinha fica de pé para o dono; no 3D a câmera olha bem de cima (`olhaDeCima`) e cada peça se inclina para o dono (`inclina`), só na imagem. Se a tela girar sozinha, o jogo continua no mesmo lugar da mesa.
  - `'vira'`: de mão em mão; `passaVez` (`app.js`) vira o tabuleiro quando a cena acaba. `G.human` é quem está embaixo na tela.
- Qualidade do 3D (`T3.qualidade` em `board3d.js`): alta (sombra 2048, até 2x), média (sombra 1024, até 1,5x), leve (sem sombra, 1x, 30 quadros). Na automática o jogo mede os quadros e desce sozinho; se nem a leve andar, oferece o 2D.
- Teclado (`src/teclas.js`): setas andam no tabuleiro e nos menus, Enter escolhe, Esc volta, Ctrl+Z desfaz, D dica, R rever, F vira o 2D, V troca 2D/3D, Q e E giram, C centraliza, M som, A ajustes.

## Multiplayer e app instalado

- `src/online.js`: a sala. Os dois aparelhos trocam a partida inteira por vários caminhos ao mesmo tempo: direto (PeerJS/WebRTC) e reserva. Recado repetido ou perdido não atrapalha; quem caiu se acerta quando volta. A partida fica guardada no aparelho por 3 dias ("Voltar à partida online").
- `src/rele.js`: a reserva, por dois servidores MQTT públicos (EMQX e HiveMQ), para quando a ligação direta não passa (comum no 4G). Tudo cifrado com chave tirada do código da sala. São servidores de teste: antes do lançamento, trocar por um próprio.
- `VITE_PEER` e `VITE_RELES` (JSON) trocam os servidores na hora do build.
- `src/aparelho.js`: instalar, atualizar e manter a tela acesa. A versão nova baixa sozinha; troca no menu, e no meio da partida só avisa. `public/troca.js` passa quem tinha a versão antiga para a nova.
- No 3D a câmera fica presa no lado de cada jogador; os botões giram de 45 em 45 graus e voltam ao lugar. "Câmera livre", nos Ajustes, devolve o giro com o dedo. Um pode jogar no 2D e o outro no 3D.

## Realidade aumentada (o tabuleiro na mesa da pessoa, pela câmera)

- Botão "Na câmera", em cima do tabuleiro 3D. Só aparece onde funciona; `src/ra-tela.js` escolhe o caminho:
  - Chrome do Android: joga de verdade em cima da mesa, por WebXR (`src/ra.js`). O aparelho precisa estar na [lista do ARCore](https://developers.google.com/ar/devices).
  - App Android: a página de dentro de um app (WebView) não tem WebXR. O botão abre a mesma partida no Chrome, pelo link `novo#ra=modo,lado,nível,lances`. O que for jogado lá não volta para o app, e a partida guardada no Chrome não é tocada (`visita`, em `app.js`).
  - iPhone e iPad: o Safari não tem WebXR. `src/ra-apple.js` monta um arquivo USDZ com a posição parada e o visualizador da Apple abre na câmera.
- A cena não muda de tamanho nem de lugar. `ra.js` põe a câmera dentro de um grupo que converte metros em casas do tabuleiro; por isso cenas, sombra, toque e arrasto são os mesmos. O tabuleiro começa com 35 cm, o tamanho do impresso.
- O laço de desenho usa `renderer.setAnimationLoop`: com a câmera aberta, quem dita os quadros é o WebXR. Trocar por `requestAnimationFrame` quebra a RA.
- WebXR só abre em https ou localhost. Para testar no computador, sem câmera, ponha `tests/camera-de-mentira.js` na página antes do jogo.

## Conta, ranking e partida valendo

- O servidor é um projeto Supabase. `supabase/migrations/` cria as tabelas, quem pode ler o quê e as contas do ranking; `supabase/functions/jogo/` recebe os pedidos do jogo. O aplicativo só lê: cada lance vai para a função, que refaz a partida com o mesmo `src/engine.js`, conta o tempo e diz quem venceu.
- Endereço e chave pública ficam em `.env.production`. Os botões de ranking só aparecem quando o login Google está ligado no Supabase (`aberto`, em `src/conta.js`). A chave secreta fica só no servidor, nunca aqui.
- `src/conta.js` tem as telas e a procura de adversário, `src/valendo.js` a partida, `src/nuvem.js` a conversa com o Supabase.
- Regras: todos começam com 1.000 pontos (Elo; as 10 primeiras partidas mexem o dobro); aparece na lista quem tem 5 partidas; a mesma dupla vale até 3 vezes por dia; 10 minutos para cada um, mais 5 segundos por lance; sair não para o relógio.
- Os outros veem só apelido, peça e pontos. Apagar a conta apaga tudo da pessoa (`apaga_conta`).
- Testes: `tests/servidor.test.js` roda o banco de verdade dentro do Node. Para testar no navegador: `node tests/mini-servidor.mjs 8120` e pôr `tests/nuvem-de-teste.js` na página antes do jogo.

## App Android (`android/`)

- `android/montar.sh` monta o APK com o jogo de `dist` dentro, então ele abre sem internet. Usa só pacotes livres do Ubuntu; veja o começo do arquivo.
- `Tela.java` abre o jogo no mesmo endereço do site, com os arquivos do aparelho. `Acervo.java` cuida da atualização: lê `versao.json` do site, baixa só o que mudou, confere o resumo de cada arquivo e troca tudo de uma vez. Teste: `android/teste/TestaAcervo.java`.
- Publicar o site já atualiza os apps instalados. APK novo só quando mudar algo em `android/`; nesse caso suba `CASCA` em `Tela.java` e em `tools/versao.mjs`.
- A chave de assinatura não fica no Git. Sem ela, o aparelho não aceita atualizar o app: teria de desinstalar e instalar de novo.
- Login: o Google não aceita entrar por dentro de um app, então `entra` abre o navegador do aparelho e a volta chega por `br.com.xadrezim.jogo://entrou`, tratada em `onNewIntent`. Esse endereço precisa estar em Redirect URLs no Supabase.
- Instalar APK direto vale enquanto o Android não exigir desenvolvedor verificado fora das lojas (previsto para 2027): https://developer.android.com/developer-verification/guides/faq
