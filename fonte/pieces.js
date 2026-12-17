// ===== Peças em SVG, estilo barro popular (cor chapada, contorno escuro) =====
const INK = '#2A1A10';
const TEAMS = {
  w: { nome: 'Amarelo', c: '#F2C230', d: '#B98A10', l: '#FFE58A' },
  b: { nome: 'Verde', c: '#12994A', d: '#0B6B33', l: '#5FCB82' }
};

function base(t, hw) {
  const L = 50 - hw, R = 50 + hw;
  return `
  <ellipse cx="50" cy="93" rx="${hw + 9}" ry="6.5" fill="${t.c}" opacity=".55" stroke="none"/>
  <ellipse cx="50" cy="95" rx="${hw + 3}" ry="3" fill="#000" opacity=".22" stroke="none"/>
  <path d="M${L} 82 V89 A${hw} 5.5 0 0 0 ${R} 89 V82 Z" fill="#A8502B"/>
  <path d="M${L} 83.4 A${hw} 5.5 0 0 0 ${R} 83.4 V88.6 A${hw} 5.5 0 0 1 ${L} 88.6 Z" fill="${t.c}" stroke-width="1.6"/>
  <ellipse cx="50" cy="82" rx="${hw}" ry="5.5" fill="#C2643A"/>
  <path d="M${L + 4} 81 Q50 77.5 ${R - 9} 79.6" fill="none" stroke="#DD8A5E" stroke-width="1.6"/>`;
}

// ---------- PEÃO: caramelo sentado com colar do time ----------
function svgPeao(t) {
  const c = '#C97B3D', cd = '#9B5726', cl = '#E9AE73';
  return base(t, 21) + `
  <path d="M64 74 Q76 70 72 58 Q71 55 68 57 Q70 66 62 70Z" fill="${c}"/>
  <path d="M35 82 Q32 64 40 56 L60 56 Q68 64 65 82Z" fill="${c}"/>
  <path d="M43 60 Q50 57 57 60 L56 76 Q50 79 44 76Z" fill="${cl}" stroke="none"/>
  <path d="M41 82 V64 Q41 61 44.5 61 Q48 61 48 64 V82Z" fill="${c}"/>
  <path d="M52 82 V64 Q52 61 55.5 61 Q59 61 59 64 V82Z" fill="${c}"/>
  <path d="M40.5 82 Q44.5 78.5 48.5 82M51.5 82 Q55.5 78.5 59.5 82" fill="${cl}" stroke-width="1.6"/>
  <path d="M38.5 53.5 Q50 58.5 61.5 53.5 L61 59 Q50 64 39 59Z" fill="${t.c}"/>
  <circle cx="50" cy="62.5" r="3" fill="${t.l}" stroke-width="1.6"/>
  <ellipse cx="50" cy="40" rx="14" ry="13" fill="${c}"/>
  <path d="M37.5 32 Q29 31 29 44 Q30 50 34 49 Q36 41 40 37Z" fill="${cd}"/>
  <path d="M62.5 32 Q71 31 71 44 Q70 50 66 49 Q64 41 60 37Z" fill="${cd}"/>
  <ellipse cx="50" cy="47" rx="8" ry="6" fill="${cl}"/>
  <path d="M47 51 Q47 58 50 58 Q53 58 53 51Z" fill="#E2566E" stroke-width="1.6"/>
  <ellipse cx="50" cy="44" rx="3.2" ry="2.3" fill="${INK}" stroke="none"/>
  <path d="M50 46 V49 M46 49.5 Q50 52 54 49.5" fill="none" stroke-width="1.6"/>
  <circle cx="44" cy="38.5" r="2.4" fill="${INK}" stroke="none"/>
  <circle cx="56" cy="38.5" r="2.4" fill="${INK}" stroke="none"/>
  <circle cx="44.8" cy="37.6" r=".8" fill="#fff" stroke="none"/>
  <circle cx="56.8" cy="37.6" r=".8" fill="#fff" stroke="none"/>`;
}

