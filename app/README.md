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
- `src/onca.js`: poses e parada da onça sentada. `src/onca-cena.js`: cenas de movimento (sai, galopa, freia, dá a patada, sobe no tronco novo). `src/quadrupede.js`: corrida de quatro patas, com cada pata fixa no chão enquanto apoia. `src/boneco.js`: base das peças com ossos (mistura de poses, coroa solta), para as próximas peças.
- `src/skin.js`: carrega a skin. `src/models.js`: peças de reserva, usadas enquanto uma peça não tem modelo final.
- `public/skins/brazilian-core/skin.json`: quais peças a skin tem e a altura de cada uma (1 = uma casa).

## Colocar uma peça nova
1. `npx gltfpack -i peca.obj -o alta.glb -si 0.2 -noq`
2. `python tools/converter-peca.py alta.glb basecolor.jpg saida nome 11000` (precisa de trimesh, xatlas, fast-simplification, scipy e pillow). A faixa amarela vira verde no outro time.
3. `npx gltfpack -i saida/nome.raw.glb -o nome.glb -kn -vtf`
4. Copie `nome.glb` e os três `.webp` para a skin e acrescente a peça no `skin.json`.

## Peça com ossos (animada por partes)
1. `python tools/articular/rainha.py alta.glb basecolor.jpg saida`: corta a escultura em tronco, corpo, rabo e coroa, põe os ossos e assa as texturas (precisa também de manifold3d). Cada peça ganha o seu roteiro de cortes; `comum.py` tem as ferramentas.
2. Se a peça corre, `python tools/articular/corrida.py alta.glb basecolor.jpg saida` faz o corpo de corrida em pé, com a cabeça e as cores da escultura (precisa de scikit-image). Parada, a peça é sempre a escultura original. O ritmo do galope, do pescoço e da cabeça foi medido na corrida do gato do [Mesh2Motion](https://github.com/Mesh2Motion/mesh2motion-app) (animações CC0, livres para uso comercial); os números estão em `GALOPE`, em `src/quadrupede.js`.
3. No `skin.json`, a peça leva `"boneco"` e `"corrida"`. As cenas ficam em `src/onca-cena.js` e são testadas em `tests/onca.test.js`.
4. Para ver as poses: `npm run dev` e abrir `/tools/articular/poses.html` e `/tools/articular/ver.html`.
