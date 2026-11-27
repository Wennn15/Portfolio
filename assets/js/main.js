// ==============================================================
// Portfolio interactions: mobile menu, header shadow, active nav
// link, scroll reveal, and AJAX contact form with validation.
// ==============================================================
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {
    initMobileNav();
    initHeaderScroll();
    initActiveNav();
    initReveal();
    initContactForm();
    initDocumentViewer();
});

function initMobileNav() {
    const toggle = document.querySelector('.nav-toggle');
    const nav = document.getElementById('site-nav');
    if (!toggle || !nav) return;

    const setOpen = (open) => {
        nav.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };

    toggle.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
    nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && nav.classList.contains('open')) {
            setOpen(false);
            toggle.focus();
        }
    });
}

function initHeaderScroll() {
    const header = document.querySelector('.site-header');
    if (!header) return;
    const update = () => header.classList.toggle('scrolled', window.scrollY > 8);
    update();
    window.addEventListener('scroll', update, { passive: true });
}

// Highlights the nav link for the section currently on screen
function initActiveNav() {
    const links = [...document.querySelectorAll('.site-nav a[href*="#"]')];
    const sections = links
        .map((a) => document.getElementById(a.hash.slice(1)))
        .filter(Boolean);
    if (!sections.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            links.forEach((a) => a.classList.toggle('active', a.hash === '#' + entry.target.id));
        });
    }, { rootMargin: '-45% 0px -50% 0px' });

    sections.forEach((s) => observer.observe(s));
}

function initReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
        items.forEach((el) => el.classList.add('visible'));
        return;
    }
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });
    items.forEach((el) => observer.observe(el));
}

function initContactForm() {
    const form = document.querySelector('.contact-form');
    if (!form) return;
    const status = form.querySelector('.form-status');
    const button = form.querySelector('button[type="submit"]');

    const rules = {
        name: (v) => (v.trim() ? '' : 'Please enter your name.'),
        email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Please enter a valid email.'),
        message: (v) => (v.trim().length >= 10 ? '' : 'Message should be at least 10 characters.'),
    };

    const showError = (name, msg) => {
        const field = form.elements[name].closest('.field');
        field.classList.toggle('invalid', Boolean(msg));
        field.querySelector('.error').textContent = msg;
    };

    const validate = () => {
        let firstBad = null;
        Object.entries(rules).forEach(([name, check]) => {
            const msg = check(form.elements[name].value);
            showError(name, msg);
            if (msg && !firstBad) firstBad = form.elements[name];
        });
        if (firstBad) firstBad.focus();
        return !firstBad;
    };

    // Clear an error as soon as the user fixes it
    Object.keys(rules).forEach((name) => {
        form.elements[name].addEventListener('input', (e) => {
            if (e.target.closest('.field').classList.contains('invalid')) {
                showError(name, rules[name](e.target.value));
            }
        });
    });

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        status.className = 'form-status';
        status.textContent = '';
        if (!validate()) return;

        button.disabled = true;
        button.textContent = 'Sending…';

        try {
            const res = await fetch(form.action, {
                method: 'POST',
                body: new FormData(form),
                headers: { 'X-Requested-With': 'fetch' },
            });
            const data = await res.json();

            Object.entries(data.errors || {}).forEach(([name, msg]) => showError(name, msg));
            status.classList.add(data.ok ? 'success' : 'error');
            status.textContent = data.message;
            if (data.ok) form.reset();
        } catch {
            status.classList.add('error');
            status.textContent = 'Something went wrong. Please email me directly.';
        } finally {
            button.disabled = false;
            button.textContent = 'Send message';
        }
    });
}

function initDocumentViewer() {
    const dialog = document.getElementById('document-viewer');
    const frame = document.getElementById('document-viewer-frame');
    const title = document.getElementById('document-viewer-title');
    if (!dialog || !frame || !title) return;

    document.addEventListener('click', (event) => {
        const trigger = event.target.closest('[data-document-url]');
        if (trigger) {
            frame.src = trigger.dataset.documentUrl;
            title.textContent = trigger.dataset.documentTitle;
            dialog.showModal();
            return;
        }

        if (event.target.closest('[data-close-document]')) {
            dialog.close();
        }
    });

    dialog.addEventListener('click', (event) => {
        if (event.target === dialog) dialog.close();
    });

    dialog.addEventListener('close', () => {
        frame.removeAttribute('src');
    });
}
