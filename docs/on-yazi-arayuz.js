import { onYaziIncele, onYaziIstemi, onYaziOlustur, onYaziYaniti } from './lib/on-yazi.js';

export function onYaziBaslat({ id, oge, cv, claudeAc, indir, ilanBul, hazirla }) {
  const bolum = id('on-yazi');
  const form = id('on-yazi-formu');
  const yazi = id('on-yazi-metin');
  const yanit = id('on-yazi-yanit');
  const istem = id('on-yazi-istem');
  const istemAlani = id('on-yazi-istem-alani');
  const durum = id('on-yazi-durum');
  const ciktiDurum = id('on-yazi-cikti-durum');
  const kanitDurum = id('on-yazi-kanit-durum');
  const kanitListesi = id('on-yazi-kanitlar');
  const taslaklar = new Map();
  let kimlik;
  let aktarilanYanit = '';

  const alanlar = () => Object.fromEntries(new FormData(form));

  function istemiKaldir() {
    istem.value = '';
    istemAlani.hidden = true;
    durum.textContent = '';
  }

  function kanitlariGoster(inceleme) {
    kanitListesi.replaceChildren();
    kanitListesi.hidden = true;
    kanitDurum.textContent = '';
    if (!aktarilanYanit) return;
    const { sonuc, atilan } = inceleme ?? onYaziYaniti(aktarilanYanit, cv.value);
    for (const { iddia, cv_alintisi } of sonuc.kullanilan_kanitlar.slice(0, 20)) {
      kanitListesi.append(oge('li', `${iddia} · “${cv_alintisi}”`));
    }
    kanitListesi.hidden = !kanitListesi.childElementCount;
    const gecerli = sonuc.kullanilan_kanitlar.length;
    kanitDurum.textContent = `${gecerli} kanıt doğrulandı. ${atilan} geçersiz kanıt çıkarıldı.`
      + (gecerli > 20 ? ' İlk 20 kanıt gösteriliyor.' : '');
  }

  function incele() {
    const ilan = ilanBul(kimlik);
    if (!ilan) return;
    const { sozcuk, cvDisi, isaretli, gecen, eksik } = onYaziIncele(yazi.value, ilan.metin, cv.value);
    id('on-yazi-sozcuk').textContent = `${sozcuk} sözcük · Önerilen 250–400 sözcük`;
    const alan = id('on-yazi-inceleme');
    alan.hidden = !yazi.value.trim();
    alan.replaceChildren();
    for (const ad of ['kopyala', 'indir', 'yazdir', 'hazir']) id('on-yazi-' + ad).disabled = alan.hidden;
    if (alan.hidden) return;
    if (cvDisi.length) {
      const liste = oge('ul');
      for (const { metin, beceriler } of isaretli.slice(0, 20)) {
        const satir = oge('li');
        satir.append(oge('strong', `CV’inde yok: ${beceriler.join(', ')} `), oge('mark', metin));
        liste.append(satir);
      }
      alan.append(oge('h3', 'CV’de bulunmayan beceriler'), oge('p', cvDisi.join(', ')), liste);
      if (isaretli.length > 20) alan.append(oge('p', `${isaretli.length} işaretten ilk 20’si gösteriliyor.`));
    }
    alan.append(oge('h3', 'İlan anahtar kelimeleri'),
      oge('p', `Yazıda geçen: ${gecen.join(', ') || 'Yok'}`),
      oge('p', `Yazıda geçmeyen: ${eksik.join(', ') || 'Yok'}`));
  }

  function metniGuncelle(inceleme) {
    yazi.lang = form.elements.dil.value;
    ciktiDurum.textContent = '';
    kanitlariGoster(inceleme);
    incele();
  }

  function ac(yeniKimlik) {
    if (kimlik) taslaklar.set(kimlik, { alanlar: alanlar(), yazi: yazi.value, yanit: yanit.value, aktarilanYanit });
    kimlik = yeniKimlik;
    const ilan = ilanBul(kimlik);
    const [kurum, pozisyon = ''] = ilan.baslik.split(' · ', 2);
    const taslak = taslaklar.get(kimlik);
    form.reset();
    for (const [ad, deger] of Object.entries(taslak?.alanlar ?? { kurum: pozisyon ? kurum : '', pozisyon: pozisyon || kurum })) {
      form.elements.namedItem(ad).value = deger;
    }
    yazi.value = taslak?.yazi ?? '';
    yanit.value = taslak?.yanit ?? '';
    aktarilanYanit = taslak?.aktarilanYanit ?? '';
    id('on-yazi-claude-alani').open = Boolean(yanit.value);
    id('on-yazi-ilan').textContent = ilan.baslik;
    istemiKaldir();
    bolum.hidden = false;
    metniGuncelle();
    id('on-yazi-baslik').focus();
  }

  function temizle() {
    taslaklar.clear();
    kimlik = undefined;
    aktarilanYanit = '';
    form.reset();
    yazi.value = '';
    yanit.value = '';
    istemiKaldir();
    kanitlariGoster();
    id('on-yazi-inceleme').replaceChildren();
    id('on-yazi-ilan').textContent = '';
    ciktiDurum.textContent = '';
    bolum.hidden = true;
  }

  form.addEventListener('input', () => {
    istemiKaldir();
    yazi.lang = form.elements.dil.value;
  });
  form.addEventListener('submit', olay => {
    olay.preventDefault();
    const ilan = ilanBul(kimlik);
    if (!ilan) return;
    if (yazi.value.trim() && !window.confirm('Mevcut ön yazı yeni taslakla değiştirilsin mi?')) return;
    aktarilanYanit = '';
    yazi.value = onYaziOlustur(ilan.metin, cv.value, alanlar());
    metniGuncelle();
    yazi.focus();
  });

  id('on-yazi-claude').addEventListener('click', () => {
    if (!cv.value.trim()) {
      durum.textContent = 'Claude istemini oluşturmak için İlan ve CV bölümüne CV’nizi ekleyin.';
      cv.focus();
      return;
    }
    claudeAc(onYaziIstemi(ilanBul(kimlik).metin, cv.value, alanlar()), istem, istemAlani, durum);
  });

  id('on-yazi-yanit-formu').addEventListener('submit', olay => {
    olay.preventDefault();
    if (!cv.value.trim()) {
      kanitDurum.textContent = 'Alıntıları doğrulamak için CV’nizi ekleyin.';
      cv.focus();
      return;
    }
    try {
      const inceleme = onYaziYaniti(yanit.value, cv.value);
      if (yazi.value.trim() && !window.confirm('Mevcut ön yazı Claude’un metniyle değiştirilsin mi?')) return;
      aktarilanYanit = yanit.value;
      yazi.value = inceleme.sonuc.on_yazi;
      metniGuncelle(inceleme);
      yazi.focus();
    } catch (hata) {
      kanitDurum.textContent = hata.message;
    }
  });

  yazi.addEventListener('input', () => {
    if (aktarilanYanit) {
      aktarilanYanit = '';
      kanitlariGoster();
    }
    ciktiDurum.textContent = '';
    incele();
  });
  function cvDegisti() {
    istemiKaldir();
    if (!kimlik) return;
    kanitlariGoster();
    incele();
  }
  cv.addEventListener('input', cvDegisti);
  for (const dugme of ['ornek', 'temizle']) id(dugme).addEventListener('click', cvDegisti);

  id('on-yazi-kopyala').addEventListener('click', async () => {
    const metin = yazi.value;
    const ilanKimligi = kimlik;
    try {
      await navigator.clipboard.writeText(metin);
      if (ilanKimligi === kimlik && yazi.value === metin) ciktiDurum.textContent = 'Ön yazı panoya kopyalandı.';
    } catch {
      if (ilanKimligi !== kimlik || yazi.value !== metin) return;
      yazi.focus();
      yazi.select();
      ciktiDurum.textContent = 'Otomatik kopyalama kullanılamadı. Seçili ön yazıyı kopyalayın.';
    }
  });
  id('on-yazi-indir').addEventListener('click', () => indir(yazi.value, 'text/plain;charset=utf-8', 'on-yazi.txt'));
  const baski = id('on-yazi-baski');
  id('on-yazi-yazdir').addEventListener('click', () => {
    baski.textContent = yazi.value;
    baski.lang = yazi.lang;
    baski.hidden = false;
    document.body.classList.add('on-yazi-yazdir');
    window.print();
  });
  window.addEventListener('afterprint', () => {
    document.body.classList.remove('on-yazi-yazdir');
    baski.hidden = true;
    baski.textContent = '';
  });
  id('on-yazi-hazir').addEventListener('click', () => {
    hazirla(kimlik);
    ciktiDurum.textContent = 'İlan durumu “Ön yazı hazırlandı” olarak güncellendi.';
  });

  return { ac, temizle };
}
