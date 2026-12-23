// GEEGR, comportements du site vitrine
{
  // Numéro WhatsApp : le changer ici, et dans les liens « tel: » de la page.
  const NUMERO = '22893669653';
  const lien = (t) => 'https://wa.me/' + NUMERO + '?text=' + encodeURIComponent(t);
  const $ = (i) => document.getElementById(i);
  document.documentElement.classList.add('js');
  document.querySelectorAll('[data-wa]').forEach((a) => {
    a.href = lien(a.dataset.wa);
    a.target = '_blank';
    a.rel = 'noopener';
  });
  $('an').textContent = new Date().getFullYear();

  // Devis : le message WhatsApp se compose pendant la saisie
  const f = $('f');
  const maj = () => {
    const besoin = f.elements.b.value,
      moteur = !$('b2').checked;
    $('pl').hidden = !moteur;
    const val = (i) => $(i).value.trim();
    const plaque = moteur
      ? [
          ['Puissance', 'kw', 'kW'],
          ['Tension', 'v', 'V'],
          ['Courant', 'a', 'A'],
          ['Vitesse', 'tr', 'tr/min'],
        ]
          .filter((x) => val(x[1]))
          .map((x) => x[0] + ' : ' + val(x[1]) + ' ' + x[2])
      : [];
    const l = ['Bonjour GEEGR, je souhaite un devis pour ' + besoin + '.'];
    if (plaque.length) l.push('', ...plaque);
    if (val('ville')) l.push('', 'Lieu : ' + val('ville'));
    if (val('msg')) l.push('', val('msg'));
    $('envoi').href = lien(l.join('\n'));
  };
  f.addEventListener('input', maj);
  f.addEventListener('change', maj);
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    maj();
    $('envoi').click();
  });
  maj();

  // Étapes : le symbole se bobine selon l’étape lue
  const s = $('etapes'),
    li = [...s.querySelectorAll('li')];
  let en = 0;
  const suivre = () => {
    en = 0;
    const y = innerHeight * (innerWidth > 900 ? 0.55 : 0.62);
    let k = 0;
    li.forEach((x, i) => {
      if (x.getBoundingClientRect().top < y) k = i;
    });
    if (s.dataset.e !== String(k + 1) || !li[k].classList.contains('on')) {
      s.dataset.e = k + 1;
      li.forEach((x, i) => x.classList.toggle('on', i === k));
    }
  };
  addEventListener(
    'scroll',
    () => {
      en = en || requestAnimationFrame(suivre);
    },
    { passive: true },
  );
  addEventListener('resize', suivre);
  suivre();
}
