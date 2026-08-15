/**
 * Softnexs Technologies – Contact Page Scripts
 * Navigation, theme toggle, live clock, FAQ accordion, form validation, copy-to-clipboard, toasts.
 */

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initThemeToggle();
    initLiveClock();
    initFaqAccordion();
    initContactForm();
    initCopyButtons();
    initChatbotTrigger();
});

/* ====== Navigation ====== */
function initNavigation() {
    const toggle = document.querySelector('.mobile-menu-toggle');
    const menu = document.getElementById('mobileMenu');
    if (!toggle || !menu) return;

    toggle.addEventListener('click', (e) => {
        e.stopPropagation();
        menu.classList.toggle('active');
        toggle.textContent = menu.classList.contains('active') ? '✕' : '☰';
    });

    menu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.remove('active');
            toggle.textContent = '☰';
        });
    });

    document.addEventListener('click', (e) => {
        if (!menu.contains(e.target) && !toggle.contains(e.target)) {
            menu.classList.remove('active');
            toggle.textContent = '☰';
        }
    });
}

/* ====== Theme Toggle ====== */
function initThemeToggle() {
    const btn = document.getElementById('themeToggleBtn');
    if (!btn) return;
    // Currently dark-only to match the Softnexs main site. Toggle kept as a stub.
    btn.addEventListener('click', () => {
        showToast('Dark theme is the default for Softnexs.', 'info');
    });
}

/* ====== Live Clock (IST) ====== */
function initLiveClock() {
    const el = document.getElementById('time-blr');
    if (!el) return;

    function update() {
        const t = new Date().toLocaleTimeString('en-US', {
            timeZone: 'Asia/Kolkata',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true
        });
        el.textContent = t + ' IST';
    }
    update();
    setInterval(update, 1000);
}

/* ====== FAQ Accordion ====== */
function initFaqAccordion() {
    const items = document.querySelectorAll('.faq-item');
    items.forEach(item => {
        item.querySelector('.faq-question').addEventListener('click', () => {
            const wasActive = item.classList.contains('active');
            items.forEach(i => i.classList.remove('active'));
            if (!wasActive) item.classList.add('active');
        });
    });
}

/* ====== Contact Form ====== */
function initContactForm() {
    const form = document.getElementById('contactForm');
    const msgInput = document.getElementById('message');
    const charCount = document.getElementById('charCount');

    if (msgInput && charCount) {
        msgInput.addEventListener('input', () => {
            const len = msgInput.value.length;
            charCount.textContent = len + ' / 1000';
            if (len > 1000) {
                charCount.style.color = '#f72585';
            } else {
                charCount.style.color = '';
            }
        });
    }

    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('fullName').value.trim();
        const email = document.getElementById('emailAddress').value.trim();
        const message = document.getElementById('message').value.trim();
        const btn = form.querySelector('.submit-btn');

        // Validation
        if (!name || !email || !message) {
            showToast('Please fill in all required fields.', 'error');
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            showToast('Please enter a valid email address.', 'error');
            return;
        }

        // Simulate submission
        const original = btn.innerHTML;
        btn.classList.add('loading');
        btn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Sending...';

        setTimeout(() => {
            btn.classList.remove('loading');
            btn.innerHTML = '<i class="fas fa-check-circle"></i> Sent!';
            btn.style.background = 'linear-gradient(135deg, #06d6a0, #00b4d8)';

            const subject = document.getElementById('subjectSelect')?.value || 'General Inquiry';
            showToast(`Thanks ${name}! Your "${subject}" message has been received.`, 'success');

            form.reset();
            if (charCount) charCount.textContent = '0 / 1000';

            setTimeout(() => {
                btn.innerHTML = original;
                btn.style.background = '';
            }, 3500);
        }, 1200);
    });
}

/* ====== Copy to Clipboard ====== */
function initCopyButtons() {
    document.querySelectorAll('.copy-trigger').forEach(el => {
        el.addEventListener('click', (e) => {
            e.preventDefault();
            const text = el.getAttribute('data-copy');
            if (!text) return;

            navigator.clipboard.writeText(text).then(() => {
                showToast('Copied: ' + text, 'success');
            }).catch(() => {
                // Fallback for insecure context
                const ta = document.createElement('textarea');
                ta.value = text;
                ta.style.position = 'fixed';
                ta.style.opacity = '0';
                document.body.appendChild(ta);
                ta.select();
                try {
                    document.execCommand('copy');
                    showToast('Copied: ' + text, 'success');
                } catch (_) {
                    showToast('Copy failed – please copy manually.', 'error');
                }
                document.body.removeChild(ta);
            });
        });
    });
}

/* ====== Chatbot Trigger ====== */
function initChatbotTrigger() {
    const icon = document.querySelector('.chatbot-icon');
    if (icon) {
        icon.addEventListener('click', () => {
            showToast('🤖 AI Assistant coming soon!', 'info');
        });
    }
}

/* ====== Toast System ====== */
function showToast(message, type = 'info') {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast';

    const icons = { success: 'fa-check-circle', error: 'fa-exclamation-triangle', info: 'fa-info-circle' };
    toast.innerHTML = `<i class="fas ${icons[type] || icons.info}"></i><span>${message}</span>`;

    container.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('show'));

    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
    }, 4000);
}
