// ==========================================================================
// YEMEK DETAY SAYFASI DİNAMİK İÇERİK YÜKLEME VE PORSİYON FİYATI
// ==========================================================================

const porsiyonSelect = document.getElementById('portion');
const fiyatAlani = document.getElementById('detayFiyat');

// Porsiyon değiştiğinde detay sayfasındaki fiyatı da güncelle
function detayFiyatiniGuncelle() {
    if (!porsiyonSelect || !fiyatAlani) return;
    const seciliMetin = porsiyonSelect.options[porsiyonSelect.selectedIndex]?.text || '';
    const fiyatEslesme = seciliMetin.match(/(\d+\s*₺)/);
    if (fiyatEslesme) {
        fiyatAlani.textContent = fiyatEslesme[1];
    }
}

if (porsiyonSelect) {
    porsiyonSelect.addEventListener('change', detayFiyatiniGuncelle);
}

// URL'de ?secili=1 varsa menüden gelen yemeği localStorage'dan okuyup ekrana bas
const urlParametreleri = new URLSearchParams(window.location.search);
const kayitliVeri = localStorage.getItem('secilenYemek');

if (urlParametreleri.get('secili') === '1' && kayitliVeri) {
    const yemek = JSON.parse(kayitliVeri);
    // Menüden gelindiyse navbar'daki link yazısını "Yemek Detay" olarak değiştir
    const detayNavLink = document.getElementById('detayNavLink');
    if (detayNavLink) {
        detayNavLink.textContent = 'Yemek Detay';
    }

    // Sekme başlığı ve temel bilgiler
    document.title = `Lezzet Durağı | ${yemek.ad}`;
    document.getElementById('detayKategori').textContent = yemek.kategori;
    document.getElementById('detayBaslik').textContent = yemek.ad;
    document.getElementById('detayAciklama').textContent = yemek.aciklama;
    fiyatAlani.textContent = yemek.fiyat;

    // Görsel
    const gorselEl = document.getElementById('detayGorsel');
    gorselEl.src = yemek.gorselSrc;
    gorselEl.alt = yemek.gorselAlt || yemek.ad;

    // Porsiyon seçeneklerini doldur
    porsiyonSelect.innerHTML = '';
    yemek.porsiyonlar.forEach((porsiyonMetni, index) => {
        const option = document.createElement('option');
        option.value = index;
        option.textContent = porsiyonMetni;
        porsiyonSelect.appendChild(option);
    });
    porsiyonSelect.selectedIndex = yemek.seciliPorsiyonIndex || 0;
    detayFiyatiniGuncelle();

    // Malzemeler listesini doldur
    const malzemeListesi = document.getElementById('detayMalzemeler');
    malzemeListesi.innerHTML = '';
    yemek.malzemeler.forEach((malzeme) => {
        const li = document.createElement('li');
        li.textContent = malzeme;
        malzemeListesi.appendChild(li);
    });

    // Alerjen rozetlerini doldur
    const alerjenAlani = document.getElementById('detayAlerjenler');
    alerjenAlani.innerHTML = '';
    yemek.alerjenler.forEach((alerjen) => {
        const span = document.createElement('span');
        span.className = alerjen.sinif;
        span.textContent = alerjen.metin;
        alerjenAlani.appendChild(span);
    });

    // Besin değerleri tablosunu doldur
    document.getElementById('detayBesinBaslik').textContent = yemek.besinBaslik;
    const besinGovde = document.getElementById('detayBesinGovde');
    besinGovde.innerHTML = '';
    yemek.besinSatirlari.forEach((satir) => {
        const tr = document.createElement('tr');

        const tdOge = document.createElement('td');
        tdOge.textContent = satir.oge;

        const tdMiktar = document.createElement('td');
        const strong = document.createElement('strong');
        strong.textContent = satir.miktar;
        tdMiktar.appendChild(strong);

        const tdGunluk = document.createElement('td');
        tdGunluk.textContent = satir.gunluk;

        tr.appendChild(tdOge);
        tr.appendChild(tdMiktar);
        tr.appendChild(tdGunluk);
        besinGovde.appendChild(tr);
    });
}
