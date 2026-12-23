// Caminho de reserva do multiplayer: recados curtos por um servidor MQTT público (WebSocket seguro).
// Serve quando os dois aparelhos não conseguem se ligar direto (comum em rede de celular).
// Só o necessário do MQTT 3.1.1: conectar, assinar um tópico, publicar sem confirmação e ping.
// Tudo o que passa por aqui já sai cifrado de online.js; a perda de um recado se corrige sozinha lá.
const enc = new TextEncoder();
const texto = t => { const b = enc.encode(t); return [b.length >> 8, b.length & 255, ...b]; };
function pacote(tipo, corpo) {
  const tam = []; let n = corpo.length;
  do { let b = n % 128; n = n >> 7; if (n) b |= 128; tam.push(b); } while (n);
  const p = new Uint8Array(1 + tam.length + corpo.length);
  p[0] = tipo; p.set(tam, 1); p.set(corpo, 1 + tam.length); return p;
}
// tira do começo do buffer os pacotes inteiros; devolve [pacotes, resto]
export function separa(buf) {
  const out = [];
  for (;;) {
    let n = 0, mult = 1, i = 1, b;
    do { if (i >= buf.length || i > 4) return [out, buf]; b = buf[i++]; n += (b & 127) * mult; mult *= 128; } while (b & 128);
    if (buf.length < i + n) return [out, buf];
    out.push([buf[0], buf.subarray(i, i + n)]); buf = buf.subarray(i + n);
  }
}
export function abreRele(url, topico, { aoReceber, aoMudar }) {
  let ws = null, ok = false, fim = false, espera = 1000, relogio = 0, pulso = 0, vigia = 0, resto = new Uint8Array(0);
  const muda = v => { if (ok !== v) { ok = v; aoMudar(); } };
  function liga() {
    clearTimeout(relogio); clearInterval(pulso); clearTimeout(vigia); if (fim) return;
    resto = new Uint8Array(0);
    let eu; try { eu = ws = new WebSocket(url, 'mqtt'); } catch { return religa(); }
    eu.binaryType = 'arraybuffer';
    vigia = setTimeout(() => { if (ws === eu && !ok) cai(eu); }, 12000);
    eu.onopen = () => eu.send(pacote(0x10, [...texto('MQTT'), 4, 2, 0, 45, ...texto('xdz' + Math.random().toString(36).slice(2, 14))]));
    eu.onclose = eu.onerror = () => cai(eu);
    eu.onmessage = e => {
      if (ws !== eu) return;
      const novo = new Uint8Array(e.data), junto = new Uint8Array(resto.length + novo.length);
      junto.set(resto); junto.set(novo, resto.length);
      const [ps, r] = separa(junto); resto = r.slice();
      for (const [cab, corpo] of ps) {
        const tipo = cab >> 4;
        if (tipo === 2) { if (corpo[1]) return cai(eu); eu.send(pacote(0x82, [0, 1, ...texto(topico), 0])); }
        else if (tipo === 9) { espera = 1000; clearTimeout(vigia); pulso = setInterval(() => { try { eu.send(pacote(0xC0, [])); } catch { cai(eu); } }, 20000); muda(true); }
        else if (tipo === 3) { const t = corpo[0] << 8 | corpo[1]; aoReceber(corpo.slice(2 + t + ((cab >> 1 & 3) ? 2 : 0))); }
      }
    };
  }
  function cai(eu) {
    if (ws !== eu) return;
    ws = null; clearInterval(pulso); clearTimeout(vigia); try { eu.close(); } catch { }
    muda(false); religa();
  }
  function religa() { if (fim) return; clearTimeout(relogio); relogio = setTimeout(liga, espera); espera = Math.min(espera * 2, 15000); }
  liga();
  return {
    get aberto() { return ok; },
    envia(bytes) { if (!ok || ws?.readyState !== 1) return false; ws.send(pacote(0x30, [...texto(topico), ...bytes])); return true; },
    // voltou do segundo plano ou da falta de internet: não espera a próxima tentativa
    acorda() { if (fim) return; espera = 1000; if (!ok || ws?.readyState !== 1) { const v = ws; ws = null; try { v?.close(); } catch { } muda(false); liga(); } },
    fecha() { fim = true; clearTimeout(relogio); clearInterval(pulso); clearTimeout(vigia); try { ws?.close(); } catch { } ws = null; ok = false; }
  };
}
