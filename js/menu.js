// ==========================================================================
// MENÜ SAYFASI CANLI ARAMA VE KATEGORİ FİLTRELEME (ÖMER ÖZENİR)
// ==========================================================================

const aramaKutusu = document.getElementById('menuSearchInput');
const aramaButonu = document.getElementById('menuSearchBtn');
const temizleButonu = document.getElementById('clearSearchBtn');
const sifirlaButonu = document.getElementById('resetSearchBtn');
const sonucBilgisi = document.getElementById('searchResultInfo');
const sonucYokKutusu = document.getElementById('noResultsBox');

const kategoriButonlari = document.querySelectorAll('.filter-btn[data-category]');
const kategoriBolumleri = document.querySelectorAll('.category-section');

let seciliKategori = 'tumu';

// Türkçe harfleri ve büyük/küçük harf farkını normalize eder
function metniNormalizeEt(metin) {
    return metin
        .toLocaleLowerCase('tr-TR')
        .replace(/ğ/g, 'g')
        .replace(/ü/g, 'u')
        .replace(/ş/g, 's')
        .replace(/ı/g, 'i')
        .replace(/ö/g, 'o')
        .replace(/ç/g, 'c')
        .trim();
}

// Aktif kategori butonunun görünümünü günceller
function aktifButonuGuncelle(kategori) {
    seciliKategori = kategori;
    kategoriButonlari.forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.category === kategori);
    });
}

// Ana filtreleme fonksiyonu
function menuyuFiltrele() {
    const hamArama = aramaKutusu.value.trim();
    const arananKelime = metniNormalizeEt(hamArama);

    temizleButonu.hidden = hamArama.length === 0;

    let toplamBulunanYemek = 0;

    kategoriBolumleri.forEach((bolum) => {
        const bolumId = bolum.id;
        const kategoriBasligi = bolum.querySelector('.category-title')?.textContent || '';
        const kategoriUyuyorMu = (seciliKategori === 'tumu' || seciliKategori === bolumId);

        const yemekKartlari = bolum.querySelectorAll('.food-list-item');
        let buBolumdeGorunen = 0;

        yemekKartlari.forEach((kart) => {
            const yemekAdi = kart.querySelector('.title-price-row h2')?.textContent || '';
            const aciklama = kart.querySelector('.description')?.textContent || '';
            const kategoriEtiketi = kart.querySelector('.card-badge')?.textContent || '';
            const malzemeler = kart.querySelector('.ingredients-list')?.textContent || '';

            const tumMetin = metniNormalizeEt(`${yemekAdi} ${aciklama} ${kategoriEtiketi} ${kategoriBasligi} ${malzemeler}`);
            const metinKelimeleri = tumMetin.split(/[^a-z0-9]+/);
            const arananKelimeler = arananKelime.split(/\s+/).filter(Boolean);
            const aramaUyuyorMu = arananKelimeler.every((kelime) =>
                metinKelimeleri.some((m) => m.startsWith(kelime))
            );

            if (kategoriUyuyorMu && aramaUyuyorMu) {
                kart.style.display = '';
                buBolumdeGorunen++;
                toplamBulunanYemek++;
            } else {
                kart.style.display = 'none';
            }
        });

        bolum.style.display = buBolumdeGorunen > 0 ? '' : 'none';
    });

    if (hamArama !== '' || seciliKategori !== 'tumu') {
        sonucBilgisi.hidden = false;
        sonucBilgisi.textContent = hamArama !== ''
            ? `"${hamArama}" için ${toplamBulunanYemek} lezzet bulundu.`
            : `Seçili kategoride ${toplamBulunanYemek} lezzet listeleniyor.`;
    } else {
        sonucBilgisi.hidden = true;
    }

    sonucYokKutusu.hidden = toplamBulunanYemek > 0;
}

function filtreleriSifirla() {
    aramaKutusu.value = '';
    aktifButonuGuncelle('tumu');
    menuyuFiltrele();
    aramaKutusu.focus();
}

// Arama kutusuna yazı yazıldığında tüm kategorilerde ara
aramaKutusu.addEventListener('input', () => {
    if (seciliKategori !== 'tumu') {
        aktifButonuGuncelle('tumu');
    }
    menuyuFiltrele();
});

// Ara butonuna tıklanınca filtrele ve sonuçlara kaydır
aramaButonu.addEventListener('click', () => {
    menuyuFiltrele();
    document.querySelector('.menu-list-container').scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// ESC tuşu ile aramayı temizle
aramaKutusu.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        aramaKutusu.value = '';
        menuyuFiltrele();
    }
});

