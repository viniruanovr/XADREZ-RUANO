# Xadrez Brazilian Core (app)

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
- `src/engine.js`: regras e computador. `src/board3d.js`: cena, câmera e animações. `src/app.js`: partida e multiplayer. `src/ui.js`: painéis, relógio e estúdio.
- Peças com ossos: `src/boneco.js` é a base (poses, mistura, coroa solta). Cada peça tem um arquivo de poses e parada (`onca.js`, `caramelo.js`, `motoboy.js`, `filtro.js`, `planta.js`, `arara.js`) e um de cenas (o mesmo nome com `-cena`). `FICHAS`, em `src/board3d.js`, liga os dois.
- `src/quatro-patas-cena.js`: corrida, freada e salto de base em base, usados pela onça e pelo caramelo. `src/quadrupede.js`: o galope, com cada pata fixa no chão enquanto apoia.
- `src/motoboy-cena.js`: estrada em L quando o caminho está livre, rampa e salto por cima quando há peça no caminho. `src/motoboy-enfeites.js`: estrada, celular, farol e petisco.
- `src/duplas.js`: o encontro próprio de cada dupla (quem captura + quem é capturada), com adereços, sons e partículas. `src/reacoes.js`: vizinhas que reagem, rei assustado no xeque e a promoção.
- `src/saidas.js`: como cada peça capturada sai de cena na variação comum. `src/particulas.js`: água, terra, folhas e penas, sempre em função do tempo. `src/rosto.js`: pálpebras, língua e o pingo do filtro. `src/sound.js`: todos os sons, sintetizados na hora (sem arquivos).
- `src/skin.js`: carrega a skin. `src/models.js`: peças de reserva, usadas enquanto uma peça não tem modelo final.
- `public/skins/brazilian-core/skin.json`: quais peças a skin tem e a altura de cada uma (1 = uma casa).

## Colocar uma peça nova
1. `npx gltfpack -i peca.obj -o alta.glb -si 0.2 -noq`
2. `python tools/converter-peca.py alta.glb basecolor.jpg saida nome 11000` (precisa de trimesh, xatlas, fast-simplification, scipy e pillow). A faixa amarela vira verde no outro time.
3. `npx gltfpack -i saida/nome.raw.glb -o nome.glb -kn -vtf`
4. Copie `nome.glb` e os três `.webp` para a skin e acrescente a peça no `skin.json`.

## Peça com ossos (animada por partes)
1. `python tools/articular/rainha.py alta.glb basecolor.jpg saida`: corta a escultura em tronco, corpo, rabo e coroa, põe os ossos e assa as texturas (precisa também de manifold3d). Cada peça ganha o seu roteiro de cortes; `comum.py` tem as ferramentas.
2. Se a peça corre, `python tools/articular/corrida.py alta.glb basecolor.jpg saida` faz o corpo de corrida em pé, com a cabeça e as cores da escultura (precisa de scikit-image). O caramelo usa `caramelo.py` e `caramelo_corrida.py`. O motoboy usa só `motoboy.py`: a mesma escultura, com as rodas, o piloto, o capacete e a mochila soltos. Parada, a peça é sempre a escultura original. Torre, bispo e rei usam `torre.py`, `bispo.py` e `rei.py`; as asas abertas da arara não existem na escultura e são modeladas pena por pena em `rei.py`. O ritmo do galope, do pescoço e da cabeça foi medido na corrida do gato do [Mesh2Motion](https://github.com/Mesh2Motion/mesh2motion-app) (animações CC0, livres para uso comercial); os números estão em `GALOPE`, em `src/quadrupede.js`.
3. No `skin.json`, a peça leva `"boneco"` e `"corrida"`. As cenas ficam em `src/onca-cena.js` e são testadas em `tests/`.
4. Para ver as poses: `npm run dev` e abrir `/tools/articular/poses.html` e `/tools/articular/ver.html`; para a peça parada ao longo do tempo, `/tools/articular/parada.html`.

## Multiplayer e app instalado

- `src/online.js`: a sala. Os dois aparelhos trocam a partida inteira por vários caminhos ao mesmo tempo: direto (PeerJS/WebRTC) e reserva. Recado repetido ou perdido não atrapalha; quem caiu se acerta quando volta. A partida fica guardada no aparelho por 3 dias ("Voltar à partida online").
- `src/rele.js`: a reserva, por dois servidores MQTT públicos (EMQX e HiveMQ), para quando a ligação direta não passa (comum no 4G). Tudo cifrado com chave tirada do código da sala. São servidores de teste: antes do lançamento, trocar por um próprio.
- `VITE_PEER` e `VITE_RELES` (JSON) trocam os servidores na hora do build.
- `src/aparelho.js`: instalar, atualizar e manter a tela acesa. A versão nova baixa sozinha; troca no menu, e no meio da partida só avisa. `public/troca.js` passa quem tinha a versão antiga para a nova.
- Android: o app é o próprio site instalado pelo Chrome. APK fora da loja exige desenvolvedor verificado no Brasil desde 30/09/2026.
