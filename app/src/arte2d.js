// Arte da visão 2D: cada peça é um botão de jogo de botão, na cor do time, com o personagem em figurinha no meio.
// Tudo é desenho vetorial escrito aqui: não carrega modelo 3D, textura nem imagem.
const T = '#2A1A10', CREME = '#FFF6E3';
const TIME = {
  w: { disco: '#F5C22B', luz: '#FFDD6B', borda: '#B87A0C', friso: '#FFF1B8', fita: '#F5C22B', pelo: ['#D98544', '#A85A2A', '#C9743A'], moto: ['#FFCF1A', '#FFF0A0', '#E0A200', '#2A1A10'], ave: ['#2C74D0', '#6FA8F0', '#FFD23C'] },
  b: { disco: '#D3132B', luz: '#F0495A', borda: '#7A0B1B', friso: '#FFC9C4', fita: '#D3132B', pelo: ['#8E5229', '#5F3417', '#7C4421'], moto: ['#E8202E', '#FF9A90', '#A3121F', '#FFF1DC'], ave: ['#D8232F', '#F2707A', '#FFF1DC'] }
};
// t = cores do time; pelo do caramelo, moto do motoboy e ave da arara também mudam. Traço padrão: tinta escura de 3
const DESENHO = {
  // caramelo: orelhas caídas, focinho claro e língua de fora
  p: t => `<path d="M31 66q19 13 38 0l3 14q-22 13-44 0z" fill="${t.pelo[2]}"/><path d="M29 64q21 14 42 0l1 8q-22 13-44 0z" fill="${t.fita}"/><circle cx="50" cy="77" r="4.6" fill="#FFE07A"/>
<path d="M50 20c17 0 25 12 25 26 0 15-11 25-25 25S25 61 25 46c0-14 8-26 25-26z" fill="${t.pelo[0]}"/>
<path d="M50 41c4 0 5 4 8 7 5 4 6 7 6 11 0 8-7 12-14 12s-14-4-14-12c0-4 1-7 6-11 3-3 4-7 8-7z" fill="#F6D3A4" stroke="none"/>
<path d="M33 24c-9-4-18 1-20 12-2 10 1 21 7 23 6 1 9-7 10-16 0-7 1-13 6-16z" fill="${t.pelo[1]}"/><path d="M67 24c9-4 18 1 20 12 2 10-1 21-7 23-6 1-9-7-10-16 0-7-1-13-6-16z" fill="${t.pelo[1]}"/>
${t === TIME.b ? `<path d="M33 27q7-8 17-8t17 8q-2 7-7 9 1-4-1-7-3 8-9 10 1-5 0-9-4 6-11 7 2-4 1-7-4 3-7 3 1-3 0-6z" fill="${t.pelo[1]}" stroke-width="2.4"/>` : ''}<path d="M45 61h10v6c0 7-10 7-10 0z" fill="#E8566A" stroke-width="2.2"/><path d="M39 58q6 6 11 1 5 5 11-1" fill="none" stroke-width="2.6"/>
<path d="M43 50q7-5 14 0-1 7-7 7t-7-7z" fill="${T}" stroke="none"/><circle cx="39" cy="42" r="4.6" fill="${T}" stroke="none"/><circle cx="61" cy="42" r="4.6" fill="${T}" stroke="none"/><circle cx="40.6" cy="40.4" r="1.6" fill="#fff" stroke="none"/><circle cx="62.6" cy="40.4" r="1.6" fill="#fff" stroke="none"/>`,
  // filtro de barro: duas câmaras, faixas vermelhas, tampa e torneira
  r: t => `<path d="M37 74h26l5 10H32z" fill="#A9512C"/><path d="M29 28h42v38q0 9-9 9H38q-9 0-9-9z" fill="#CF7443"/><path d="M31 30h9v42q-9 0-9-7z" fill="#E59A66" stroke="none"/>
<path d="M29 28q0-9 21-9t21 9z" fill="${t.fita}"/><path d="M45 13h10v6H45z" fill="${t.fita}"/>
<path d="M28 33h44M28 50h44" stroke="${T}" stroke-width="8.4"/><path d="M29 33h42M29 50h42" stroke="${t.fita}" stroke-width="4.4"/>
<path d="M50 58v5" stroke-width="7"/><path d="M50 60c5 0 6 3 6 6v7h-7v-6h-5v-7z" fill="#D8412F" stroke-width="2.4"/><path d="M44 57h12" stroke="${T}" stroke-width="7"/><path d="M45 57h10" stroke="#D8412F" stroke-width="3"/>`,
  // espada-de-são-jorge no vaso
  b: t => { const f = (d, veio) => `<path d="${d}" fill="#2F7A45" stroke="${T}" stroke-width="6.6"/><path d="${d}" fill="#2F7A45" stroke="#F1D24A" stroke-width="2.6"/><path d="${veio}" fill="none" stroke="#174B2B" stroke-width="2.6"/>`;
    return f('M40 62C28 52 20 40 21 26 33 34 42 46 46 62z', 'M25 36l7-1M29 43l8-2M33 51l8-2') + f('M60 62c12-10 20-22 19-36-12 8-21 20-25 36z', 'M75 36l-7-1M71 43l-8-2M67 51l-8-2') + f('M50 10c10 14 12 36 6 54H44C38 46 40 24 50 10z', 'M46 24l8 3M44 32l12 3M43 41l14 3M43 50l14 3')
    + `<path d="M32 66h36l-5 20H37z" fill="#C2643A"/><path d="M38 68h6l1 16h-5z" fill="#E08A5C" stroke="none"/><path d="M28 59h44v9H28z" fill="${t.fita}"/>`; },
  // motoboy: capacete de perfil e a bag nas costas
  n: t => `<path d="M12 40l22-6v38l-22-4z" fill="${t.moto[2]}"/><path d="M12 40l22-6v9l-22 5z" fill="${t.moto[0]}" stroke-width="2.4"/><path d="M19 54v8M23 54v8M21 54v13M19 58h4" stroke="${CREME}" stroke-width="1.8"/>
<path d="M36 76h34l4 10H30z" fill="#3A3430"/><path d="M58 18c18 0 30 12 30 30 0 8-1 15-4 20-2 5-6 8-12 8H48c-12 0-19-9-19-24 0-20 11-34 29-34z" fill="${t.moto[0]}"/>
<path d="M38 32c5-7 13-9 21-9" stroke="${t.moto[1]}" stroke-width="5" fill="none"/><path d="M57 38h30c2 8 1 14-1 19-10 2-21 1-28-2-6-3-7-13-1-17z" fill="#2B3542"/><path d="M62 42h15l-9 11q-6-1-8-3-1-5 2-8z" fill="#7FC4DA" stroke="none"/>
<path d="M60 66h23" stroke-width="3"/><circle cx="46" cy="50" r="5" fill="${t.moto[3]}" stroke-width="2.4"/>`,
  // onça-pintada: cabeça larga, rosetas e coroa
  q: t => `<path d="M24 74h52l8 20-9-4-7 6-8-6-10 6-10-6-8 6-7-6-9 4z" fill="${t.fita}"/><path d="M40 78l-3 14M60 78l3 14" stroke="${CREME}" stroke-width="3"/><path d="M31 25l-4-16 13 8L50 5l10 12 13-8-4 16z" fill="#FFC928"/><circle cx="50" cy="15" r="2.8" fill="#D8412F" stroke="none"/>
<path d="M21 38c-8-9-3-17 5-16 6 1 9 5 9 10zM79 38c8-9 3-17-5-16-6 1-9 5-9 10z" fill="#DE9A36"/><path d="M24 33c-3-4-1-7 2-7l5 5zM76 33c3-4 1-7-2-7l-5 5z" fill="${T}" stroke="none"/>
<path d="M50 24c20 0 32 11 32 28 0 9-4 14-10 18-5 9-12 15-22 15s-17-6-22-15c-6-4-10-9-10-18 0-17 12-28 32-28z" fill="#EBAA3F"/>
<path d="M50 56c12 0 19 5 19 13 0 9-9 15-19 15s-19-6-19-15c0-8 7-13 19-13z" fill="#FFF1D2" stroke="none"/>
<g fill="none" stroke-width="3.2"><path d="M42 31q3-4 6 0M53 31q3-4 6 0M46 38h8M32 34q0-3 4-4M68 34q0-3-4-4M25 46q-2 4 1 7M75 46q2 4-1 7M27 60q-1 3 3 5M73 60q1 3-3 5"/></g>
<path d="M28 47q8-7 16 2-8 7-16-2zM72 47q-8-7-16 2 8 7 16-2z" fill="#FFE37A" stroke-width="2.8"/><circle cx="37" cy="48" r="3" fill="${T}" stroke="none"/><circle cx="63" cy="48" r="3" fill="${T}" stroke="none"/>
<path d="M42 57q8-4 16 0-2 8-8 8t-8-8z" fill="#C24F46" stroke-width="2.6"/><path d="M50 65v5q-5 6-11 2M50 70q5 6 11 2" fill="none" stroke-width="2.8"/><g fill="${T}" stroke="none"><circle cx="38" cy="66" r="1.4"/><circle cx="35" cy="70" r="1.4"/><circle cx="62" cy="66" r="1.4"/><circle cx="65" cy="70" r="1.4"/></g>`,
  // arara-azul: perfil, bico preto enorme, aro amarelo e coroa
  k: t => `<path d="M26 27l-5-18 13 8 7-13 10 12 12-8-2 19z" fill="#FFC928"/><circle cx="41" cy="14" r="2.8" fill="#D8412F" stroke="none"/>
<path d="M43 23c17 0 27 10 27 25-2 16-8 25-9 39H22C17 72 14 60 15 48c1-15 12-25 28-25z" fill="${t.ave[0]}"/><path d="M21 48c1-10 7-17 16-19-6 8-8 16-7 28 0 11 1 19 4 28h-9c-4-14-5-26-4-37z" fill="${t.ave[1]}" stroke="none"/><path d="M18 71q9 1 17-4l2 20H22z" fill="${t === TIME.b ? '#1E9A54' : t.ave[2]}"/>
<path d="M56 34c17-4 30 6 30 22 0 9-3 16-8 21-1-9-6-13-14-14-9-1-15-7-15-15 0-7 2-12 7-14z" fill="#332C2C"/><path d="M60 40c9-2 16 1 19 8" stroke="#7D7470" stroke-width="3.4" fill="none"/><path d="M52 60c4 4 9 5 14 5 1 7-3 12-10 12-6 0-8-8-4-17z" fill="#332C2C"/>
<path d="M50 57q-6 6-3 14" stroke="${t.ave[2]}" stroke-width="5.5" fill="none"/><circle cx="43" cy="44" r="8.4" fill="${t.ave[2]}" stroke-width="2.6"/><circle cx="43" cy="44" r="4.4" fill="${T}" stroke="none"/><circle cx="44.8" cy="42.3" r="1.6" fill="#fff" stroke="none"/>`
};
// a figurinha: contorno creme grosso por baixo e o desenho por cima
const figurinha = (d, f = 1) => `<g transform="translate(${50 - 50 * f} ${50 - 50 * f}) scale(${f})" stroke="${T}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><g fill="${CREME}" stroke="${CREME}" stroke-width="11">${d.replace(/ (fill|stroke|stroke-width)="[^"]*"/g, '')}</g>${d}</g>`;
export function botao(code) {
  const t = TIME[code[0]], d = DESENHO[code[1]](t), g = 'g' + code;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><radialGradient id="${g}" cx=".36" cy=".28" r=".85"><stop offset="0" stop-color="${t.luz}"/><stop offset=".55" stop-color="${t.disco}"/></radialGradient></defs>
<circle cx="50" cy="52.5" r="46.5" fill="${t.borda}"/><circle cx="50" cy="49" r="46.5" fill="url(#${g})" stroke="${t.borda}" stroke-width="2"/><circle cx="50" cy="49" r="42" fill="none" stroke="${t.friso}" stroke-width="2.2"/>${figurinha(d, .86)}</svg>`;
}
const cache = {};
export const imagem = code => cache[code] ||= 'data:image/svg+xml,' + encodeURIComponent(botao(code));
