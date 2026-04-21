/* ========================================
   主入口 · 猫猫旅行路书
   ======================================== */

import {
    renderOverview, renderRoute, renderErhai, renderSnow,
    renderStays, renderBlooms, renderHealth, renderTrafficAndBooking,
    renderStories, renderTreasureGame,
    observeReveal, showToast, openBookingModal
} from './render.js';

/* ========================================
   开场动画（纯 DOM + CSS 版本）
   - 圆形遮罩中浮现一张云南景色图
   - 不使用 WebGL，避免图片 CORS 限制
   ======================================== */
function initIntroAnimation() {
    const loader = document.getElementById('introLoader');
    if (!loader) return Promise.resolve();

    return new Promise((resolve) => {
        const progressFill = document.querySelector('.intro-progress-fill');
        const stage = document.getElementById('introCircleStage');
        const img = document.getElementById('introCircleImg');

        const duration = 2600;    // 第一阶段：呈现清晰图像
        const outroDuration = 900; // 第二阶段：柔化淡出
        const fadeDuration = 1000; // loader 整体淡出

        let animStart = null;
        let started = false;

        function start() {
            if (started) return;
            started = true;
            animStart = performance.now();
            if (stage) stage.classList.add('is-playing');
            requestAnimationFrame(tick);
        }

        function tick(now) {
            const elapsed = now - animStart;
            const t = Math.min(1, elapsed / duration);
            const eased = 1 - Math.pow(1 - t, 3);

            if (progressFill) progressFill.style.width = (t * 100) + '%';

            // 用 CSS 变量驱动动画进度
            if (stage) {
                stage.style.setProperty('--p', eased.toFixed(4));
            }

            // 进入 outro 阶段
            if (elapsed > duration && stage && !stage.classList.contains('is-outro')) {
                stage.classList.add('is-outro');
            }

            // outro 完成：触发 loader 淡出
            if (elapsed > duration + outroDuration && !loader.classList.contains('fade-out')) {
                loader.classList.add('fade-out');
                setTimeout(() => {
                    loader.style.display = 'none';
                    resolve();
                }, fadeDuration);
                return; // 停止继续动画
            }

            requestAnimationFrame(tick);
        }

        // 图片加载完成后开始；失败也继续（此时圆形只显示底色渐变）
        if (img) {
            if (img.complete && img.naturalWidth > 0) {
                start();
            } else {
                img.addEventListener('load', start, { once: true });
                img.addEventListener('error', () => {
                    // 图片加载失败也不卡住流程
                    if (stage) stage.classList.add('img-fallback');
                    start();
                }, { once: true });
            }
        } else {
            start();
        }

        // 兜底：1.2s 还没开始就强制开始
        setTimeout(() => { if (!started) start(); }, 1200);
    });
}

/* ========================================
   主初始化
   ======================================== */
async function init() {
    // 启动开场
    initIntroAnimation();

    // 正式初始化
    renderOverview();
    renderRoute();
    renderErhai();
    renderSnow();
    renderStays();
    renderBlooms();
    renderHealth();
    renderTrafficAndBooking();
    renderStories();
    renderTreasureGame();

    bindScrollEffects();
    bindNavHighlight();
    observeStats();
    observeReveal(document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale'));
    bindUIEvents();
    bindPawCursor();
    spawnFloatingPaws();
    spawnPetals();
    bindTiltCards();
    bindRipple();
}

/* ========================================
   滚动效果
   ======================================== */
function bindScrollEffects() {
    const progressEl = document.getElementById('scrollProgress');
    const navbar = document.getElementById('navbar');

    // 缓存视差元素初始基线 transform，避免覆盖其他 transform
    const parallaxEls = document.querySelectorAll('.parallax-slow');

    const onScroll = () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
        if (progressEl) progressEl.style.width = pct + '%';
        if (navbar) navbar.classList.toggle('scrolled', scrollTop > 50);

        // 视差（仅对 .parallax-slow 生效，且仅设置 translate3d）
        parallaxEls.forEach(el => {
            const rect = el.getBoundingClientRect();
            const offset = (window.innerHeight - rect.top) * 0.06;
            el.style.setProperty('--parallax-y', offset + 'px');
            el.style.transform = `translate3d(0, ${offset}px, 0)`;
        });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
}

/* ========================================
   导航高亮
   ======================================== */
function bindNavHighlight() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    if (!sections.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                navLinks.forEach(link =>
                    link.classList.toggle('active', link.getAttribute('href') === '#' + id)
                );
            }
        });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    sections.forEach(s => observer.observe(s));
}