// ---------- TORRE: filtro de barro tradicional ----------
function svgTorre(t) {
  const o = '#DE7838', od = '#B95A26', ol = '#F09A5E', r = '#D7322A';
  return base(t, 22) + `
  <path d="M42 82 L44 72 H56 L58 82Z" fill="${od}"/>
  <path d="M32 30 Q31 28 34 27 H66 Q69 28 68 30 V70 Q68 74 64 74 H36 Q32 74 32 70Z" fill="${o}"/>
  <path d="M36 31 V70" stroke="${ol}" stroke-width="3.2" fill="none"/>
  <path d="M32 35 H68 V39.5 H32Z" fill="${r}" stroke-width="1.6"/>
  <path d="M32 47.5 H68" fill="none" stroke-width="1.8"/>
  <path d="M32 50.5 H68" fill="none" stroke="${od}" stroke-width="1.4"/>
  <path d="M32 63 H68 V67.5 H32Z" fill="${r}" stroke-width="1.6"/>
  <path d="M60 56 H70 Q73 56 73 59 V62.5 H69.5 V59.5 H60Z" fill="${od}" stroke-width="1.8"/>
  <path d="M33 27 Q34 17 50 16 Q66 17 67 27Z" fill="${o}"/>
  <path d="M38 25 Q41 19.5 47 18.5" fill="none" stroke="${ol}" stroke-width="2.4"/>
  <ellipse cx="50" cy="12.5" rx="5" ry="4" fill="${t.c}"/>
  <path d="M48 16 H52" stroke-width="2"/>`;
}

// ---------- BISPO: espada-de-são-jorge no vaso de barro ----------
function svgBispo(t, id) {
  const g = '#3E9B4F', gd = '#1F5E33', edge = '#D8D25A';
  const leaves = [
    // [baseX, tipX, tipY, width]
    [41, 26, 26, 8], [59, 74, 26, 8], [45, 37, 12, 8.5], [55, 63, 12, 8.5], [50, 50, 5, 9]
  ];
  let s = '';
  leaves.forEach(([bx, tx, ty, w], i) => {
    const d = `M${bx - w / 2} 56 Q${bx - w / 2 - (tx < bx ? 4 : -1)} ${(56 + ty) / 2} ${tx} ${ty} Q${bx + w / 2 + (tx > bx ? 4 : -1)} ${(56 + ty) / 2} ${bx + w / 2} 56Z`;
    s += `<clipPath id="${id}L${i}"><path d="${d}"/></clipPath>
    <path d="${d}" fill="${g}" stroke="${INK}"/>
    <g clip-path="url(#${id}L${i})" stroke="${gd}" stroke-width="2.6" fill="none">
      ${[0, 1, 2, 3, 4].map(k => {
        const yy = 52 - k * (56 - ty) / 5.2, xx = bx + (tx - bx) * (k / 5.2);
        return `<path d="M${xx - 7} ${yy + 2} L${xx} ${yy - 2.5} L${xx + 7} ${yy + 2}"/>`;
      }).join('')}
    </g>
    <path d="${d}" fill="none" stroke="${edge}" stroke-width="1" transform="translate(0 0)" opacity=".0"/>
    <path d="${d}" fill="none" stroke="${INK}"/>`;
  });
  return base(t, 21) + s + `
  <path d="M33 55 H67 V62 H33Z" fill="#C2643A"/>
  <path d="M35 62 H65 L61 82 H39Z" fill="#C2643A"/>
  <path d="M36.2 67.5 H63.8 L63 71.5 H37Z" fill="${t.c}" stroke-width="1.6"/>
  <path d="M39 64.5 L41.5 79" stroke="#DD8A5E" stroke-width="2.2" fill="none"/>
  <path d="M36 57.5 H50" stroke="#DD8A5E" stroke-width="1.8" fill="none"/>`;
}

// ---------- CAVALO: motoboy dando grau ----------
function svgCavalo(t) {
  const red = '#D7322A', rd = '#A11E18', jk = '#3B3B3F', ocre = '#D9902F';
  return base(t, 24) + `
  <circle cx="60" cy="68" r="13" fill="${INK}"/>
  <circle cx="60" cy="68" r="5.5" fill="${ocre}" stroke-width="1.8"/>
  <circle cx="26" cy="38" r="11" fill="${INK}"/>
  <circle cx="26" cy="38" r="4.6" fill="${ocre}" stroke-width="1.8"/>
  <path d="M60 68 L30 41" stroke="#8A8A90" stroke-width="3" fill="none"/>
  <path d="M34 38 Q40 30 50 36 L66 52 Q70 58 62 60 L46 58 Q38 50 34 38Z" fill="${red}"/>
  <path d="M44 41 Q50 39 55 44" stroke="#F07A6A" stroke-width="2" fill="none"/>
  <path d="M60 60 L72 58" stroke="#8A8A90" stroke-width="3.2" fill="none"/>
  <path d="M64 24 H82 Q84 24 84 26 V42 Q84 44 82 44 H64 Q62 44 62 42 V26 Q62 24 64 24Z" fill="${t.c}"/>
  <path d="M62 30 H84" stroke="${t.d}" stroke-width="2" fill="none"/>
  <path d="M73 33 V40 M69.5 36.5 H76.5" stroke="${INK}" stroke-width="1.8" fill="none"/>
  <path d="M50 46 Q47 34 52 27 L62 29 Q64 40 60 48Z" fill="${jk}"/>
  <path d="M56 47 L50 57 L58 60" fill="none" stroke="${INK}" stroke-width="7"/>
  <path d="M56 47 L50 57 L58 60" fill="none" stroke="${jk}" stroke-width="4.2"/>
  <path d="M53 32 Q44 34 38 34" fill="none" stroke="${INK}" stroke-width="6.5"/>
  <path d="M53 32 Q44 34 38 34" fill="none" stroke="${jk}" stroke-width="3.8"/>
  <circle cx="37" cy="34" r="2.6" fill="${INK}" stroke="none"/>
  <circle cx="53" cy="18" r="10" fill="${red}"/>
  <path d="M44.5 15 Q46 21 52 22 Q47 25 44 21Z" fill="${INK}" stroke="none"/>
  <path d="M43.5 16 Q45 22.5 53 23" fill="none" stroke-width="2"/>
  <path d="M55 10 Q60 11 61.5 16" fill="none" stroke="#F07A6A" stroke-width="2"/>`;
}

