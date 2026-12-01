// Page de consultation servie à l'adresse de partage. Elle ne contient aucune
// donnée : tout est demandé ensuite au serveur, qui ne répond que pour le
// dossier partagé.

const CSS = `
:root{--bg:#f6f4ef;--panel:#fffdf9;--ink:#1f2328;--muted:#646a73;--line:#e2ddd3;--accent:#0b5d5a;--accent-soft:#e3f0ee;--quote:#faf6ea;--quote-line:#c9a227;--ok:#1d6f42;--ok-bg:#e3f3e9;--warn:#8a5a00;--warn-bg:#fbefd2}
@media (prefers-color-scheme:dark){:root{--bg:#15171a;--panel:#1d2024;--ink:#e8e6e1;--muted:#a0a6af;--line:#30343a;--accent:#6fc7c1;--accent-soft:#1f3433;--quote:#23221c;--quote-line:#b8962a;--ok:#7fd3a0;--ok-bg:#1c3326;--warn:#e6c066;--warn-bg:#3a3017}}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.6 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif}
a{color:var(--accent)}
header{position:sticky;top:0;z-index:5;background:var(--panel);border-bottom:1px solid var(--line)}
.bar{max-width:820px;margin:0 auto;padding:12px 16px;display:flex;gap:12px;align-items:center;flex-wrap:wrap}
.brand{font-weight:700;letter-spacing:.01em;text-decoration:none;color:var(--ink);white-space:nowrap}
.brand small{display:block;font-weight:400;font-size:12px;color:var(--muted)}
#q{flex:1;min-width:180px;padding:10px 12px;border:1px solid var(--line);border-radius:8px;background:var(--bg);color:var(--ink);font:inherit}
#q:focus{outline:2px solid var(--accent);outline-offset:1px}
main{max-width:820px;margin:0 auto;padding:20px 16px 64px}
.note{font-size:13px;color:var(--muted);border:1px solid var(--line);background:var(--panel);border-radius:8px;padding:10px 12px;margin:0 0 20px}
h1{font-size:26px;line-height:1.25;margin:8px 0 12px;text-wrap:balance}
h1.surtitre{font-size:13px;font-weight:600;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);margin:6px 0 4px}
h2{font-size:19px;margin:32px 0 10px;padding-top:6px;border-top:1px solid var(--line)}
h3{font-size:16px;margin:22px 0 8px}
.groupe{margin:0 0 28px}
.groupe h2{border:0;padding:0;margin:0 0 8px;font-size:13px;text-transform:uppercase;letter-spacing:.07em;color:var(--muted)}
.liste{list-style:none;margin:0;padding:0;border:1px solid var(--line);border-radius:10px;background:var(--panel);overflow:hidden}
.liste li+li{border-top:1px solid var(--line)}
.liste a{display:flex;gap:10px;align-items:baseline;justify-content:space-between;padding:12px 14px;text-decoration:none;color:var(--ink)}
.liste a:hover,.liste a:focus-visible{background:var(--accent-soft)}
.liste .extrait{display:block;font-size:14px;color:var(--muted);margin-top:2px}
.pastille{flex:none;font-size:12px;padding:1px 8px;border-radius:999px;background:var(--warn-bg);color:var(--warn);white-space:nowrap}
.pastille.ok{background:var(--ok-bg);color:var(--ok)}
.pastille.pdf{background:var(--accent-soft);color:var(--accent)}
.retour{display:inline-block;margin:0 0 6px;font-size:14px;text-decoration:none}
.meta{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:13px;color:var(--muted);margin:0 0 18px}
article blockquote{margin:8px 0 18px;padding:8px 14px;background:var(--quote);border-left:3px solid var(--quote-line);border-radius:0 6px 6px 0;font-size:15px}
article blockquote p{margin:4px 0}
article ul,article ol{padding-left:22px}
article li{margin:4px 0}
.tableau{overflow-x:auto;margin:12px 0}
table{border-collapse:collapse;font-size:14px;min-width:100%}
th,td{border:1px solid var(--line);padding:6px 10px;text-align:left;vertical-align:top}
th{background:var(--panel)}
code{font-size:.92em;background:var(--panel);padding:1px 4px;border-radius:4px}
hr{border:0;border-top:1px solid var(--line);margin:24px 0}
.etat{color:var(--muted);padding:32px 0;text-align:center}
`;