// Sağdaki X butonu ile aramayı temizle
temizleButonu.addEventListener('click', () => {
    aramaKutusu.value = '';
    menuyuFiltrele();
    aramaKutusu.focus();
});

// "Tüm Menüyü Göster" butonu
sifirlaButonu.addEventListener('click', filtreleriSifirla);

// Kategori butonlarına tıklandığında ilgili kategoriyi filtrele
kategoriButonlari.forEach((buton) => {
    buton.addEventListener('click', () => {
        aktifButonuGuncelle(buton.dataset.category);
        menuyuFiltrele();
    });
});





// ==========================================================================
// PORSİYON FİYAT GÜNCELLEME VE YEMEK DETAY SAYFASINA VERİ TAŞIMA
// ==========================================================================

const tumYemekKartlari = document.querySelectorAll('.food-list-item');

tumYemekKartlari.forEach((kart) => {
    const porsiyonKutusu = kart.querySelector('.portion-box');
    const porsiyonSecici = kart.querySelector('.portion-box select');
    const fiyatEtiketi = kart.querySelector('.title-price-row .price');

    // 1) Porsiyon değiştiğinde karttaki fiyatı anlık güncelle
    if (porsiyonSecici && fiyatEtiketi) {
        porsiyonSecici.addEventListener('change', () => {
            const seciliMetin = porsiyonSecici.options[porsiyonSecici.selectedIndex].text;
            const fiyatEslesme = seciliMetin.match(/(\d+\s*₺)/);
            if (fiyatEslesme) {
                fiyatEtiketi.textContent = fiyatEslesme[1];
            }
        });
    }

    // 2) Her karta "Detay Sayfasında İncele" butonu ekle
    if (porsiyonKutusu) {
        const aksiyonSatiri = document.createElement('div');
        aksiyonSatiri.className = 'food-card-actions';

        const detayButonu = document.createElement('button');
        detayButonu.type = 'button';
        detayButonu.className = 'btn-detail-link';
        detayButonu.textContent = 'Detay Sayfasında İncele →';

        // Porsiyon kutusu ile butonu aynı satırda yan yana yerleştir
        porsiyonKutusu.parentNode.insertBefore(aksiyonSatiri, porsiyonKutusu);
        aksiyonSatiri.appendChild(porsiyonKutusu);
        aksiyonSatiri.appendChild(detayButonu);

        // 3) Butona tıklanınca bu yemeğin tüm verilerini oku, kaydet ve detay sayfasına git
        detayButonu.addEventListener('click', () => {
            const gorsel = kart.querySelector('.food-img-wrapper img');
            const porsiyonlar = Array.from(porsiyonSecici.options).map((opt) => opt.text);
            const malzemeler = Array.from(kart.querySelectorAll('.ingredients-list li')).map((li) => li.textContent.trim());
            const alerjenler = Array.from(kart.querySelectorAll('.allergen-box-sm .badge')).map((badge) => ({
                metin: badge.textContent.trim(),
                sinif: badge.className
            }));
            const besinSatirlari = Array.from(kart.querySelectorAll('.nutrition-table tbody tr')).map((tr) => {
                const hucreler = tr.querySelectorAll('td');
                return {
                    oge: hucreler[0]?.textContent.trim() || '',
                    miktar: hucreler[1]?.textContent.trim() || '',
                    gunluk: hucreler[2]?.textContent.trim() || ''
                };
            });

            const secilenYemek = {
                ad: kart.querySelector('.title-price-row h2')?.textContent.trim() || '',
                kategori: kart.querySelector('.card-badge')?.textContent.trim() || '',
                fiyat: fiyatEtiketi?.textContent.trim() || '',
                aciklama: kart.querySelector('.description')?.textContent.trim() || '',
                gorselSrc: gorsel?.getAttribute('src') || '',
                gorselAlt: gorsel?.getAttribute('alt') || '',
                porsiyonlar: porsiyonlar,
                seciliPorsiyonIndex: porsiyonSecici ? porsiyonSecici.selectedIndex : 0,
                malzemeler: malzemeler,
                alerjenler: alerjenler,
                besinBaslik: kart.querySelector('.nutrition-col h4')?.textContent.trim() || '📊 Besin Değerleri',
                besinSatirlari: besinSatirlari
            };

            // Veriyi tarayıcı hafızasına (localStorage) kaydet ve detay sayfasına geç
            localStorage.setItem('secilenYemek', JSON.stringify(secilenYemek));
            window.location.href = 'yemek-detay.html?secili=1';
        });
    }
}); 
