package br.com.xadrezim.jogo;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.security.MessageDigest;
import java.util.HashSet;
import java.util.Iterator;
import java.util.Set;
import org.json.JSONObject;

/**
 * Os arquivos do jogo no aparelho. O APK já traz um jogo inteiro; as versões novas baixam só o que mudou.
 * Cada arquivo é guardado pelo próprio resumo (sha256) e só entra se o conteúdo bater com ele; a troca de versão é uma troca de lista,
 * então o jogo nunca fica pela metade se a internet cair.
 */
final class Acervo {
  interface Fonte { InputStream abre(String caminho) throws IOException; }

  private final File pasta, obj;
  private final Fonte embutido;
  private final int casca;
  private final JSONObject deFabrica;
  private JSONObject atual;

  /** casca = versão desta parte nativa: uma versão do jogo que precise de casca mais nova não é instalada por cima. */
  Acervo(File pasta, Fonte embutido, int casca) throws Exception {
    this.pasta = pasta; this.embutido = embutido; this.casca = casca;
    obj = new File(pasta, "obj"); obj.mkdirs();
    deFabrica = new JSONObject(new String(tudo(embutido.abre("versao.json")), "UTF-8"));
    atual = deFabrica;
    JSONObject guardada = le("atual.json");
    // APK instalado por cima com um jogo mais novo que o baixado: vale o do APK
    if (guardada != null && guardada.optLong("data") > deFabrica.optLong("data") && inteira(guardada)) atual = guardada;
  }

  synchronized String versao() { return atual.optString("versao"); }

  /** Abre um arquivo do jogo, ou devolve null se ele não faz parte da versão atual. */
  synchronized InputStream abre(String caminho) throws IOException {
    String h = resumo(atual, caminho); if (h == null) return null;
    return h.equals(resumo(deFabrica, caminho)) ? embutido.abre(caminho) : new FileInputStream(new File(obj, h));
  }

  /** Procura versão nova e baixa o que falta. "" = já está na mais nova; "casca" = precisa de um APK mais novo; senão, o nome da versão pronta para trocar. */
  String procura(String base) throws Exception {
    JSONObject nova = new JSONObject(new String(baixa(base + "versao.json?" + System.currentTimeMillis()), "UTF-8"));
    synchronized (this) { if (nova.optLong("data") <= atual.optLong("data")) return ""; }
    if (nova.optInt("casca", 1) > casca) return "casca";
    JSONObject lista = nova.getJSONObject("arquivos");
    for (Iterator<String> i = lista.keys(); i.hasNext();) {
      String caminho = i.next(), h = resumo(nova, caminho); if (h == null) throw new IOException("lista inválida: " + caminho);
      if (h.equals(resumo(deFabrica, caminho)) || new File(obj, h).isFile()) continue;
      byte[] d = baixa(base + caminho.replace(" ", "%20"));
      if (!h.equals(sha(d))) throw new IOException("arquivo não confere: " + caminho); // site ainda publicando: tenta de novo depois
      grava(new File(obj, h), d);
    }
    grava(new File(pasta, "nova.json"), nova.toString().getBytes("UTF-8"));
    return nova.optString("versao");
  }

  /** Passa a usar a versão baixada e joga fora o que ficou sem uso. */
  synchronized boolean troca() {
    JSONObject nova = le("nova.json"); if (nova == null || !inteira(nova)) return false;
    if (!new File(pasta, "nova.json").renameTo(new File(pasta, "atual.json"))) return false;
    atual = nova; Set<String> usa = new HashSet<String>(); JSONObject l = nova.optJSONObject("arquivos");
    for (Iterator<String> i = l.keys(); i.hasNext();) usa.add(resumo(nova, i.next()));
    File[] todos = obj.listFiles(); if (todos != null) for (File f : todos) if (!usa.contains(f.getName())) f.delete();
    return true;
  }

  private boolean inteira(JSONObject v) {
    JSONObject l = v.optJSONObject("arquivos"); if (l == null || !l.has("index.html") || v.optInt("casca", 1) > casca) return false;
    for (Iterator<String> i = l.keys(); i.hasNext();) { String c = i.next(), h = resumo(v, c); if (h == null || !h.equals(resumo(deFabrica, c)) && !new File(obj, h).isFile()) return false; }
    return true;
  }
  private static String resumo(JSONObject v, String caminho) {
    JSONObject l = v.optJSONObject("arquivos"); String h = l == null ? "" : l.optString(caminho); return h.matches("[0-9a-f]{64}") ? h : null;
  }
  private JSONObject le(String nome) {
    try { File f = new File(pasta, nome); return f.isFile() ? new JSONObject(new String(tudo(new FileInputStream(f)), "UTF-8")) : null; } catch (Exception e) { return null; }
  }
  private void grava(File f, byte[] d) throws IOException {
    File t = new File(pasta, "tmp-" + f.getName()); OutputStream o = new FileOutputStream(t); try { o.write(d); } finally { o.close(); }
    if (!t.renameTo(f)) throw new IOException("não gravou " + f.getName());
  }
  private static byte[] baixa(String url) throws IOException {
    HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection(); c.setConnectTimeout(15000); c.setReadTimeout(30000); c.setUseCaches(false);
    try { if (c.getResponseCode() != 200) throw new IOException(c.getResponseCode() + " em " + url); return tudo(c.getInputStream()); } finally { c.disconnect(); }
  }
  static byte[] tudo(InputStream i) throws IOException {
    try { ByteArrayOutputStream o = new ByteArrayOutputStream(); byte[] b = new byte[16384]; for (int n; (n = i.read(b)) > 0;) o.write(b, 0, n); return o.toByteArray(); } finally { i.close(); }
  }
  static String sha(byte[] d) throws IOException {
    try { StringBuilder s = new StringBuilder(); for (byte b : MessageDigest.getInstance("SHA-256").digest(d)) s.append(Character.forDigit(b >> 4 & 15, 16)).append(Character.forDigit(b & 15, 16)); return s.toString(); }
    catch (java.security.NoSuchAlgorithmException e) { throw new IOException(e); }
  }
}
