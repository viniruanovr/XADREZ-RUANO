# Xadrez Brazilian Core 3D

Xadrez online em 3D com peças de barro popular brasileiro: rei arara-azul, rainha onça-pintada, bispo espada-de-são-jorge, cavalo motoboy, torre filtro de barro e peão caramelo, num tabuleiro de ladrilho hidráulico.

- **Solo:** contra o computador (fácil, médio, difícil).
- **Multiplayer:** o jogador 1 cria a sala e manda o link; o jogador 2 abre o link e entra. Conexão direta entre os navegadores (PeerJS/WebRTC).

O jogo é um arquivo só: `index.html`. O código-fonte separado está em `fonte/` (`python3 build.py saida.html` junta tudo; precisa do `three.min.js` r159).
