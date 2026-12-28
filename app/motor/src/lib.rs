// Porta de entrada do motor no navegador: o jogo escreve o pedido em `caixa`, chama `analisa` e lê a resposta no mesmo lugar.
// pedido: FEN da posição inicial, "|" e os lances feitos (e2e4 e7e5 ...).  resposta: "pontos profundidade nós lance1 lance2 ..."
// pontos são de quem está na vez, em centésimos de peão; mate em n meios-lances = 30000 - n.
#![allow(dead_code, static_mut_refs)]
mod attacks;
mod consts;
mod frc;
mod moves;
mod network;
mod position;
mod search;
mod tables;
mod thread;
mod util;

use frc::Castling;
use position::Position;
use std::sync::atomic::AtomicBool;
use tables::{HashTable, HistoryTable};
use thread::ThreadData;

const TAMANHO: usize = 16384;
static mut CAIXA: [u8; TAMANHO] = [0; TAMANHO];
static mut TABELA: Option<HashTable> = None;

#[no_mangle]
pub extern "C" fn caixa() -> *mut u8 {
    unsafe { CAIXA.as_mut_ptr() }
}
#[no_mangle]
pub extern "C" fn tamanho() -> usize {
    TAMANHO
}

// esquece o que aprendeu da partida anterior, para a mesma partida dar sempre o mesmo resultado
#[no_mangle]
pub extern "C" fn limpa() {
    unsafe {
        if let Some(t) = TABELA.as_mut() {
            t.clear()
        }
    }
}

#[no_mangle]
pub extern "C" fn analisa(len: usize, nos: u32) -> usize {
    unsafe {
        let pedido = std::str::from_utf8(&CAIXA[..len.min(TAMANHO)]).unwrap_or("");
        let resposta = pensa(pedido, u64::from(nos)).unwrap_or_default();
        let n = resposta.len().min(TAMANHO);
        CAIXA[..n].copy_from_slice(&resposta.as_bytes()[..n]);
        n
    }
}

fn pensa(pedido: &str, nos: u64) -> Option<String> {
    let tabela = unsafe {
        TABELA.get_or_insert_with(|| {
            let mut t = HashTable::default();
            t.resize(16);
            t
        })
    };
    let (fen, lances) = pedido.split_once('|')?;
    let mut roque = Castling::default();
    let mut pos = Position::from_fen(fen, &mut roque);
    let mut pilha = Vec::new();
    for l in lances.split_whitespace() {
        pilha.push(pos.hash());
        let mov = *pos.movegen::<true>(&roque).iter().find(|m| m.to_uci(&roque) == l)?;
        if pos.make(mov, &roque) {
            return None;
        }
    }
    // o akimbo dá empate quando a busca volta uma única vez a uma posição da partida. Para jogar é bom; para analisar, faz
    // um lance normal parecer erro. Aqui só fica na memória a posição que já apareceu duas vezes, e a próxima seria a terceira
    let vistas = pilha.clone();
    for h in pilha.iter_mut() {
        if vistas.iter().filter(|x| **x == *h).count() < 2 {
            *h = 0;
        }
    }
    // sem lance legal (mate ou afogamento) não há o que procurar, e a busca não terminaria
    if !pos.movegen::<true>(&roque).iter().any(|m| {
        let mut nova = pos;
        !nova.make(*m, &roque)
    }) {
        return None;
    }
    let para = AtomicBool::new(false);
    let mut td = ThreadData::new(&para, tabela, pilha, HistoryTable::default(), roque);
    td.max_nodes = nos * 3; // termina a profundidade que começou, mas com teto
    let (melhor, pontos) = search::go(&pos, &mut td, 64, nos);
    tabela.age_up();
    let mut r = format!("{pontos} {} {}", td.fundo, td.nodes());
    let linha = td.linha;
    if linha.first() == Some(&melhor) {
        for m in linha.iter().take(12) {
            r += " ";
            r += &m.to_uci(&roque);
        }
    } else {
        r += " ";
        r += &melhor.to_uci(&roque);
    }
    Some(r)
}
