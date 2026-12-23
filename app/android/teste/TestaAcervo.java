package br.com.xadrezim.jogo;

import com.sun.net.httpserver.*;
import java.io.*;
import java.nio.file.*;
import java.util.*;
import org.json.JSONObject;

/** Atualização do app contra um servidor local: java -cp classes:android.jar br.com.xadrezim.jogo.TestaAcervo pasta-dist */
public class TestaAcervo {
  static Map<String, byte[]> site = new HashMap<>(); static List<String> pedidos = new ArrayList<>();
  static void certo(boolean ok, String o) { System.out.println((ok ? "ok   " : "FALHA ") + o); if (!ok) System.exit(1); }
  static String le(Acervo a, String c) throws Exception { InputStream i = a.abre(c); return i == null ? null : new String(Acervo.tudo(i), "UTF-8"); }
  static void publica(String versao, long data, int casca, Map<String, byte[]> arq) throws Exception {
    JSONObject l = new JSONObject(); for (String k : arq.keySet()) l.put(k, Acervo.sha(arq.get(k)));
    site = new HashMap<>(arq); site.put("versao.json", new JSONObject().put("versao", versao).put("data", data).put("casca", casca).put("arquivos", l).toString().getBytes("UTF-8"));
  }
  public static void main(String[] x) throws Exception {
    final Path dist = Paths.get(x[0]); final File pasta = Files.createTempDirectory("acervo").toFile();
    Acervo.Fonte f = c -> Files.newInputStream(dist.resolve(c));
    HttpServer s = HttpServer.create(new java.net.InetSocketAddress("127.0.0.1", 0), 0);
    s.createContext("/", e -> { String c = e.getRequestURI().getPath().substring(1); pedidos.add(c); byte[] d = site.get(c); if (d == null) e.sendResponseHeaders(404, -1); else { e.sendResponseHeaders(200, d.length); e.getResponseBody().write(d); } e.close(); }); s.start();
    String base = "http://127.0.0.1:" + s.getAddress().getPort() + "/"; JSONObject v0 = new JSONObject(new String(Files.readAllBytes(dist.resolve("versao.json")), "UTF-8")); long d0 = v0.getLong("data");
    Map<String, byte[]> a = new HashMap<>(); for (Iterator<String> i = v0.getJSONObject("arquivos").keys(); i.hasNext();) { String c = i.next(); a.put(c, Files.readAllBytes(dist.resolve(c))); }

    Acervo ac = new Acervo(pasta, f, 1); certo(ac.versao().equals(v0.getString("versao")) && le(ac, "index.html").contains("Xadrezim") && le(ac, "nada.js") == null && le(ac, "../../segredo") == null, "abre o jogo que vem no APK");
    publica("igual", d0, 1, a); certo(ac.procura(base).equals("") && !ac.troca(), "mesma versão: não baixa nada");
    byte[] html = "<html>novo Xadrezim".getBytes("UTF-8"); a.put("index.html", html); a.put("assets/novo.js", "1".getBytes()); publica("v2", d0 + 1, 1, a); pedidos.clear();
    certo(ac.procura(base).equals("v2") && pedidos.size() == 3, "baixa só o que mudou: " + pedidos); certo(!le(ac, "index.html").startsWith("<html>novo"), "enquanto não troca, segue na versão atual");
    certo(ac.troca() && le(ac, "index.html").startsWith("<html>novo") && le(ac, "assets/novo.js").equals("1") && le(ac, "icon-192.png") != null, "troca para a nova");
    ac = new Acervo(pasta, f, 1); certo(ac.versao().equals("v2") && le(ac, "index.html").startsWith("<html>novo"), "abre de novo na versão nova");
    a.put("index.html", "v3".getBytes()); publica("v3", d0 + 2, 1, a); site.put("index.html", "cortado".getBytes()); boolean erro = false; try { ac.procura(base); } catch (IOException e) { erro = true; }
    certo(erro && !ac.troca() && ac.versao().equals("v2"), "arquivo adulterado ou pela metade não entra");
    site.put("index.html", "v3".getBytes()); certo(ac.procura(base).equals("v3") && ac.troca() && le(ac, "index.html").equals("v3") && new File(pasta, "obj").list().length == 2, "tenta de novo, troca e limpa o que sobrou");
    publica("v4", d0 + 3, 2, a); certo(ac.procura(base).equals("casca") && ac.versao().equals("v3"), "versão que pede app mais novo não entra por cima");
    for (File o : new File(pasta, "obj").listFiles()) o.delete(); ac = new Acervo(pasta, f, 1); certo(ac.versao().equals(v0.getString("versao")) && le(ac, "index.html").contains("Xadrezim"), "faltou arquivo baixado: volta para o do APK");
    s.stop(0); System.exit(0);
  }
}
