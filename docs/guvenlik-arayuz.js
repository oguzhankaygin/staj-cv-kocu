import { dogrulamaListesi, guvenlikIstemi, guvenlikKontrolu, guvenlikYaniti, riskDuzeyleri } from './lib/guvenlik.js';

export function riskRozeti(oge, duzey) {
  return oge('span', duzey, 'risk-rozet risk-' + riskDuzeyleri.indexOf(duzey));
}

export function guvenlikBaslat({ id, oge, claudeAc }) {
  const metin = id('guvenlik-metin');
  const sonucAlani = id('guvenlik-sonuc');
  const kuralSonucu = id('guvenlik-kural-sonucu');
  const durum = id('guvenlik-durum');
  const istem = id('guvenlik-istem');
  const istemAlani = id('guvenlik-istem-alani');
  const claudeSonucu = id('guvenlik-claude-sonucu');
  const yanitDurum = id('guvenlik-yanit-durum');
  let kurallar;
  let maskeliIlan;
  let kaynak;

  function liste(maddeler) {
    const ul = oge('ul');
    ul.append(...maddeler.map(madde => oge('li', madde)));
    return ul;
  }

  function goster(alan, sonuc) {
    alan.replaceChildren(riskRozeti(oge, sonuc.genel_duzey));
    for (const isaret of sonuc.isaretler) {
      const kutu = oge('article');
      const seviye = { yuksek: 'Yüksek', orta: 'Orta', bilgi: 'Bilgi' }[isaret.seviye];
      kutu.append(oge('h4', isaret.baslik + ' · ' + seviye));
      if (isaret.alinti) {
        const alinti = oge('blockquote');
        alinti.append(oge('mark', isaret.alinti));
        kutu.append(alinti);
      }
      kutu.append(oge('p', isaret.aciklama), oge('p', 'Doğrulama adımı · ' + isaret.dogrulama_adimi));
      alan.append(kutu);
    }
  }

  function temizle() {
    kaynak = undefined;
    kurallar = undefined;
    maskeliIlan = undefined;
    sonucAlani.hidden = true;
    istemAlani.hidden = true;
    istem.value = '';
    id('guvenlik-yanit').value = '';
    kuralSonucu.replaceChildren();
    claudeSonucu.replaceChildren();
    for (const alan of [durum, yanitDurum, id('guvenlik-istem-durum')]) alan.textContent = '';
  }

  function kontrolEt(ilan) {
    temizle();
    if (!metin.value.trim()) {
      durum.textContent = 'Kontrol etmek için ilan metnini yapıştırın.';
      metin.focus();
      return;
    }
    kaynak = ilan;
    kurallar = guvenlikKontrolu(metin.value);
    goster(kuralSonucu, kurallar);
    sonucAlani.hidden = false;
    durum.textContent = 'Kontrol tamamlandı. ' + kurallar.genel_duzey + '.';
    id('guvenlik-sonuc-baslik').focus();
  }

  metin.addEventListener('input', temizle);
  id('guvenlik-formu').addEventListener('submit', olay => {
    olay.preventDefault();
    kontrolEt();
  });

  id('guvenlik-claude').addEventListener('click', () => {
    if (!kurallar) return;
    const hazir = guvenlikIstemi(metin.value, kurallar);
    maskeliIlan = hazir.maskeliIlan;
    claudeAc(hazir.istem, istem, istemAlani, id('guvenlik-istem-durum'));
  });

  id('guvenlik-yanit-formu').addEventListener('submit', olay => {
    olay.preventDefault();
    claudeSonucu.replaceChildren();
    try {
      const { sonuc, atilan, claudeDuzeyi, kuralKorundu } = guvenlikYaniti(
        id('guvenlik-yanit').value, maskeliIlan, kurallar.genel_duzey,
      );
      goster(claudeSonucu, sonuc);
      for (const [baslik, maddeler] of [
        ['Eksik bilgiler', sonuc.eksik_bilgiler], ['İşverene sorulacak sorular', sonuc.sorulacak_sorular],
      ]) {
        if (maddeler.length) claudeSonucu.append(oge('h4', baslik), liste(maddeler));
      }
      yanitDurum.textContent = `${atilan} geçersiz veya sınırı aşan öğe çıkarıldı.` + (kuralKorundu
        ? ` Claude “${claudeDuzeyi}” dedi. Kural sonucu “${sonuc.genel_duzey}” korundu.` : '');
    } catch (hata) {
      yanitDurum.textContent = hata.message;
    }
  });

  id('guvenlik-liste').append(liste(dogrulamaListesi));
  id('guvenlik-kopyala').addEventListener('click', async () => {
    const markdown = '# Doğrulama kontrol listesi\n\n' + dogrulamaListesi.map(madde => '- [ ] ' + madde).join('\n');
    const alan = id('guvenlik-markdown-alani');
    const bildirim = id('guvenlik-kopyala-durum');
    try {
      await navigator.clipboard.writeText(markdown);
      alan.hidden = true;
      bildirim.textContent = 'Kontrol listesi Markdown olarak kopyalandı.';
    } catch {
      const textarea = id('guvenlik-markdown');
      textarea.value = markdown;
      alan.hidden = false;
      textarea.focus();
      textarea.select();
      bildirim.textContent = 'Seçili kontrol listesini elle kopyalayın.';
    }
  });

  return {
    ac(ilan) {
      metin.value = ilan.metin;
      kontrolEt(ilan.id);
    },
    takipDegisti(kimlik) {
      if (kaynak !== undefined && (kimlik === undefined || kimlik === kaynak)) {
        metin.value = '';
        temizle();
      }
    },
  };
}
