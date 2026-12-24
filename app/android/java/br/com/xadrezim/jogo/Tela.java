package br.com.xadrezim.jogo;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.DialogInterface;
import android.content.Intent;
import android.content.pm.PackageInfo;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Map;
import org.json.JSONObject;

/** A tela do jogo: abre os arquivos guardados no aparelho no mesmo endereço do site, para sala online e convites funcionarem igual. */
public class Tela extends Activity {
  static final int CASCA = 1;
  static final String BASE = "https://viniruanovr.github.io/XADREZ-RUANO/novo/";
  private WebView web;
  private Acervo acervo;
  private volatile boolean procurando;

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    try {
      acervo = new Acervo(new File(getNoBackupFilesDir(), "jogo"), new Acervo.Fonte() { @Override public InputStream abre(String c) throws IOException { return getAssets().open("jogo/" + c); } }, CASCA);
      // versão baixada na última vez que o jogo ficou aberto: já começa com ela
      acervo.troca();
    } catch (Exception e) { throw new RuntimeException(e); }
    abreTela(getIntent());
    avisaWebViewVelho();
  }

  private void abreTela(Intent i) {
    web = new WebView(this); web.setBackgroundColor(0xFFFF5470); web.setOverScrollMode(View.OVER_SCROLL_NEVER); web.setHapticFeedbackEnabled(false);
    WebSettings s = web.getSettings(); s.setJavaScriptEnabled(true); s.setDomStorageEnabled(true); s.setMediaPlaybackRequiresUserGesture(false); s.setTextZoom(100); s.setSupportZoom(false); s.setAllowFileAccess(false); s.setAllowContentAccess(false);
    web.setWebChromeClient(new WebChromeClient()); web.setWebViewClient(new Cliente()); web.addJavascriptInterface(new Ponte(), "XadrezimApp");
    setContentView(web); telaCheia(); web.loadUrl(endereco(i));
  }

  /** Só o código da sala vem do link de convite; o resto do endereço é sempre o do jogo. */
  private static String endereco(Intent i) {
    Uri u = i == null ? null : i.getData(); String sala = u == null || !u.isHierarchical() ? null : u.getQueryParameter("sala");
    return sala != null && sala.matches("[a-zA-Z0-9]{3,20}") ? BASE + "?sala=" + sala : BASE;
  }
  @Override protected void onNewIntent(Intent i) { super.onNewIntent(i); setIntent(i); if (!BASE.equals(endereco(i))) web.loadUrl(endereco(i)); }

  private final class Cliente extends WebViewClient {
    @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
      String u = r.getUrl().toString(); if (!u.startsWith(BASE) || !"GET".equals(r.getMethod())) return null;
      String c = Uri.decode(u.substring(BASE.length()).split("[?#]", 2)[0]); if (c.isEmpty()) c = "index.html";
      try {
        InputStream i = acervo.abre(c); if (i == null) return null;
        String t = tipo(c); Map<String, String> h = new HashMap<String, String>(); h.put("Cache-Control", "no-cache");
        return new WebResourceResponse(t, t.startsWith("text/") || t.endsWith("json") ? "utf-8" : null, 200, "OK", h, i);
      } catch (IOException e) { return null; }
    }
    @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
      if (r.getUrl().toString().startsWith(BASE) && !r.getUrl().toString().endsWith(".apk")) return false;
      abreFora(r.getUrl()); return true;
    }
    // o Android derrubou a página para liberar memória: abre de novo, a partida está guardada
    @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) { if (v == web) { v.destroy(); abreTela(null); } return true; }
  }
  private static String tipo(String c) {
    String f = c.substring(c.lastIndexOf('.') + 1);
    if (f.equals("html")) return "text/html"; if (f.equals("js")) return "text/javascript"; if (f.equals("css")) return "text/css"; if (f.equals("json")) return "application/json";
    if (f.equals("webp")) return "image/webp"; if (f.equals("png")) return "image/png"; if (f.equals("glb")) return "model/gltf-binary"; if (f.equals("webmanifest")) return "application/manifest+json"; return "application/octet-stream";
  }
  private void abreFora(Uri u) { try { startActivity(new Intent(Intent.ACTION_VIEW, u).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); } catch (Exception e) { /* sem navegador */ } }

  /** O que a página pode pedir ao aparelho (src/aparelho.js). */
  private final class Ponte {
    @JavascriptInterface public String versao() { return acervo.versao(); }
    @JavascriptInterface public void procura() {
      if (procurando) return; procurando = true;
      new Thread(new Runnable() { @Override public void run() {
        String r; try { String v = acervo.procura(BASE); r = v.isEmpty() ? "igual" : v.equals("casca") ? "casca" : "pronta"; } catch (Exception e) { r = "falhou"; }
        procurando = false; diz(r);
      } }).start();
    }
    @JavascriptInterface public void troca() { runOnUiThread(new Runnable() { @Override public void run() { if (acervo.troca()) web.reload(); else diz("falhou"); } }); }
    @JavascriptInterface public void baixaApk() { runOnUiThread(new Runnable() { @Override public void run() { abreFora(Uri.parse(BASE + "android/xadrezim.apk")); } }); }
    @JavascriptInterface public void manda(final String texto) {
      runOnUiThread(new Runnable() { @Override public void run() { startActivity(Intent.createChooser(new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, texto), "Mandar convite")); } });
    }
    @JavascriptInterface public void acesa(final boolean sim) {
      runOnUiThread(new Runnable() { @Override public void run() { if (sim) getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON); else getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON); } });
    }
  }
  private void diz(final String r) { runOnUiThread(new Runnable() { @Override public void run() { web.evaluateJavascript("window.doApp&&doApp(" + JSONObject.quote(r) + ")", null); } }); }

  private void telaCheia() {
    if (Build.VERSION.SDK_INT >= 28) getWindow().getAttributes().layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
    if (Build.VERSION.SDK_INT >= 30) {
      getWindow().setDecorFitsSystemWindows(false); WindowInsetsController c = getWindow().getDecorView().getWindowInsetsController();
      if (c != null) { c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE); c.hide(WindowInsets.Type.systemBars()); }
    } else getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE);
  }
  @Override public void onWindowFocusChanged(boolean f) { super.onWindowFocusChanged(f); if (f) telaCheia(); }
  // voltar: fecha janela aberta ou vai para o menu; já no menu, sai do jogo
  @SuppressWarnings("deprecation") @Override public void onBackPressed() {
    web.evaluateJavascript("!!(window.voltar&&voltar())", new ValueCallback<String>() { @Override public void onReceiveValue(String r) { if (!"true".equals(r)) moveTaskToBack(true); } });
  }
  @Override protected void onPause() { super.onPause(); web.onPause(); }
  @Override protected void onResume() { super.onResume(); web.onResume(); }
  @Override protected void onDestroy() { web.destroy(); super.onDestroy(); }

  /** O jogo precisa de um WebView de 2021 ou mais novo; ele é atualizado pela loja, separado do Android. */
  private void avisaWebViewVelho() {
    if (Build.VERSION.SDK_INT < 26) return; final PackageInfo p = WebView.getCurrentWebViewPackage(); int v = 999;
    try { if (p != null) v = Integer.parseInt(p.versionName.split("\\.")[0]); } catch (Exception e) { return; }
    if (v >= 94) return;
    new AlertDialog.Builder(this).setTitle("Falta uma atualização").setMessage("Atualize o Android System WebView na loja de apps para o jogo abrir direito.").setPositiveButton("Abrir a loja", new DialogInterface.OnClickListener() { @Override public void onClick(DialogInterface d, int w) { abreFora(Uri.parse("market://details?id=" + p.packageName)); } }).setNegativeButton("Agora não", null).show();
  }
}
