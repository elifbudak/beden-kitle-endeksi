// ── Element Refs ───────────────────────────────────
const boyInput      = document.getElementById('boy');
const kiloInput     = document.getElementById('kilo');
const hesaplaBtn    = document.getElementById('hesaplaBtn');
const resultCard    = document.getElementById('resultCard');
const bkiValue      = document.getElementById('bkiValue');
const bkiLabel      = document.getElementById('bkiLabel');
const tableRows     = document.querySelectorAll('tbody tr');

// ── Kategoriler ────────────────────────────────────
const kategoriler = [
    { min: 0,    max: 18.5, label: 'Zayıf',        cls: 'color-zayif'  },
    { min: 18.5, max: 25,   label: 'Normal',        cls: 'color-normal' },
    { min: 25,   max: 30,   label: 'Fazla Kilolu',  cls: 'color-fazla'  },
    { min: 30,   max: Infinity, label: 'Obez',      cls: 'color-obez'   },
];

// ── Event ──────────────────────────────────────────
hesaplaBtn.addEventListener('click', hesapla);

[boyInput, kiloInput].forEach(input => {
    input.addEventListener('keydown', e => {
        if (e.key === 'Enter') hesapla();
    });
    input.addEventListener('input', () => input.classList.remove('error'));
});

// ── Hesapla ────────────────────────────────────────
function hesapla() {
    const boy  = parseFloat(boyInput.value);
    const kilo = parseFloat(kiloInput.value);

    // Validasyon
    let hata = false;
    if (!boy  || boy  < 50  || boy  > 250) { boyInput.classList.add('error');  shake(boyInput);  hata = true; }
    if (!kilo || kilo < 10  || kilo > 300) { kiloInput.classList.add('error'); shake(kiloInput); hata = true; }
    if (hata) return;

    const boyMetre = boy / 100;
    const bki = kilo / (boyMetre * boyMetre);
    const bkiRounded = bki.toFixed(1);

    const kategori = kategoriler.find(k => bki >= k.min && bki < k.max);

    // Sonucu göster
    bkiValue.textContent = bkiRounded;
    bkiLabel.textContent = kategori.label;

    // Renk
    bkiValue.className = 'bki-value ' + kategori.cls;
    bkiLabel.className = 'bki-label ' + kategori.cls;

    // Tabloyu vurgula
    tableRows.forEach((row, i) => {
        row.classList.toggle('active-row', i === kategoriler.indexOf(kategori));
    });

    // Kartı göster
    resultCard.classList.add('visible');
}

// ── Shake ──────────────────────────────────────────
function shake(el) {
    el.style.animation = 'none';
    el.offsetHeight;
    el.style.animation = 'shake 0.3s ease';
}