// ---------- RAINHA: onça-pintada coroada sentada no tronco ----------
function svgRainha(t) {
  const o = '#D9902F', od = '#9E5E16', ol = '#F6DDA8', bark = '#7A4424', barkL = '#A9663A';
  const ring = (x, y, r = 2.8) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${od}" stroke="${INK}" stroke-width="1.5" stroke-dasharray="3 1.5"/>`;
  const dot = (x, y, r = 1.3) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}" stroke="none"/>`;
  return base(t, 23) + `
  <path d="M31 66 V81 Q50 86 69 81 V66Z" fill="${bark}"/>
  <path d="M37 70 V82 M46 72 V84 M56 71 V84 M63 69 V82" stroke="${barkL}" stroke-width="1.6" fill="none"/>
  <ellipse cx="50" cy="66" rx="19" ry="5" fill="${barkL}"/>
  <ellipse cx="50" cy="66" rx="10" ry="2.5" fill="none" stroke="${bark}" stroke-width="1.3"/>
  <path d="M63 63 Q76 64 73 76 Q71 82 66 79 Q70 72 61 68Z" fill="${o}"/>
  ${dot(69, 70)}${dot(71, 76)}
  <path d="M33 67 Q29 50 40 42 L60 42 Q71 50 67 67 Q50 70 33 67Z" fill="${o}"/>
  <path d="M43 45 Q50 42 57 45 L56.5 63 Q50 66 43.5 63Z" fill="${ol}" stroke="none"/>
  <path d="M43.5 52 V65.5 M56.5 52 V65.5" stroke-width="1.7" fill="none"/>
  <path d="M38 67.5 Q41 63.5 44.5 66.5 Q47.5 63.5 50 66.5 Q52.5 63.5 55.5 66.5 Q59 63.5 62 67.5" fill="${ol}" stroke-width="1.6"/>
  ${ring(37.5, 55)}${ring(62.5, 55)}${ring(38.5, 62.5, 2.4)}${ring(61.5, 62.5, 2.4)}${ring(49, 56, 2)}${dot(52, 61, 1.1)}${dot(46.5, 61, 1.1)}
  <path d="M37.5 40 Q50 45 62.5 40 L62 45 Q50 50 38 45Z" fill="${t.c}"/>
  <circle cx="50" cy="48.5" r="2.6" fill="${t.l}" stroke-width="1.5"/>
  <circle cx="38.5" cy="21" r="4.2" fill="${o}"/>
  <circle cx="61.5" cy="21" r="4.2" fill="${o}"/>
  <circle cx="38.7" cy="21.5" r="1.8" fill="${INK}" stroke="none"/>
  <circle cx="61.3" cy="21.5" r="1.8" fill="${INK}" stroke="none"/>
  <path d="M34 30 Q33 17 50 16.5 Q67 17 66 30 Q65 40 50 41 Q35 40 34 30Z" fill="${o}"/>
  <path d="M42 31 Q42 27.5 50 28 Q58 27.5 58 31 Q58 38.5 50 38.5 Q42 38.5 42 31Z" fill="${ol}"/>
  <path d="M47 30 H53 L50 33Z" fill="#5A2E1A" stroke-width="1.2"/>
  <path d="M50 33 V35 M46.5 35.5 Q50 38 53.5 35.5" fill="none" stroke-width="1.5"/>
  <path d="M41.5 25.5 Q44 23.5 46.5 25.5 Q44 28 41.5 25.5Z" fill="#F7D24A" stroke-width="1.4"/>
  <path d="M53.5 25.5 Q56 23.5 58.5 25.5 Q56 28 53.5 25.5Z" fill="#F7D24A" stroke-width="1.4"/>
  ${dot(44, 25.6, 1)}${dot(56, 25.6, 1)}
  ${dot(38.5, 29)}${dot(61.5, 29)}${dot(37.5, 33.5, 1.1)}${dot(62.5, 33.5, 1.1)}${dot(46, 21)}${dot(54, 21)}${dot(50, 22.5, 1.1)}${dot(42.5, 20)}${dot(57.5, 20)}
  <path d="M41 18 L41 9 L45.5 13.5 L50 7 L54.5 13.5 L59 9 L59 18Z" fill="${t.c}"/>
  <path d="M41 15.5 H59" stroke="${t.d}" stroke-width="1.6" fill="none"/>
  <circle cx="50" cy="11" r="1.4" fill="${t.l}" stroke-width="1.1"/>`;
}

