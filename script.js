// === 1. EFEK SCROLL HEADER ===
window.addEventListener('scroll', function() {
    const header = document.getElementById('mainHeader');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// === 2. ANIMASI FADE-IN SAAT DI-SCROLL KE BAWAH ===
const fadeEls = document.querySelectorAll('.fade-in');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    threshold: 0.1, // Muncul saat 10% elemen terlihat
    rootMargin: "0px 0px -50px 0px"
});

fadeEls.forEach(el => {
    observer.observe(el);
});

// === 3. LOGIKA IKLAN 1x CLOSE ===
let sudahClose = false;
let linkTujuanWA = "";

function bukaIklan(linkWA) {
    linkTujuanWA = linkWA;
    document.getElementById('iklanOverlay').classList.add('active');
}

function closeIklan() {
    if (!sudahClose) {
        sudahClose = true;
        document.getElementById('iklanOverlay').classList.remove('active');
        window.location.href = linkTujuanWA;

        const btnClose = document.getElementById('btnCloseIklan');
        btnClose.disabled = true;
        btnClose.innerText = "⛔ 1x pakai";
        btnClose.style.color = "#d1d5db";
    }
}