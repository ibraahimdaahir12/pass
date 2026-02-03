const d = document, l = localStorage, k = 'pw_db';
let db = JSON.parse(l.getItem(k) || '[]');
const render = () => d.getElementById('l').innerHTML = db.map((x, i) =>
    `<li class="list-group-item d-flex justify-content-between"><span>${x.p}</span><small class="text-${x.s.c}">${x.s.t}</small><button onclick="rm(${i})" class="btn btn-sm btn-link text-danger text-decoration-none">✕</button></li>`).join('');
const getStr = (v) => {
    let score = 0;
    let suggestions = [];

    if (v.length > 5) score++;
    if (v.length > 7) score++;
    if (/[A-Z]/.test(v)) score++;
    if (/\d/.test(v)) score++;
    if (/[^A-Za-z0-9]/.test(v)) score++;

    if (v.length <= 5) suggestions.push("Add more characters");
    if (!/[A-Z]/.test(v)) suggestions.push("Add uppercase letters");
    if (!/\d/.test(v)) suggestions.push("Add numbers");
    if (!/[^A-Za-z0-9]/.test(v)) suggestions.push("Add symbols");

    if (score >= 5) return { w: 100, c: 'success', t: 'Strong', s: 'Perfect!' };
    if (score >= 3) return { w: 50, c: 'warning', t: 'Medium', s: suggestions[0] || 'Good start' };
    return { w: 25, c: 'danger', t: 'Weak', s: suggestions[0] || 'Too short' };
};

d.getElementById('i').addEventListener('keyup', (e) => {
    let s = getStr(e.target.value);
    d.getElementById('b').style.width = s.w + '%';
    d.getElementById('b').className = `progress-bar bg-${s.c}`;

    // Update Strength Text
    const msgElement = d.getElementById('m');
    msgElement.innerHTML = `Strength: ${s.t} <br><small style="opacity: 0.8; font-size: 0.8em;">${s.s}</small>`;
    msgElement.className = `strength-text text-${s.c}`;
});

d.getElementById('t').addEventListener('click', () => {
    let i = d.getElementById('i'); i.type = i.type === 'password' ? 'text' : 'password';
});

d.getElementById('f').addEventListener('submit', (e) => {
    e.preventDefault();
    let v = d.getElementById('i').value;
    if (v) {
        db.push({ p: v, s: getStr(v) });
        l.setItem(k, JSON.stringify(db));
        render();
        d.getElementById('f').reset();
        // Reset Progress
        d.getElementById('b').style.width = '0%';
        d.getElementById('m').innerHTML = 'Strength: Weak';
    }
});

window.rm = (i) => { db.splice(i, 1); l.setItem(k, JSON.stringify(db)); render(); };
render(); // Init list
// Theme Toggle
const themeBtn = d.getElementById('themeBtn');
const savedTheme = l.getItem('theme');

if (savedTheme === 'light') {
    d.body.classList.add('light-mode');
    themeBtn.textContent = '☀️';
}

themeBtn.addEventListener('click', () => {
    d.body.classList.toggle('light-mode');
    const isLight = d.body.classList.contains('light-mode');
    themeBtn.textContent = isLight ? '☀️' : '🌙';
    l.setItem('theme', isLight ? 'light' : 'dark');
});

// Documentation Toggle
const docBtn = d.getElementById('docToggleBtn');
const docSection = d.getElementById('docSection');

docBtn.addEventListener('click', () => {
    if (docSection.style.display === 'none') {
        docSection.style.display = 'block';
        docBtn.textContent = '📖 Hide Documentation';
        // Smooth scroll to documentation
        docSection.scrollIntoView({ behavior: 'smooth' });
    } else {
        docSection.style.display = 'none';
        docBtn.textContent = '📖 Documentation';
    }
});
