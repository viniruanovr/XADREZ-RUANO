// Cenas da onça: os números dela para as cenas de quatro patas.
import { mistura } from './boneco.js';
import { cenario, alinha } from './quatro-patas-cena.js';
import { ONCA, P, SENTADA } from './onca.js';

const PRONTA = mistura(new Float32Array(ONCA.n), SENTADA, P.agacha, 1);
const SENTA = alinha({ molde: ONCA, pronta: PRONTA, quadril: [.3315, -.09], peito: [.14, .07], cabeca: [.235, .04], junta: [.0835, -.010], incl: -52, arco: 14, pesc: -20 });
/* L = distância em casas (linha reta), casas = quantas casas anda, v = variação (0 ou 1), cap = captura,
   volta = quanto ela precisa virar para olhar para onde vai (radianos) */
export const cenaOnca = cenario({ ALTURA: 1.4, TOPO: .2165, MOLDE: ONCA, SENTADA, PRONTA, SENTA });
