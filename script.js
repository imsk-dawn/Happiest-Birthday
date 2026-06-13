// --- Navigation Logic ---
function transitionTo(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const target = document.getElementById(pageId);
    target.classList.add('active');

    if (pageId === 'curtain-page') {
        setTimeout(() => {
            document.getElementById('stage').classList.add('open');
            startSparkles('message-card');
        }, 1000);
    }
    if (pageId === 'gallery-page') {
        startGalleryEffects();
    }
}

// --- Heart Particles ---
function createHeart(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const heart = document.createElement('div');
    heart.style.position = 'absolute';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.bottom = '-10vh';
    heart.style.color = 'var(--accent)';
    heart.innerHTML = '❤️';
    heart.style.fontSize = (Math.random() * 20 + 10) + 'px';
    heart.style.animation = `floatHeart ${Math.random() * 3 + 3}s linear forwards`;
    container.appendChild(heart);
    setTimeout(() => heart.remove(), 6000);
}

setInterval(() => createHeart('particle-container'), 300);
setInterval(() => createHeart('slider-particles'), 400);

// --- Slider Logic ---
function nextStep(step) {
    document.querySelectorAll('.step-content').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.dot').forEach(d => d.classList.remove('active'));
    document.getElementById(`step-${step}`).classList.add('active');
    document.getElementById(`dot-${step}`).classList.add('active');
}

function finishSlider() {
    transitionTo('celebration-page');
}



// --- Balloon Spawner ---
function spawnBalloons(targetContainer) {
    const colorGradients = [
        ['#ff2d55', '#800020'],
        ['#74b9ff', '#0984e3'],
        ['#55efc4', '#00b894'],
        ['#ffeaa7', '#fdcb6e'],
        ['#a29bfe', '#6c5ce7'],
        ['#ff9ff3', '#f368e0']
    ];

    const interval = setInterval(() => {
        const b = document.createElement('div');
        const shine = document.createElement('div');
        b.classList.add('balloon');
        shine.classList.add('balloon-shine');
        const gradient = colorGradients[Math.floor(Math.random() * colorGradients.length)];
        b.style.left = Math.random() * 95 + 'vw';
        b.style.background = `radial-gradient(circle at 70% 30%, ${gradient[0]}, ${gradient[1]})`;
        b.style.boxShadow = `inset -10px -10px 20px rgba(0,0,0,0.3), 0 10px 30px rgba(0,0,0,0.2)`;
        b.appendChild(shine);
        targetContainer.appendChild(b);
        setTimeout(() => b.remove(), 8000);
    }, 120);

    setTimeout(() => clearInterval(interval), 30000);
}

// --- Gallery Effects ---
function startGalleryEffects() {
    const container = document.getElementById('gallery-bg-elements');

    setInterval(() => {
        if (document.getElementById('gallery-page').classList.contains('active')) {
            spawnBalloons(container);
        }
    }, 8000);

    setInterval(() => {
        if (document.getElementById('gallery-page').classList.contains('active')) {
            const s = document.createElement('div');
            s.classList.add('gallery-sparkle');
            s.style.width = s.style.height = (Math.random() * 6 + 2) + 'px';
            s.style.top = Math.random() * 100 + '%';
            s.style.left = Math.random() * 100 + '%';
            container.appendChild(s);
            setTimeout(() => s.remove(), 2000);
        }
    }, 200);
}

// --- Sparkles on Message Card ---
function startSparkles(targetId) {
    const card = document.getElementById(targetId);
    setInterval(() => {
        const s = document.createElement('div');
        s.classList.add('sparkle-particle');
        s.style.width = s.style.height = (Math.random() * 4 + 2) + 'px';
        s.style.top = Math.random() * 100 + '%';
        s.style.left = Math.random() * 100 + '%';
        card.appendChild(s);
        setTimeout(() => s.remove(), 1000);
    }, 50);
}

