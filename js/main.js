/* =========================================================
   Abdelfattah Mohammed — Portfolio
   Vanilla JS: nav, scroll reveal, active section, terminal typer
   No external dependencies.
   ========================================================= */

(() => {
    'use strict';

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- Current year ---------- */
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* ---------- Sticky header state ---------- */
    const header = document.getElementById('siteHeader');
    const onScroll = () => header && header.classList.toggle('scrolled', window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    /* ---------- Mobile nav ---------- */
    const hamburger = document.getElementById('hamburger');
    const nav = document.querySelector('.nav');
    const navLinks = document.getElementById('navLinks');

    const setMenu = (open) => {
        if (!hamburger || !nav) return;
        hamburger.classList.toggle('open', open);
        nav.classList.toggle('open', open);
        hamburger.setAttribute('aria-expanded', String(open));
        document.body.style.overflow = open ? 'hidden' : '';
    };

    if (hamburger) {
        hamburger.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
    }
    if (navLinks) {
        navLinks.addEventListener('click', (e) => {
            if (e.target.closest('a')) setMenu(false);
        });
    }
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') setMenu(false);
    });

    /* ---------- Scroll reveal ---------- */
    const revealEls = document.querySelectorAll('[data-reveal]');
    if (prefersReduced || !('IntersectionObserver' in window)) {
        revealEls.forEach((el) => el.classList.add('in'));
    } else {
        const io = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in');
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
        revealEls.forEach((el) => io.observe(el));
    }

    /* ---------- Active section in nav ---------- */
    const sections = document.querySelectorAll('main section[id]');
    const linkMap = new Map();
    document.querySelectorAll('.nav-link').forEach((link) => {
        const id = link.getAttribute('href').slice(1);
        linkMap.set(id, link);
    });

    if ('IntersectionObserver' in window && sections.length) {
        const spy = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    linkMap.forEach((l) => l.classList.remove('active'));
                    const active = linkMap.get(entry.target.id);
                    if (active) active.classList.add('active');
                }
            });
        }, { rootMargin: '-45% 0px -50% 0px' });
        sections.forEach((s) => spy.observe(s));
    }

    /* ---------- Terminal typing effect ---------- */
    const term = document.getElementById('terminal');
    if (term) {
        const script = [
            { type: 'cmd', prompt: '$ ', text: 'whoami' },
            { type: 'out', html: 'Abdelfattah Mohammed' },
            { type: 'cmd', prompt: '$ ', text: 'cat role.txt' },
            { type: 'out', html: 'AI &amp; Automation Engineer <span class="y">@ Intercom Enterprises</span>' },
            { type: 'cmd', prompt: '$ ', text: 'ls ~/focus' },
            { type: 'out', html: 'full-stack/   ai-agents/   automation/   ml/' },
            { type: 'cmd', prompt: '$ ', text: 'status --availability' },
            { type: 'out', html: '<span class="y">● open</span> to roles &amp; freelance · Cairo, EG' },
        ];

        const renderStatic = () => {
            term.innerHTML = script.map((s) => {
                if (s.type === 'cmd') return `<div class="line"><span class="prompt">${s.prompt}</span><span class="arg">${s.text}</span></div>`;
                return `<div class="line out">${s.html}</div>`;
            }).join('') + '<span class="term-cursor"></span>';
        };

        if (prefersReduced) {
            renderStatic();
        } else {
            let idx = 0;
            const cursor = '<span class="term-cursor"></span>';

            const typeCmd = (entry, done) => {
                const lineEl = document.createElement('div');
                lineEl.className = 'line';
                lineEl.innerHTML = `<span class="prompt">${entry.prompt}</span><span class="arg"></span>`;
                term.appendChild(lineEl);
                const argEl = lineEl.querySelector('.arg');
                let i = 0;
                const tick = () => {
                    argEl.textContent = entry.text.slice(0, i);
                    argEl.insertAdjacentHTML('beforeend', cursor);
                    if (i++ < entry.text.length) {
                        setTimeout(tick, 42 + Math.random() * 50);
                    } else {
                        argEl.textContent = entry.text;
                        done();
                    }
                };
                tick();
            };

            const printOut = (entry, done) => {
                const lineEl = document.createElement('div');
                lineEl.className = 'line out';
                lineEl.innerHTML = entry.html;
                term.appendChild(lineEl);
                setTimeout(done, 360);
            };

            const next = () => {
                if (idx >= script.length) {
                    term.insertAdjacentHTML('beforeend', cursor);
                    return;
                }
                const entry = script[idx++];
                if (entry.type === 'cmd') typeCmd(entry, () => setTimeout(next, 260));
                else printOut(entry, next);
            };

            // Kick off when terminal scrolls into view (or immediately if already visible)
            const start = () => setTimeout(next, 500);
            if ('IntersectionObserver' in window) {
                const tio = new IntersectionObserver((entries, obs) => {
                    if (entries[0].isIntersecting) { start(); obs.disconnect(); }
                }, { threshold: 0.3 });
                tio.observe(term);
            } else {
                start();
            }
        }
    }
})();