// Script de la page : volontairement sans gabarits de chaînes, pour rester lisible dans ce fichier.
const JS = `
(function () {
  var base = location.pathname.replace(/\\/+$/, '');
  var vue = document.getElementById('vue');
  var champ = document.getElementById('q');
  var docs = null;
  var attente = null;

  function el(nom, attrs, texte) {
    var e = document.createElement(nom);
    if (attrs) for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (texte != null) e.textContent = texte;
    return e;
  }
  function api(op, params) {
    return fetch(base + '/a/' + op + (params ? '?' + params : ''), { credentials: 'omit' }).then(function (r) {
      if (!r.ok) throw new Error(r.status === 404 ? 'Document introuvable.' : 'Documents momentanément indisponibles. Réessayez dans une minute.');
      return r.json();
    });
  }
  function etat(texte) {
    vue.replaceChildren(el('p', { 'class': 'etat' }, texte));
  }
  function pastille(d) {
    if (d.genre === 'pdf') return el('span', { 'class': 'pastille pdf' }, 'PDF');
    if (d.type === 'texte-integral') return el('span', { 'class': 'pastille pdf' }, 'Texte');
    if (!d.maturite) return null;
    var ok = /^valid/i.test(d.maturite);
    return el('span', { 'class': 'pastille' + (ok ? ' ok' : '') }, ok ? 'Validée' : d.maturite);
  }
  function lienVers(d) {
    if (d.genre === 'pdf') return { href: base + '/a/pdf?f=' + encodeURIComponent(d.chemin), ext: true };
    return { href: '#/n/' + encodeURIComponent(d.chemin), ext: false };
  }
  function ligne(d, extrait, page) {
    var li = el('li');
    var l = lienVers(d);
    var a = el('a', { href: l.href });
    if (l.ext) { a.setAttribute('target', '_blank'); a.setAttribute('rel', 'noopener'); }
    var gauche = el('span');
    gauche.appendChild(el('span', null, d.titre + (page ? ' (p. ' + page + ')' : '')));
    if (extrait) gauche.appendChild(el('span', { 'class': 'extrait' }, extrait));
    a.appendChild(gauche);
    var p = pastille(d);
    if (p) a.appendChild(p);
    li.appendChild(a);
    return li;
  }
  var P = 'Métier/Produits GPM';
  function nomGroupe(dossier) {
    if (dossier === P) return 'Synthèses par produit';
    if (dossier === P + '/Documents') return 'Conditions générales (PDF)';
    if (dossier === P + '/Textes intégraux') return 'Texte intégral des conditions générales';
    if (dossier.indexOf(P + '/Fiches CG/') === 0) return 'Fiches · ' + dossier.slice((P + '/Fiches CG/').length).replace(/\\//g, ' · ');
    if (dossier === 'Métier') return 'Repères métier';
    if (dossier === 'Métier/Profils') return 'Profils clients';
    return dossier.replace(/^Métier\\//, '').replace(/\\//g, ' · ');
  }
  function rang(dossier) {
    if (dossier.indexOf(P + '/Fiches CG') === 0) return 0;
    if (dossier === P) return 1;
    if (dossier === P + '/Documents') return 2;
    if (dossier === P + '/Textes intégraux') return 3;
    if (dossier.indexOf('Métier') === 0) return 4;
    return 5;
  }
  function accueil() {
    document.title = 'Bibliothèque GPM';
    var groupes = {};
    docs.forEach(function (d) { (groupes[d.dossier] = groupes[d.dossier] || []).push(d); });
    var noms = Object.keys(groupes).sort(function (a, b) { return rang(a) - rang(b) || a.localeCompare(b, 'fr'); });
    var frag = document.createDocumentFragment();
    frag.appendChild(el('p', { 'class': 'note' }, 'Consultation seule. Les fiches sont des documents de travail internes : en cas de doute, le texte des conditions générales fait foi. Chaque citation d\\'une fiche renvoie à la page du PDF.'));
    noms.forEach(function (n) {
      var s = el('section', { 'class': 'groupe' });
      s.appendChild(el('h2', null, nomGroupe(n)));
      var ul = el('ul', { 'class': 'liste' });
      groupes[n].forEach(function (d) { ul.appendChild(ligne(d)); });
      s.appendChild(ul);
      frag.appendChild(s);
    });
    vue.replaceChildren(frag);
    window.scrollTo(0, 0);
  }
  function note(chemin) {
    etat('Ouverture…');
    api('note', 'f=' + encodeURIComponent(chemin)).then(function (n) {
      document.title = n.titre;
      var frag = document.createDocumentFragment();
      frag.appendChild(el('a', { 'class': 'retour', href: '#/' }, '← Tous les documents'));
      var titre = el('h1', null, n.titre);
      frag.appendChild(titre);
      var meta = el('div', { 'class': 'meta' });
      var p = n.proprietes || {};
      if (p.produit) meta.appendChild(el('span', null, p.produit));
      if (p.contrat) meta.appendChild(el('span', null, 'Contrat ' + p.contrat));
      if (p.edition) meta.appendChild(el('span', null, 'Édition ' + p.edition));
      if (p.maturite) meta.appendChild(el('span', null, 'Statut : ' + p.maturite));
      if (p.date) meta.appendChild(el('span', null, 'Mise à jour ' + p.date));
      if (meta.childNodes.length) frag.appendChild(meta);
      var art = el('article');
      art.innerHTML = n.html;
      var h1 = art.querySelector('h1');
      if (h1) { titre.className = 'surtitre'; }
      art.querySelectorAll('a[href^="#/pdf/"]').forEach(function (a) {
        var m = a.getAttribute('href').match(/^#\\/pdf\\/([^/]+)(?:\\/(\\d+))?$/);
        if (!m) return;
        a.setAttribute('href', base + '/a/pdf?f=' + m[1] + (m[2] ? '#page=' + m[2] : ''));
        a.setAttribute('target', '_blank');
        a.setAttribute('rel', 'noopener');
      });
      art.querySelectorAll('table').forEach(function (t) {
        var w = el('div', { 'class': 'tableau' });
        t.parentNode.insertBefore(w, t);
        w.appendChild(t);
      });
      frag.appendChild(art);
      vue.replaceChildren(frag);
      window.scrollTo(0, 0);
    }).catch(function (e) { etat(e.message); });
  }
  function recherche(texte) {
    api('q', 's=' + encodeURIComponent(texte)).then(function (r) {
      if (champ.value.trim() !== texte) return;
      var frag = document.createDocumentFragment();
      var s = el('section', { 'class': 'groupe' });
      s.appendChild(el('h2', null, r.resultats.length ? 'Résultats pour « ' + texte + ' »' : 'Aucun résultat pour « ' + texte + ' »'));
      var ul = el('ul', { 'class': 'liste' });
      var parChemin = {};
      docs.forEach(function (d) { parChemin[d.chemin] = d; });
      r.resultats.forEach(function (t) {
        var d = parChemin[t.chemin];
        if (d) ul.appendChild(ligne(d, t.extrait, t.page));
      });
      if (r.resultats.length) s.appendChild(ul);
      frag.appendChild(s);
      vue.replaceChildren(frag);
    }).catch(function (e) { etat(e.message); });
  }
  function route() {
    if (!docs) return;
    var h = location.hash;
    var m = h.match(/^#\\/n\\/(.+)$/);
    if (m) { champ.value = ''; return note(decodeURIComponent(m[1])); }
    var texte = champ.value.trim();
    if (texte.length >= 2) return recherche(texte);
    accueil();
  }
  champ.addEventListener('input', function () {
    clearTimeout(attente);
    attente = setTimeout(function () {
      if (location.hash && location.hash !== '#/') { history.pushState(null, '', '#/'); }
      route();
    }, 280);
  });
  window.addEventListener('hashchange', route);
  etat('Chargement des documents. La première ouverture peut prendre jusqu\\'à une minute.');
  api('index').then(function (r) { docs = r.documents; route(); }).catch(function (e) { etat(e.message); });
})();
`;

export function page(nonce: string): string {
  return `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<meta name="referrer" content="no-referrer">
<title>Bibliothèque GPM</title>
<style>${CSS}</style>
</head>
<body>
<header><div class="bar">
<a class="brand" href="#/">Bibliothèque GPM<small>Produits, conditions générales et savoir métier</small></a>
<input id="q" type="search" placeholder="Rechercher : délai de carence, franchise, résiliation…" autocomplete="off" aria-label="Rechercher dans les documents">
</div></header>
<main id="vue"></main>
<script nonce="${nonce}">${JS}</script>
</body>
</html>`;
}
