const header = document.querySelector('.main-header');
// 1. Sayfa yüklendiğinde hangi sayfadaysak ona göre header alt rengini ayarla
if (window.location.pathname.includes('tipbox.html')) {
    header.style.setProperty('--header-bottom-color', 'var(--tipbox-color)');
} else {
    header.style.setProperty('--header-bottom-color', 'var(--primary-color)');
} 
