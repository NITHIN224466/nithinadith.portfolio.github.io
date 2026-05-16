/* ═══════════════════════════════════════════════════════
   script.js — Nithin Adith Portfolio
   All interactive functionality for the portfolio
═══════════════════════════════════════════════════════ */

/* ── 1. LOADER ─────────────────────────────────────── */
(function loader(){
    const fill   = document.getElementById('ldFill');
    const count  = document.getElementById('ldCount');
    const loader = document.getElementById('loader');
    document.body.style.overflow = 'hidden';

    let p = 0;
    const iv = setInterval(() => {
        p += Math.random() * 9 + 2;
        if(p >= 100){
            p = 100;
            clearInterval(iv);
            fill.style.width = '100%';
            count.textContent = '100';
            setTimeout(() => {
                loader.classList.add('gone');
                document.body.style.overflow = 'auto';
                spawnHeroName(); // Animate name after load
            }, 420);
        }
        fill.style.width = p + '%';
        count.textContent = String(Math.floor(p)).padStart(3,'0');
    }, 55);
})();


/* ── 2. HERO NAME — Character drop animation ───────── */
function spawnHeroName(){
    const el   = document.getElementById('heroName');
    const name = 'Nithin Adith';
    el.innerHTML = '';
    [...name].forEach((ch, i) => {
        const s = document.createElement('span');
        s.className = 'hero-name-ch';
        s.textContent = ch === ' ' ? '\u00A0' : ch;
        s.style.animationDelay = (i * 0.065) + 's';
        el.appendChild(s);
    });
}


/* ── 3. CUSTOM CURSOR ──────────────────────────────── */
const dot  = document.getElementById('cur-dot');
const ring = document.getElementById('cur-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
});

// Smooth follower loop
(function trackRing(){
    rx += (mx - rx) * 0.11;
    ry += (my - ry) * 0.11;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(trackRing);
})();

// Hover effect: expand cursor ring on interactive elements
const hovEls = 'a,button,.sk-card,.proj-card,.svc-card,.cert-card,.cert-featured,.c-card,.hamburger,.soc-lnk';
document.querySelectorAll(hovEls).forEach(el => {
    el.addEventListener('mouseenter', () => { dot.classList.add('hov'); ring.classList.add('hov'); });
    el.addEventListener('mouseleave', () => { dot.classList.remove('hov'); ring.classList.remove('hov'); });
});


/* ── 4. NAVBAR — Scroll effects + Active link ──────── */
const nav  = document.getElementById('nav');
const pbar = document.getElementById('prog-bar');

window.addEventListener('scroll', () => {
    // Glassmorphism navbar on scroll
    nav.classList.toggle('stuck', window.scrollY > 60);

    // Scroll progress bar
    const max = document.documentElement.scrollHeight - window.innerHeight;
    pbar.style.width = ((window.scrollY / max) * 100) + '%';

    // Active nav link highlight
    document.querySelectorAll('section[id]').forEach(sec => {
        const top = sec.offsetTop - 110;
        const bot = top + sec.offsetHeight;
        document.querySelectorAll('.nav-links a').forEach(a => {
            if(a.getAttribute('href') === '#' + sec.id){
                a.classList.toggle('act', window.scrollY >= top && window.scrollY < bot);
            }
        });
    });
}, { passive: true });


/* ── 5. MOBILE MENU ────────────────────────────────── */
const hbg      = document.getElementById('hbg');
const mob      = document.getElementById('mobMenu');
const mobClose = document.getElementById('mobClose');

hbg.addEventListener('click', () => mob.classList.add('open'));
mobClose.addEventListener('click', () => mob.classList.remove('open'));
document.querySelectorAll('.mob-link').forEach(a =>
    a.addEventListener('click', () => mob.classList.remove('open'))
);


/* ── 6. SCROLL REVEAL (Intersection Observer) ──────── */
const revealObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if(!e.isIntersecting) return;
        e.target.classList.add('on');

        // Animate skill bar widths when card enters viewport
        if(e.target.classList.contains('sk-card')){
            const bar = e.target.querySelector('.sk-bar');
            if(bar) setTimeout(() => bar.style.width = bar.dataset.w + '%', 280);
        }
    });
}, { threshold: 0.12, rootMargin: '0px 0px -55px 0px' });

document.querySelectorAll('.rv, .rv-l, .rv-r').forEach(el => revealObs.observe(el));


/* ── 7. CANVAS PARTICLE NETWORK (Hero Background) ──── */
(function particles(){
    const cvs = document.getElementById('hero-canvas');
    const ctx = cvs.getContext('2d');

    function resize(){
        cvs.width  = cvs.parentElement.offsetWidth;
        cvs.height = cvs.parentElement.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    // Create 70 particles with random positions and velocities
    const N = 70;
    const pts = Array.from({ length: N }, () => ({
        x:   Math.random() * cvs.width,
        y:   Math.random() * cvs.height,
        vx:  (Math.random() - .5) * .45,
        vy:  (Math.random() - .5) * .45,
        r:   Math.random() * 1.4 + .4,
        a:   Math.random() * .35 + .08,
        col: Math.random() > .5 ? '139,92,246' : '0,207,255'
    }));

    function frame(){
        ctx.clearRect(0, 0, cvs.width, cvs.height);

        // Draw connecting lines between nearby particles
        for(let i = 0; i < N; i++){
            for(let j = i + 1; j < N; j++){
                const dx = pts[i].x - pts[j].x;
                const dy = pts[i].y - pts[j].y;
                const d  = Math.sqrt(dx*dx + dy*dy);
                if(d < 140){
                    ctx.strokeStyle = `rgba(139,92,246,${(1 - d/140) * .12})`;
                    ctx.lineWidth = .6;
                    ctx.beginPath();
                    ctx.moveTo(pts[i].x, pts[i].y);
                    ctx.lineTo(pts[j].x, pts[j].y);
                    ctx.stroke();
                }
            }
        }

        // Draw and move particles
        pts.forEach(p => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${p.col},${p.a})`;
            ctx.fill();

            p.x += p.vx;
            p.y += p.vy;

            // Wrap around canvas edges
            if(p.x < 0)          p.x = cvs.width;
            if(p.x > cvs.width)  p.x = 0;
            if(p.y < 0)          p.y = cvs.height;
            if(p.y > cvs.height) p.y = 0;
        });

        requestAnimationFrame(frame);
    }
    frame();
})();


/* ── 8. 3-D TILT EFFECT on Project Cards ───────────── */
document.querySelectorAll('.proj-card').forEach(card => {
    card.addEventListener('mousemove', e => {
        const r  = card.getBoundingClientRect();
        const rx = ((e.clientY - r.top  - r.height / 2) / (r.height / 2)) * -7;
        const ry = ((e.clientX - r.left - r.width  / 2) / (r.width  / 2)) *  7;
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-8px)`;
    });
    card.addEventListener('mouseleave', () => card.style.transform = '');
});


/* ── 9. MAGNETIC BUTTONS ───────────────────────────── */
document.querySelectorAll('.btn-p, .btn-s').forEach(btn => {
    btn.addEventListener('mousemove', e => {
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width  / 2) * .22;
        const y = (e.clientY - r.top  - r.height / 2) * .3;
        btn.style.transform = `translate(${x}px, ${y - 3}px)`;
    });
    btn.addEventListener('mouseleave', () => btn.style.transform = '');
});


/* ── 10. SMOOTH SCROLL for anchor links ─────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        const target = document.querySelector(a.getAttribute('href'));
        if(target){
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});