// ---------- REI: arara-azul coroada no galho em Y ----------
function svgRei(t) {
  const b = '#2347B5', bd = '#16307E', bl = '#5A80E6', br = '#B5582F', brd = '#8C3F1F', y = '#F5CE2E';
  return base(t, 22) + `
  <path d="M44 82 V64 Q44 58 37 52 L29 42 Q27 39 30 38 Q33 37 35 40 L45 52 Q50 56 55 52 L65 40 Q67 37 70 38 Q73 39 71 42 L63 52 Q56 58 56 64 V82Z" fill="${br}"/>
  <path d="M47 68 V80 M53 66 V78" stroke="${brd}" stroke-width="1.6" fill="none"/>
  <path d="M44 54 Q42 68 46 81 L50 83 L54 81 Q58 68 56 54Z" fill="${bd}"/>
  <path d="M50 58 V80" stroke="${b}" stroke-width="2" fill="none"/>
  <path d="M36 38 Q35 56 50 60 Q65 56 64 38 Q62 26 50 26 Q38 26 36 38Z" fill="${b}"/>
  <path d="M45 40 Q50 37.5 55 40 M44 46 Q50 43.5 56 46 M45 52 Q50 49.5 55 52" stroke="${bl}" stroke-width="1.7" fill="none"/>
  <path d="M38 34 Q31 50 44 62 Q41 46 44 35Z" fill="${bd}"/>
  <path d="M62 34 Q69 50 56 62 Q59 46 56 35Z" fill="${bd}"/>
  <path d="M40 40 Q38 48 41 54 M60 40 Q62 48 59 54" stroke="${b}" stroke-width="1.5" fill="none"/>
  <path d="M42 59 Q45 54.5 48 59 M52 59 Q55 54.5 58 59" fill="none" stroke="${INK}" stroke-width="2.6"/>
  <circle cx="49" cy="22" r="12.5" fill="${b}"/>
  <path d="M49 25 Q55 35 62 34.5 Q55 39 47.5 30Z" fill="${y}" stroke-width="1.5"/>
  <path d="M51 20 Q64 15 67 26 Q68 34 61 36.5 Q63 29 58 27.5 Q54 27 51 26.5Z" fill="${INK}"/>
  <path d="M52 27.5 Q57 29 58.5 33.5 Q54 34 51.5 30Z" fill="#3a3a3a" stroke-width="1.5"/>
  <path d="M55 19.5 Q60 18 63 21" fill="none" stroke="#666" stroke-width="1.3"/>
  <circle cx="44" cy="19.5" r="4.2" fill="${y}" stroke-width="1.6"/>
  <circle cx="44.6" cy="19.6" r="1.9" fill="${INK}" stroke="none"/>
  <circle cx="45.3" cy="18.8" r=".7" fill="#fff" stroke="none"/>
  <path d="M40 12 L39 3.5 L44.2 7.5 L49 2.5 L53.8 7.5 L59 3.5 L58 12Z" fill="${t.c}"/>
  <path d="M40 9.5 H58" stroke="${t.d}" stroke-width="1.6" fill="none"/>
  <circle cx="49" cy="6.5" r="1.4" fill="${t.l}" stroke-width="1.1"/>`;
}

const PIECE_SVG = { p: svgPeao, r: svgTorre, b: svgBispo, n: svgCavalo, q: svgRainha, k: svgRei };
const PIECE_NOME = { k: 'Rei · Arara-azul', q: 'Rainha · Onça-pintada', b: 'Bispo · Espada-de-são-jorge', n: 'Cavalo · Motoboy', r: 'Torre · Filtro de barro', p: 'Peão · Caramelo' };

function buildPieceDefs() {
  let s = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>';
  for (const col of ['w', 'b']) for (const k of 'kqrbnp') {
    const id = 'P' + col + k;
    s += `<symbol id="${id}" viewBox="0 0 100 100"><g stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">${PIECE_SVG[k](TEAMS[col], id)}</g></symbol>`;
  }
  return s + '</defs></svg>';
}
