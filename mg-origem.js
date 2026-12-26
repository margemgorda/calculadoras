/* Margem Gorda: marca de onde veio a visita nos botões de compra da Kiwify.
   Origem, nesta ordem: ?src= no endereço da página; senão, o site de onde a pessoa veio
   (Instagram, TikTok, YouTube); senão, a origem guardada de uma visita anterior (até 30 dias);
   senão, "site". A Kiwify mostra o src em cada venda. Nada de dado pessoal: só a palavra da origem. */
(function () {
  var CHAVE = 'mg_src', DIAS = 30;
  function limpa(v) { return (v || '').toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 20); }
  function daUrl() {
    try { return limpa(new URLSearchParams(location.search).get('src')); } catch (e) { return ''; }
  }
  function doReferrer() {
    var r = (document.referrer || '').toLowerCase();
    if (r.indexOf('instagram.') > -1) return 'ig';
    if (r.indexOf('tiktok.') > -1) return 'tt';
    if (r.indexOf('youtube.') > -1 || r.indexOf('youtu.be') > -1) return 'yt';
    if (r.indexOf('facebook.') > -1 || r.indexOf('fb.') > -1) return 'fb';
    return '';
  }
  function guardada() {
    try {
      var g = JSON.parse(localStorage.getItem(CHAVE) || 'null');
      if (g && g.v && (Date.now() - g.t) < DIAS * 864e5) return limpa(g.v);
    } catch (e) {}
    return '';
  }
  function guarda(v) {
    try { localStorage.setItem(CHAVE, JSON.stringify({ v: v, t: Date.now() })); } catch (e) {}
  }
  var nova = daUrl() || doReferrer();
  if (nova) guarda(nova);
  var origem = nova || guardada() || 'site';
  function marca() {
    var links = document.querySelectorAll('a[href*="pay.kiwify.com.br"]');
    for (var i = 0; i < links.length; i++) {
      try {
        var u = new URL(links[i].href);
        u.searchParams.set('src', origem);
        u.searchParams.set('split', '1');
        links[i].href = u.toString();
      } catch (e) {}
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', marca);
  else marca();
})();