/* ========================================
   数字滚动
   ======================================== */
function observeStats() {
    const statEls = document.querySelectorAll('[data-target]');

    const animate = (el) => {
        const target = parseInt(el.dataset.target);
        const duration = 1400;
        const start = performance.now();

        const tick = (now) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            el.textContent = Math.round(target * eased);
            if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animate(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statEls.forEach(el => observer.observe(el));
}

/* ========================================
   UI 事件
   ======================================== */
function bindUIEvents() {
    const modal = document.getElementById('bookingModal');
    const modalClose = document.getElementById('modalClose');
    const modalMask = modal ? modal.querySelector('.modal-mask') : null;
    const bookingForm = document.getElementById('bookingForm');
    const openBookingBtn = document.getElementById('openBooking');
    const subscribeForm = document.getElementById('subscribeForm');
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    const themeBtn = document.getElementById('themeToggle');

    if (openBookingBtn) {
        openBookingBtn.addEventListener('click', () => openBookingModal('玉龙雪山大索道'));
    }

    const close = () => { if (modal) modal.classList.remove('active'); };
    if (modalClose) modalClose.addEventListener('click', close);
    if (modalMask) modalMask.addEventListener('click', close);

    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            close();
            showToast('🎉 预约成功！详情已发送至手机短信');
            bookingForm.reset();
        });
    }

    if (subscribeForm) {
        subscribeForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = e.target.querySelector('input[type="email"]').value;
            showToast(`✉️ 路书已发送至 ${email}`);
            e.target.reset();
        });
    }

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            const opened = navLinks.classList.toggle('mobile-open');
            if (opened) {
                navLinks.style.cssText = `
                    display: flex !important;
                    position: fixed;
                    top: 80px;
                    left: 16px;
                    right: 16px;
                    flex-direction: column;
                    padding: 16px;
                    background: rgba(250, 246, 239, 0.96);
                    backdrop-filter: blur(20px);
                    border-radius: 16px;
                    border: 1px solid rgba(108, 88, 64, 0.1);
                    box-shadow: 0 20px 50px rgba(90, 70, 45, 0.12);
                    z-index: 60;
                    gap: 4px;
                `;
            } else {
                navLinks.style.cssText = '';
            }
        });

        navLinks.addEventListener('click', (e) => {
            if (e.target.closest('.nav-link') && navLinks.classList.contains('mobile-open')) {
                navLinks.classList.remove('mobile-open');
                navLinks.style.cssText = '';
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
            close();
        }
    });

    // 主题仅作为装饰（默认浅色）
    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            showToast('🌞 已是温暖的猫猫晨光模式');
        });
    }
}

/* ========================================
   光标跟随猫爪
   ======================================== */
function bindPawCursor() {
    if ('ontouchstart' in window) return; // 移动端不启用

    const cursor = document.getElementById('pawCursor');
    if (!cursor) return;

    let mouseX = 0, mouseY = 0, curX = 0, curY = 0;
    let isHover = false;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursor.classList.add('active');
    });

    document.addEventListener('mouseleave', () => {
        cursor.classList.remove('active');
    });

    const hoverSelector = 'a, button, .stay-card, .bloom-card, .overview-card, .treasure-cell, .map-marker, .filter-chip, .erhai-tab';

    // 通过 CSS 类控制 hover 放大，避免 transform 字符串累加
    document.addEventListener('mouseover', (e) => {
        if (e.target.closest(hoverSelector)) {
            if (!isHover) {
                isHover = true;
                cursor.classList.add('hover');
            }
        }
    });

    document.addEventListener('mouseout', (e) => {
        // 移出可交互元素时恢复
        const related = e.relatedTarget;
        if (e.target.closest(hoverSelector) &&
            (!related || !related.closest || !related.closest(hoverSelector))) {
            isHover = false;
            cursor.classList.remove('hover');
        }
    });

    // 平滑跟随（使用 scale 变量）
    function follow() {
        curX += (mouseX - curX) * 0.18;
        curY += (mouseY - curY) * 0.18;
        const scale = isHover ? 1.6 : 1;
        cursor.style.transform = `translate(${curX}px, ${curY}px) translate(-50%, -50%) scale(${scale})`;
        requestAnimationFrame(follow);
    }
    follow();

    // 点击留下爪印
    document.addEventListener('click', (e) => {
        if (e.target.closest('input, select, textarea')) return;
        const paw = document.createElement('div');
        paw.className = 'paw-trail';
        paw.innerHTML = `<svg viewBox="0 0 24 24"><path d="M12 4a2 2 0 110 4 2 2 0 010-4zm-6 4a2 2 0 110 4 2 2 0 010-4zm12 0a2 2 0 110 4 2 2 0 010-4zM8 14a2 2 0 110 4 2 2 0 010-4zm8 0a2 2 0 110 4 2 2 0 010-4zm-4 2a4 4 0 00-4 4 2 2 0 002 2h4a2 2 0 002-2 4 4 0 00-4-4z"/></svg>`;
        paw.style.left = e.clientX + 'px';
        paw.style.top = e.clientY + 'px';
        paw.style.position = 'fixed';
        paw.style.zIndex = 9997;
        document.body.appendChild(paw);
        setTimeout(() => paw.remove(), 1500);
    });
}

