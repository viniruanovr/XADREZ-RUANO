// Escreve dist/versao.json: a lista de arquivos do jogo com o resumo de cada um. O app Android usa isso para baixar só o que mudou.
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
const CASCA = 1; // subir quando o jogo passar a precisar de uma parte nativa nova (android/); quem tem o APK antigo é avisado para baixar o novo
const fora = /^(sw|workbox-.*|registerSW|troca)\.js$|^versao\.json$|^android\//, arquivos = {};
for (const f of readdirSync('dist', { recursive: true, withFileTypes: true })) {
  if (!f.isFile()) continue; const c = (f.parentPath + '/' + f.name).replaceAll('\\', '/').replace(/^dist\//, '');
  if (!fora.test(c)) arquivos[c] = createHash('sha256').update(readFileSync('dist/' + c)).digest('hex');
}
const data = Date.now(), versao = new Date(data).toLocaleString('pt-BR', { timeZone: 'America/Campo_Grande', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }).replace(',', '');
writeFileSync('dist/versao.json', JSON.stringify({ versao, data, casca: CASCA, arquivos }));
console.log('versao.json:', versao, Object.keys(arquivos).length, 'arquivos');
