#!/bin/sh
# Monta o motor (Rust para WebAssembly) e põe em src/analise/motor.wasm. Precisa do Rust: https://rustup.rs
set -e; cd "$(dirname "$0")"
rustup target add wasm32-unknown-unknown
cargo build --release
mkdir -p ../src/analise; cp target/wasm32-unknown-unknown/release/motor.wasm ../src/analise/motor.wasm
ls -l ../src/analise/motor.wasm