/* ========================================
   漂浮猫爪背景装饰
   ======================================== */
function spawnFloatingPaws() {
    const container = document.querySelector('.floating-paws');
    if (!container) return;
    const pawSvg = `<svg viewBox="0 0 24 24"><path d="M12 4a2 2 0 110 4 2 2 0 010-4zm-6 4a2 2 0 110 4 2 2 0 010-4zm12 0a2 2 0 110 4 2 2 0 010-4zM8 14a2 2 0 110 4 2 2 0 010-4zm8 0a2 2 0 110 4 2 2 0 010-4zm-4 2a4 4 0 00-4 4 2 2 0 002 2h4a2 2 0 002-2 4 4 0 00-4-4z"/></svg>`;
    for (let i = 0; i < 6; i++) {
        const paw = document.createElement('div');
        paw.className = 'floating-paw';
        paw.innerHTML = pawSvg;
        paw.style.left = Math.random() * 100 + '%';
        paw.style.animationDelay = (Math.random() * 20) + 's';
        paw.style.animationDuration = (15 + Math.random() * 15) + 's';
        paw.style.transform = `scale(${0.6 + Math.random() * 0.8})`;
        container.appendChild(paw);
    }
}

/* ========================================
   飘落花瓣（一年四季，猫咪最爱）
   ======================================== */
function spawnPetals() {
    const colors = ['#d8a79a', '#e8c7b8', '#d4b88a', '#b8a0b4'];
    const petalSvg = (color) => `<svg viewBox="0 0 10 10"><ellipse cx="5" cy="5" rx="3" ry="4.5" fill="${color}" opacity="0.6"/></svg>`;

    for (let i = 0; i < 8; i++) {
        const p = document.createElement('div');
        p.className = 'petal';
        const color = colors[Math.floor(Math.random() * colors.length)];
        p.innerHTML = petalSvg(color);
        p.style.left = Math.random() * 100 + 'vw';
        p.style.animationDelay = (Math.random() * 12) + 's';
        p.style.animationDuration = (10 + Math.random() * 8) + 's';
        p.style.width = (10 + Math.random() * 10) + 'px';
        p.style.height = (10 + Math.random() * 10) + 'px';
        document.body.appendChild(p);
    }
}

/* ========================================
   Tilt 3D 卡片
   ======================================== */
function bindTiltCards() {
    // 仅对 valley-item 和 snow-feature 启用 tilt，避免与 hero-cat-card 的 floatY 动画冲突
    const cards = document.querySelectorAll('.valley-item, .snow-feature');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const cx = rect.width / 2;
            const cy = rect.height / 2;
            const rx = ((y - cy) / cy) * -4;
            const ry = ((x - cx) / cx) * 4;
            card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.02)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
}

/* ========================================
   按钮涟漪
   ======================================== */
function bindRipple() {
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.btn-primary, .btn-outline');
        if (!btn) return;
        const rect = btn.getBoundingClientRect();
        const ripple = document.createElement('span');
        ripple.className = 'ripple-effect';
        const size = Math.max(rect.width, rect.height);
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
        ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
        btn.style.position = 'relative';
        btn.style.overflow = 'hidden';
        btn.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
    });
}

/* ========================================
   启动
   ======================================== */
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}