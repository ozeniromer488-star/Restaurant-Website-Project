const form = document.getElementById("rezervasyonFormu");

const bugun = new Date().toLocaleDateString("en-CA");

// Bugüne 3 ay ekleyerek en geç rezervasyon tarihini hesapla
const sinirTarih = new Date();
sinirTarih.setMonth(sinirTarih.getMonth() + 3);
const enGecTarih = sinirTarih.toLocaleDateString("en-CA");

const tarihKutusu = document.getElementById("tarih");
tarihKutusu.min = bugun;
tarihKutusu.max = enGecTarih;

let hataVar = false;

// Kutunun hemen altındaki kırmızı yazı alanına uyarı yazar
function hataYaz(id, mesaj) {
    document.getElementById(id).nextElementSibling.textContent = mesaj;
    hataVar = true;
}

form.addEventListener("submit", function (olay) {
    olay.preventDefault();   // sayfanın yenilenmesini engeller
    hataVar = false;

    // Eski uyarıları temizle
    const hatalar = document.querySelectorAll(".rez-hata");
    for (let i = 0; i < hatalar.length; i++) {
        hatalar[i].textContent = "";
    }

    // Kutulardaki bilgileri al (trim: baştaki ve sondaki boşlukları siler)
    const ad = document.getElementById("adSoyad").value.trim();
    const telefon = document.getElementById("telefon").value.replaceAll(" ", "");
    const eposta = document.getElementById("eposta").value.trim();
    const sube = document.getElementById("sube").value;
    const kisi = document.getElementById("kisi").value;
    const tarih = document.getElementById("tarih").value;
    const saat = document.getElementById("saat").value;
    let ozelIstek = document.getElementById("notlar").value.trim();

    // Kontroller
    if (!ad.includes(" ")) {
        hataYaz("adSoyad", "Lütfen adınızı ve soyadınızı birlikte yazın. (Örn: Aslı Karayiğit)");
    }

    if (isNaN(telefon) || telefon.length < 10 || telefon.length > 11) {
        hataYaz("telefon", "Telefon numarası sadece rakamlardan oluşmalı ve 10 veya 11 haneli olmalı.");
    }

    if (!eposta.includes("@") || !eposta.includes(".") || eposta.startsWith("@") || eposta.endsWith(".")) {
        hataYaz("eposta", "Lütfen geçerli bir e-posta adresi yazın. (Örn: asli@mail.com)");
    }

    if (sube === "") { hataYaz("sube", "Lütfen bir şube seçin."); }
    if (kisi === "") { hataYaz("kisi", "Lütfen kişi sayısını seçin."); }
    if (saat === "") { hataYaz("saat", "Lütfen bir saat seçin."); }

    if (tarih === "") {
    hataYaz("tarih", "Lütfen rezervasyon tarihini seçin.");
} else if (tarih < bugun) {
    hataYaz("tarih", "Geçmiş bir tarih için rezervasyon yapılamaz.");
} else if (tarih > enGecTarih) {
    hataYaz("tarih", "En fazla 3 ay ileriye kadar rezervasyon yapılabilir.");
}

    // Hata varsa burada dur
    if (hataVar) {
        return;
    }

    // Hata yoksa özeti doldur
    const parcalar = tarih.split("-");   // 2026-12-05 -> 05.12.2026
    const tarihYazi = parcalar[2] + "." + parcalar[1] + "." + parcalar[0];

    if (ozelIstek === "") {
        ozelIstek = "Belirtilmedi";
    }

    document.getElementById("ozetAd").textContent = ad;
    document.getElementById("ozetTelefon").textContent = telefon;
    document.getElementById("ozetEposta").textContent = eposta;
    document.getElementById("ozetSube").textContent = sube;
    document.getElementById("ozetTarih").textContent = tarihYazi;
    document.getElementById("ozetSaat").textContent = saat;
    document.getElementById("ozetKisi").textContent = kisi + " kişi";
    document.getElementById("ozetNot").textContent = ozelIstek;

    document.getElementById("onayMesaji").textContent =
        `Sayın ${ad}, ${sube} için ${tarihYazi} saat ${saat} rezervasyonunuz oluşturuldu. Sizi bekliyoruz!`;

    // Formu gizle, onay ekranını göster
    document.getElementById("formAlani").hidden = true;
    document.getElementById("onayAlani").hidden = false;
    document.getElementById("onayAlani").scrollIntoView();
}); 
