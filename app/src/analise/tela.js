// O painel da análise na tela de rever: botão, andamento, gráfico e resumo. As contas ficam em analise.js.
import { $ } from '../state.js';
import { chance, grave, mateEm, NOME, resumo } from './analise.js';

const plural = (n, um, varios) => n + ' ' + (n === 1 ? um : varios);
const conta = r => [r.feio + r.erro ? plural(r.feio + r.erro, 'erro', 'erros') : '', r.vacilo ? plural(r.vacilo, 'vacilo', 'vacilos') : ''].filter(Boolean).join(', ') || 'sem erros';

/* R = partida em revisão. R.a = análise pronta, R.j = o que ela diz de cada lance, R.an = andamento de 0 a 1, R.falha = não deu */
export function pintaPainel(R, { nomes, lados, analisar, ir }) {
  const e = $('analise');
  if (!R.a) {
    if (R.an >= 0) { if (!e.querySelector('.andando')) e.innerHTML = '<div class="andando"><b></b><i><u></u></i></div>'; e.querySelector('b').textContent = 'Analisando a partida, ' + Math.round(R.an * 100) + '%'; e.querySelector('u').style.width = R.an * 100 + '%'; return; }
    e.innerHTML = '<button class="btn amar" id="anVai">' + (R.falha ? 'Não deu para analisar. Tentar de novo' : 'Ver onde errei') + '</button>'; $('anVai').onclick = analisar; $('anVai').disabled = !R.moves.length; return;
  }
  if (e.dataset.mv !== R.p.mv || !e.querySelector('.grafico')) {
    e.dataset.mv = R.p.mv; const n = R.moves.length, y = i => 100 - 100 * chance(R.a.cp[i] * (i % 2 ? -1 : 1)); // altura = chance do Amarelo
    const linha = R.a.cp.map((_, i) => i + ' ' + y(i).toFixed(1)).join('L');
    e.innerHTML = `<button class="grafico" aria-label="Gráfico da partida. Toque para ir a um lance"><svg viewBox="0 0 ${n} 100" preserveAspectRatio="none" aria-hidden="true"><path class="am" d="M0 100L${linha}L${n} 100z"/><path class="fio" d="M${linha}"/><path class="meio" d="M0 50H${n}"/></svg>${R.j.map((j, i) => grave(j.nota) && lados.includes(i % 2 ? 'b' : 'w') ? `<i style="left:${(i + 1) / n * 100}%;top:${y(i + 1)}%"></i>` : '').join('')}<u></u></button>
     <div class="resumo">${['w', 'b'].sort(c => lados.includes(c) ? -1 : 1).map(c => { const r = resumo(R.j, c); return r.precisao === null ? '' : `<div><span></span><b>${r.precisao}% precisão</b><small>${conta(r)}</small></div>`; }).join('')}<button class="btn amar" id="anProx"></button></div>`;
    [...e.querySelectorAll('.resumo span')].forEach((s, i) => { s.textContent = nomes[i]; });
    e.querySelector('.grafico').onclick = ev => { const r = ev.currentTarget.getBoundingClientRect(); if (ev.detail) ir(Math.round((ev.clientX - r.left) / r.width * n)); };
  }
  e.querySelector('.grafico>u').style.left = R.i / R.moves.length * 100 + '%';
  // o próximo erro de quem joga aqui; depois do último, volta ao primeiro
  const erros = R.j.map((j, i) => i + 1).filter(i => ['feio', 'erro', 'vacilo'].includes(R.j[i - 1].nota) && lados.includes(i % 2 ? 'w' : 'b')), b = $('anProx');
  b.disabled = !erros.length; b.textContent = !erros.length ? 'Nenhum erro' : erros.some(i => i > R.i) ? 'Próximo erro' : 'Primeiro erro'; b.onclick = () => ir(erros.find(i => i > R.i) || erros[0]);
}
// o que dizer do lance que acabou de aparecer; san(i) = nome do melhor lance da posição i
export function comenta(R, san) {
  const i = R.i - 1, j = R.j?.[i]; if (!j || !j.nota) return null; if (j.nota === 'melhor') return { nota: 'melhor', texto: '' };
  const tinha = mateEm(R.a.cp[i]), leva = mateEm(R.a.cp[i + 1]), em = n => 'xeque-mate em ' + plural(n, 'lance', 'lances');
  return { nota: j.nota, texto: 'Melhor era ' + san(i) + '.' + (tinha > 0 ? ' Dava ' + em(tinha) + '.' : leva > 0 ? ' Agora o adversário tem ' + em(leva) + '.' : '') };
}
export { NOME };
