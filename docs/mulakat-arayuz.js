import {
  hazirlikMarkdown, metinKimligi, mulakatIstemi, mulakatYaniti, soruSeti, soruTuruEtiketi, starDenetle,
} from './lib/mulakat.js';

const saklamaOneki = 'staj-cv-kocu-mulakat:';
const cevapSiniri = 12_000;

export function mulakatBaslat({ id, oge, claudeAc, indir }) {
  const kart = id('mulakat');
  const dil = id('mulakat-dil');
  const istem = id('mulakat-istem');
  const istemAlani = id('mulakat-istem-alani');
  const istemDurum = id('mulakat-istem-durum');
  const kayitDurum = id('mulakat-kayit-durum');
  const yanit = id('mulakat-yanit');
  const yanitDurum = id('mulakat-yanit-durum');
  const yanitSonuc = id('mulakat-yanit-sonuc');
  const baski = id('mulakat-baski');
  const taslaklar = new Map();
  let oturum;

  function istemiKaldir() {
    istem.value = '';
    istemAlani.hidden = true;
    istemDurum.textContent = '';
  }

  function geriBildirimiKaldir() {
    yanit.value = '';
    yanitDurum.textContent = '';
    yanitSonuc.replaceChildren();
  }

  function taslakYukle(anahtar) {
    kayitDurum.textContent = '';
    if (taslaklar.has(anahtar)) return taslaklar.get(anahtar);
    try {
      const kayit = JSON.parse(localStorage.getItem(anahtar));
      if (kayit && typeof kayit === 'object' && !Array.isArray(kayit)) {
        return Object.assign(Object.create(null), kayit);
      }
    } catch {
      kayitDurum.textContent = 'Saklanan mülakat cevapları okunamadı.';
    }
    return Object.create(null);
  }

  function ilerlemeyiGoster() {
    const { sorular, cevaplar, denetimler } = oturum;
    const yazilan = sorular.filter(({ id }) => cevaplar[id]?.trim()).length;
    const denetlenen = Object.keys(denetimler).length;
    id('mulakat-ilerleme').textContent = `${yazilan}/${sorular.length} taslak · ${denetlenen}/${sorular.length} denetlendi`;
  }

  function denetimIcerigi(sonuc) {
    const { puan, toplamPuan, saniye, kelime, kontrolListesi } = sonuc;
    const dakika = Math.floor(saniye / 60);
    const liste = oge('ul');
    for (const { ad, puan, oneri } of kontrolListesi) {
      liste.append(oge('li', `${ad} · ${puan}/1${oneri ? ' · ' + oneri : ''}`));
    }
    return [oge('p', `STAR · ${puan}/${toplamPuan} · ${kelime} kelime · Yaklaşık ${dakika} dk ${saniye % 60} sn`), liste];
  }

  function soruSatiri(soru, i) {
    const satir = oge('li');
    const baslik = oge('h3', soru.soru);
    baslik.lang = dil.value;
    const tur = oge('p', soruTuruEtiketi(soru.tur, dil.value), 'mulakat-tur');
    tur.lang = dil.value;
    const neden = oge('p', soru.neden, 'muted');
    const ipucu = oge('p', soru.ipucu);
    neden.lang = ipucu.lang = dil.value;
    const cevap = oge('textarea');
    cevap.id = 'mulakat-cevap-' + i;
    cevap.rows = 4;
    cevap.maxLength = cevapSiniri;
    cevap.lang = dil.value;
    cevap.value = oturum.cevaplar[soru.id] ?? '';
    const etiket = oge('label', `${i + 1}. sorunun cevap taslağı`);
    etiket.htmlFor = cevap.id;
    const dugme = oge('button', 'Denetle', 'secondary');
    dugme.type = 'button';
    dugme.setAttribute('aria-label', `${i + 1}. sorunun cevabını denetle`);
    const geriBildirim = oge('div');
    const durum = oge('p', '', 'status');
    durum.setAttribute('role', 'status');
    cevap.addEventListener('input', () => {
      oturum.cevaplar[soru.id] = cevap.value;
      delete oturum.denetimler[soru.id];
      try {
        localStorage.setItem(oturum.anahtar, JSON.stringify(oturum.cevaplar));
        kayitDurum.textContent = '';
      } catch {
        kayitDurum.textContent = 'Taslak tarayıcıya kaydedilemedi. Bu sayfa açıkken kullanılabilir.';
      }
      geriBildirim.replaceChildren();
      durum.textContent = '';
      istemiKaldir();
      ilerlemeyiGoster();
    });
    dugme.addEventListener('click', () => {
      if (!cevap.value.trim()) {
        durum.textContent = 'Denetlemek için bir cevap taslağı yazın.';
        cevap.focus();
        return;
      }
      const sonuc = starDenetle(cevap.value);
      oturum.denetimler[soru.id] = sonuc;
      geriBildirim.replaceChildren(...denetimIcerigi(sonuc));
      ilerlemeyiGoster();
      durum.textContent = `Denetim tamamlandı. ${sonuc.puan}/${sonuc.toplamPuan} puan.`;
    });
    satir.append(tur, baslik, neden, ipucu, etiket, cevap, dugme, durum, geriBildirim);
    return satir;
  }

  function sorulariGoster() {
    const { ilan, cv } = oturum;
    const ilanKimligi = ilan.id ?? 'eslesme';
    const anahtar = saklamaOneki + JSON.stringify([ilanKimligi, metinKimligi(ilan.metin), dil.value]);
    const sorular = soruSeti(ilan.metin, cv, { dil: dil.value });
    const kayit = taslakYukle(anahtar);
    const cevaplar = Object.assign(Object.create(null), kayit);
    for (const { id } of sorular) {
      if (typeof cevaplar[id] !== 'string') delete cevaplar[id];
      else cevaplar[id] = cevaplar[id].slice(0, cevapSiniri);
    }
    taslaklar.set(anahtar, cevaplar);
    Object.assign(oturum, { anahtar, sorular, cevaplar, denetimler: Object.create(null) });
    id('mulakat-sorular').replaceChildren(...sorular.map(soruSatiri));
    ilerlemeyiGoster();
    istemiKaldir();
    geriBildirimiKaldir();
  }

  function ac(ilan, cv) {
    oturum = { ilan, cv };
    id('mulakat-ilan').textContent = ilan.baslik ?? 'Eşleştirmedeki ilan';
    sorulariGoster();
    kart.hidden = false;
    id('mulakat-baslik').focus();
  }

  function kapat(kimlik) {
    if (kimlik && oturum?.ilan.id !== kimlik) return;
    oturum = undefined;
    kart.hidden = true;
    id('mulakat-ilan').textContent = '';
    id('mulakat-sorular').replaceChildren();
    id('mulakat-ilerleme').textContent = '';
    kayitDurum.textContent = '';
    istemiKaldir();
    geriBildirimiKaldir();
  }

  function temizle() {
    kapat();
    taslaklar.clear();
    baskiyiKaldir();
    dil.value = 'tr';
    id('mulakat-maske').checked = true;
    try {
      for (let i = localStorage.length - 1; i >= 0; i--) {
        const anahtar = localStorage.key(i);
        if (anahtar?.startsWith(saklamaOneki)) localStorage.removeItem(anahtar);
      }
      return true;
    } catch {
      return false;
    }
  }

  function istemHazirla(sekmeAc) {
    const { ilan, cv, sorular, cevaplar } = oturum;
    const maskeAcik = id('mulakat-maske').checked;
    claudeAc(mulakatIstemi(ilan.metin, cv, sorular, cevaplar, { maskeAcik }), istem, istemAlani, istemDurum, sekmeAc);
  }

  dil.addEventListener('change', sorulariGoster);
  id('mulakat-maske').addEventListener('change', istemiKaldir);
  id('mulakat-claude').addEventListener('click', () => istemHazirla(true));
  id('mulakat-kopyala').addEventListener('click', () => istemHazirla(false));
  id('mulakat-yanit-formu').addEventListener('submit', olay => {
    olay.preventDefault();
    yanitSonuc.replaceChildren();
    try {
      const sorular = new Map(oturum.sorular.map(soru => [soru.id, soru.soru]));
      const { sonuc, atilan } = mulakatYaniti(yanit.value, sorular.keys());
      for (const satir of sonuc.geri_bildirim) {
        const bolum = oge('section');
        bolum.append(oge('h3', sorular.get(satir.soru_id)));
        for (const [alan, etiket] of Object.entries({
          durum: 'Durum', gorev: 'Görev', eylem: 'Eylem', sonuc: 'Sonuç', takip_sorusu: 'Takip sorusu',
        })) {
          if (!satir[alan]) continue;
          const paragraf = oge('p');
          paragraf.append(oge('strong', etiket + ' · '), oge('span', satir[alan]));
          bolum.append(paragraf);
        }
        yanitSonuc.append(bolum);
      }
      if (sonuc.prova_sorusu) yanitSonuc.append(oge('h3', 'İlk prova sorusu'), oge('p', sonuc.prova_sorusu));
      yanitDurum.textContent = `${sonuc.geri_bildirim.length} cevap için geri bildirim gösteriliyor. ${atilan} geçersiz öğe çıkarıldı.`;
    } catch (hata) {
      yanitDurum.textContent = hata.message;
      yanit.focus();
    }
  });

  id('mulakat-indir').addEventListener('click', () => {
    const { sorular, cevaplar, denetimler } = oturum;
    indir(hazirlikMarkdown(sorular, cevaplar, denetimler), 'text/markdown;charset=utf-8', 'mulakat-hazirligi.md');
  });
  id('mulakat-yazdir').addEventListener('click', () => {
    const { sorular, cevaplar, denetimler } = oturum;
    baski.replaceChildren(oge('h1', 'Mülakat hazırlığı'));
    sorular.forEach(({ id, tur, soru, neden, ipucu }, i) => {
      const bolum = oge('section');
      bolum.append(oge('h2', `${i + 1}. ${soru}`), oge('p', soruTuruEtiketi(tur, dil.value)), oge('p', neden),
        oge('p', ipucu), oge('h3', 'Cevap taslağı'), oge('p', cevaplar[id]?.trim() || '____________________', 'mulakat-baski-cevap'));
      if (denetimler[id]) bolum.append(...denetimIcerigi(denetimler[id]));
      baski.append(bolum);
    });
    baski.hidden = false;
    document.body.classList.add('mulakat-yazdir');
    window.print();
  });
  function baskiyiKaldir() {
    document.body.classList.remove('mulakat-yazdir');
    baski.hidden = true;
    baski.replaceChildren();
  }
  window.addEventListener('afterprint', baskiyiKaldir);

  return { ac, kapat, temizle };
}
