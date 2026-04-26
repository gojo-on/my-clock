// === SOAT MANTIQI (Oldingi kodlar) ===
function updateClock() {
    const now = new Date();

    let h = now.getHours().toString().padStart(2, '0');
    let m = now.getMinutes().toString().padStart(2, '0');
    let s = now.getSeconds().toString().padStart(2, '0');

    document.getElementById('hours').innerText = h;
    document.getElementById('minutes').innerText = m;
    document.getElementById('seconds').innerText = s;

    const days = ['Yakshanba', 'Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba'];
    let dayName = days[now.getDay()];
    let dateStr = `${now.getDate().toString().padStart(2, '0')}/${(now.getMonth() + 1).toString().padStart(2, '0')}/${now.getFullYear().toString().slice(-2)}`;

    document.getElementById('day-label').innerText = dayName.toLowerCase();
    document.getElementById('date-label').innerText = dateStr;
}

setInterval(updateClock, 1000);
updateClock();

// === MENYU (HAMBURGER) MUAMMOSINI ECHIMI MANTIQI ===
const hamburger = document.getElementById('hamburger');
const cornerTrigger = document.getElementById('corner-trigger'); // Yangi konteyner
const sidebar = document.getElementById('sidebar');
const closeBtn = document.getElementById('close-btn');

hamburger.addEventListener('click', () => {
    sidebar.classList.add('active');
    cornerTrigger.classList.add('hidden-by-sidebar'); // Muammoni echimi: Hamburger konteynerini yashirish
});

closeBtn.addEventListener('click', () => {
    sidebar.classList.remove('active');
    cornerTrigger.classList.remove('hidden-by-sidebar'); // Hamburger'ni qaytarish
});

// === DONAT BO'LIMI MANTIQI (Yangi) ===
const donateToggle = document.getElementById('donate-toggle');
const donateDetails = document.getElementById('donate-details');

donateToggle.addEventListener('click', () => {
    donateDetails.classList.toggle('hidden'); // Donat tafsilotlarini ochish/yopish
    donateToggle.classList.toggle('active'); // O'qchani aylantirish
});

// Menyu tashqarisiga bossa ham yopilishi uchun (Yangilandi)
document.addEventListener('click', (e) => {
    if (!sidebar.contains(e.target) && !hamburger.contains(e.target)) {
        sidebar.classList.remove('active');
        cornerTrigger.classList.remove('hidden-by-sidebar'); // Hamburger'ni qaytarish
    }
});

// === OFFLINE REDIRECT MANTIQI ===
function checkStatus() {
    if (!navigator.onLine) {
        window.location.href = 'offlinehtml.html';
    }
}

// Internet uzilsa tekshirish
window.addEventListener('offline', checkStatus);

// Sahifa yuklanganda ham tekshirib olish
checkStatus();

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js')
    .then(() => console.log('Service Worker ishga tushdi!'))
    .catch(err => console.log('Xato:', err));
}
