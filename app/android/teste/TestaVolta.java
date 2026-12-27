package br.com.xadrezim.jogo;

import android.content.Intent;
import android.net.Uri;

/** Endereços que chegam de fora (convites e volta do login): java -cp classes:android.jar br.com.xadrezim.jogo.TestaVolta */
public class TestaVolta {
  static void certo(String url, String espera) {
    String r = Tela.endereco(url == null ? null : new Intent(Intent.ACTION_VIEW, Uri.parse(url))), e = Tela.BASE + espera;
    System.out.println((r.equals(e) ? "ok   " : "FALHA ") + url + " -> " + r); if (!r.equals(e)) System.exit(1);
  }
  public static void main(String[] x) {
    String v = "br.com.xadrezim.jogo://entrou";
    certo(null, ""); certo(Tela.BASE, ""); certo(Tela.BASE + "?sala=abc123", "?sala=abc123"); certo(Tela.BASE + "?duelo=k7m2p9qx", "?duelo=k7m2p9qx");
    certo(v + "?code=5b1c2d3e-aaaa-bbbb-cccc-1234567890ab", "?code=5b1c2d3e-aaaa-bbbb-cccc-1234567890ab");
    certo(v + "?error=access_denied&error_description=x", "?error=login"); certo(v, "?error=login");
    certo(v + "?code=a%22);alert(1)//", "?error=login"); certo(Tela.BASE + "?code=5b1c2d3e-aaaa-bbbb", ""); certo(Tela.BASE + "?sala=%3Cscript%3E", "");
    System.exit(0);
  }
}
