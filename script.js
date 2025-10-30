const particles = document.getElementById('particles');
for (let i = 0; i < 60; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + 'vw';
    p.style.animationDelay = Math.random() * 6 + 's';
    p.style.animationDuration = (Math.random() * 5 + 5) + 's';
    particles.appendChild(p);
}

const themes = {
    morning: { 
        primary: '#ffd700', 
        accent: '#ff8c00', 
        desc: 'Утро — время новых идей', 
        bg: 'linear-gradient(135deg, #ffeaa7, #fab1a0)',
        photo: './assets/morning.jpg'  
    },
    day: { 
        primary: '#00d9ff', 
        accent: '#ff00aa', 
        desc: 'День — пик энергии', 
        bg: 'linear-gradient(135deg, #00cec9, #6c5ce7)',
        photo: './assets/day.jpg'  
    },
    evening: { 
        primary: '#ff6b6b', 
        accent: '#feca57', 
        desc: 'Вечер — тепло и уют', 
        bg: 'linear-gradient(135deg, #ff9ff3, #feca57)',
        photo: './assets/evening.jpg'
    },
    night: { 
        primary: '#a29bfe', 
        accent: '#fd79a8', 
        desc: 'Ночь — магия и тайна', 
        bg: 'linear-gradient(135deg, #6c5ce7, #fd79a8)',
        photo: './assets/hight.jpg' 
    }
};

let current = 'day', isAuto = true;


function apply() {
    const t = themes[current];
    
    document.body.style.setProperty('--primary', t.primary);
    document.body.style.setProperty('--accent', t.accent);
    document.getElementById('time-desc').textContent = t.desc;
    document.querySelector('.bg-animation').style.background = t.bg;
    document.querySelector('.bg-animation').style.backgroundSize = '400%';


    const photo = document.getElementById('theme-photo');
    if (photo) {
        photo.style.transition = 'opacity 0.5s ease';
        photo.style.opacity = '0';
        setTimeout(() => {
            photo.src = t.photo;
            photo.style.opacity = '1';
        }, 300);
    }
}

function updateTime() {
    if (!isAuto) return;
    const h = new Date().getHours();
    let newTime = 'night';
    if (h >= 5 && h < 9) newTime = 'morning';
    else if (h < 17) newTime = 'day';
    else if (h < 21) newTime = 'evening';
    if (newTime !== current) {
        current = newTime;
        document.querySelectorAll('.time-btn').forEach(b => b.classList.toggle('active', b.dataset.time === newTime));
        apply();
    }
}


document.querySelectorAll('.time-btn').forEach(b => {
    b.addEventListener('click', () => {
        current = b.dataset.time;
        isAuto = false;
        document.getElementById('auto-time').checked = false;
        document.querySelectorAll('.time-btn').forEach(x => x.classList.remove('active'));
        b.classList.add('active');
        apply(); 
    });
});

document.getElementById('auto-time').addEventListener('change', e => {
    isAuto = e.target.checked;
    if (isAuto) updateTime();
});

document.querySelectorAll('.nav-btn').forEach(b => {
    b.addEventListener('click', () => {
        if (b.classList.contains('open-modal')) {
            document.getElementById('modal').classList.add('active');
            return;
        }
        document.querySelectorAll('.nav-btn').forEach(x => x.classList.remove('active'));
        b.classList.add('active');
        document.getElementById(b.dataset.section).scrollIntoView({ behavior: 'smooth' });
    });
});


document.querySelectorAll('.open-modal').forEach(b => b.addEventListener('click', () => {
    document.getElementById('modal').classList.add('active');
}));
document.querySelector('.close-modal').addEventListener('click', () => {
    document.getElementById('modal').classList.remove('active');
});


const observer = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
}), { threshold: 0.1 });
document.querySelectorAll('#features, #about').forEach(s => observer.observe(s));


let ctx;
function beep() {
    if (!ctx) ctx = new AudioContext();
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.value = 800; g.gain.setValueAtTime(0.1, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
    o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + 0.1);
}
document.querySelectorAll('button, .card').forEach(el => el.addEventListener('mouseenter', beep));


window.addEventListener('load', () => {
    apply();
    updateTime(); 
    setInterval(updateTime, 60000);
});