// --- Fireworks Engine ---
let fireworksAnimFrame = null;
let fireworksActive = false;
const particles = [];
const rockets = [];

function randomColor() {
    const colors = [
        '#ff2d55', '#ff9500', '#ffcc00',
        '#4cd964', '#5ac8fa', '#007aff',
        '#a29bfe', '#fd79a8', '#ffffff'
    ];
    return colors[Math.floor(Math.random() * colors.length)];
}

function launchRocket(canvas) {
    rockets.push({
        x: Math.random() * canvas.width,
        y: canvas.height,

        // explode higher in sky
        targetY: canvas.height * (0.08 + Math.random() * 0.25),

        // slower rocket rise
        speed: 2 + Math.random() * 1.5,

        color: randomColor(),

        // longer trail
        trail: []
    });
}

function explode(x, y, color) {

    // HUGE amount of particles
    const count = 400 + Math.floor(Math.random() * 250);

    for (let i = 0; i < count; i++) {

        const angle = (Math.PI * 2 / count) * i;

        // MUCH wider explosion radius
        const speed = 4 + Math.random() * 10;

        particles.push({
            x,
            y,

            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,

            alpha: 1,
            color: color,

            // bigger sparks
            size: 3 + Math.random() * 5,

            // slower fade
            decay: 0.015 + Math.random() * 0.010,

            // softer gravity
            gravity: 0.01
        });
    }
}

function drawFireworks() {
    const canvas = document.getElementById('fireworks-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    ctx.fillStyle = 'rgba(0,0,0,0.08)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Rockets
    for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 35) r.trail.shift();

        for (let t = 0; t < r.trail.length; t++) {
            ctx.beginPath();
            ctx.arc(r.trail[t].x, r.trail[t].y, 1.5, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255,220,100,${t / r.trail.length * 0.6})`;
            ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(r.x, r.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = '#fff';
        ctx.fill();

        r.y -= r.speed;

        if (r.y <= r.targetY) {
            explode(r.x, r.y, r.color);
            rockets.splice(i, 1);
        }
    }

    // Particles
    for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.98;
        p.vy *= 0.98;
        p.alpha -= p.decay;

        if (p.alpha <= 0) { particles.splice(i, 1); continue; }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 35;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.restore();
    }

    fireworksAnimFrame = requestAnimationFrame(drawFireworks);
}

function startFireworks() {
    fireworksActive = true;
    const canvas = document.getElementById('fireworks-canvas');

    const launchInterval = setInterval(() => {
        if (!fireworksActive) { clearInterval(launchInterval); return; }
        const count = 4 + Math.floor(Math.random() * 4);
        for (let i = 0; i < count; i++) {
            setTimeout(() => launchRocket(canvas), i * 800);
        }
    }, 1800);

    setTimeout(() => {
        fireworksActive = false;
        clearInterval(launchInterval);
        setTimeout(() => {
            cancelAnimationFrame(fireworksAnimFrame);
            const ctx = canvas.getContext('2d');
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }, 3000);
    }, 20000);

    drawFireworks();
}

// --- Celebration Flow (New) ---
let celebStep = 1;

function celebFlow() {
    const btn = document.getElementById('celeb-master-btn');
    const hint = document.getElementById('celeb-hint');

    if (celebStep === 1) {
        startFireworks();
        hint.innerText = "Woah! 🎆 Let the music play!";
        btn.innerText = "🎵 Play Music";
        celebStep = 2;
    } else if (celebStep === 2) {
        const audio = document.getElementById('birthday-audio');
        audio.play().catch(() => {});
        hint.innerText = "Let the balloons fly!\nwait after that...";
        btn.innerText = "🎈 Fly Balloons";
        celebStep = 3;
    } else if (celebStep === 3) {
        spawnBalloons(document.body);
        hint.innerText = "Almost there...";
        btn.innerText = "✨ Show The Message";
        celebStep = 4;
    } else {
        transitionTo('curtain-page');
    }
}

