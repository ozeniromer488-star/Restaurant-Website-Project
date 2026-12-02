const navLinkleri = document.querySelectorAll('.navbar a');
const header = document.querySelector('.main-header');
// 1. Sayfa yüklendiğinde hangi sayfadaysak ona göre header alt rengini ayarla
if (window.location.pathname.includes('tipbox.html')) {
    header.style.setProperty('--header-bottom-color', 'var(--tipbox-color)');
} else {
    header.style.setProperty('--header-bottom-color', 'var(--primary-color)');
}
// 2. Linklere tıklandığı anda geçiş efektini uygula
navLinkleri.forEach(link => {
    link.addEventListener('click', function () {
        const linkAdi = this.textContent.trim();
        if (linkAdi === "TipBox") {
            header.style.setProperty('--header-bottom-color', 'var(--tipbox-color)');
        } else {
            header.style.setProperty('--header-bottom-color', 'var(--primary-color)');
        }
    });
});
