/* ========================================
   渲染与交互 · 猫猫旅行主题
   ======================================== */

import {
    IMAGES, OVERVIEW_DATA, ROUTE_DATA, ERHAI_DATA, SNOW_TIPS,
    STAYS_DATA, STAY_FILTERS, BLOOM_DATA, HEALTH_TIPS, SYMPTOMS,
    KIT_LIST, HIGHWAY_DATA, BOOKING_SPOTS, MAP_NODES, ALTITUDE_POINTS,
    STORY_DATA
} from './data.js';

/* ========================================
   概览
   ======================================== */
export function renderOverview() {
    const el = document.getElementById('overviewGrid');
    if (!el) return;
    el.innerHTML = OVERVIEW_DATA.map((d, i) => `
        <div class="overview-card reveal" data-delay="${i + 1}" style="--accent-color:${d.color};--accent-bg:${d.bg}">
            <div class="overview-icon"><i class="${d.icon}"></i></div>
            <div class="overview-sub">${d.sub}</div>
            <div class="overview-title">${d.title}</div>
            <div class="overview-desc">${d.desc}</div>
            <div class="overview-stat">
                <span class="overview-stat-num" data-target="${d.statNum}">0</span>
                <span class="overview-stat-unit">${d.statUnit}</span>
            </div>
        </div>
    `).join('');
}

/* ========================================
   路线地图 + 时间线
   ======================================== */
export function renderRoute() {
    renderRouteMap();
    renderRouteTimeline();
    bindRouteInteractions();
}

// timeline 卡片 ↔ 地图节点的对应关系
// ROUTE_DATA 5 天 → MAP_NODES 7 站（按行程日推断）
const TIMELINE_TO_NODE = [1, 3, 5, 4, 6];

let activeNodeIdx = 0;

function renderRouteMap() {
    const el = document.getElementById('routeMap');
    if (!el) return;

    // 构造路径 d
    const pathD = MAP_NODES.map((n, i) =>
        (i === 0 ? 'M' : 'L') + n.x + ' ' + n.y
    ).join(' ');

    // 节点
    const markers = MAP_NODES.map((n, i) => {
        const color = n.type === 'peak' ? '#d8a79a' :
                      n.type === 'city' ? '#c89878' :
                      n.type === 'start' ? '#a9b89a' : '#d4b88a';
        const above = i % 2 === 0;
        const labelY = above ? -4 : 6.4;
        return `
            <g class="map-marker" transform="translate(${n.x}, ${n.y})" data-idx="${i}" style="--mk-color:${color}">
                <circle class="marker-pulse" r="4" fill="${color}" opacity="0.22">
                    <animate attributeName="r" values="2.5;5.8;2.5" dur="2.6s" begin="${(i * 0.28).toFixed(2)}s" repeatCount="indefinite"/>
                    <animate attributeName="opacity" values="0.35;0;0.35" dur="2.6s" begin="${(i * 0.28).toFixed(2)}s" repeatCount="indefinite"/>
                </circle>
                <circle class="marker-ring" r="3.8" fill="none" stroke="${color}" stroke-width="0.5" opacity="0"/>
                <circle class="marker-dot" r="2.2" fill="${color}" stroke="#faf6ef" stroke-width="0.7"/>
                <circle class="marker-core" r="0.9" fill="#faf6ef"/>
                <text class="map-marker-label" y="${labelY}" text-anchor="middle" font-size="2.8">${n.name}</text>
            </g>
        `;
    }).join('');

    el.innerHTML = `
        <svg viewBox="0 0 100 110" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
            <defs>
                <linearGradient id="pathGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="#a9b89a"/>
                    <stop offset="50%" stop-color="#c89878"/>
                    <stop offset="100%" stop-color="#d8a79a"/>
                </linearGradient>
                <linearGradient id="bgOverlay" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stop-color="#faf6ef" stop-opacity="0.55"/>
                    <stop offset="60%" stop-color="#f5efe3" stop-opacity="0.45"/>
                    <stop offset="100%" stop-color="#e8dcc4" stop-opacity="0.55"/>
                </linearGradient>
                <filter id="bgSoften" x="0" y="0" width="100%" height="100%">
                    <feGaussianBlur stdDeviation="0.3"/>
                </filter>
                <filter id="glowFilter" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="1.2" result="blur"/>
                    <feMerge>
                        <feMergeNode in="blur"/>
                        <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                </filter>
            </defs>

            <rect width="100" height="110" fill="#f5efe3"/>
            <image href="https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/with/69c7d282-444a-46cf-b38e-ad179a4d4910/image_1776743515_1_3.jpg"
                   x="0" y="0" width="100" height="110"
                   preserveAspectRatio="xMidYMid slice"
                   opacity="0.42" filter="url(#bgSoften)"/>
            <rect width="100" height="110" fill="url(#bgOverlay)"/>

            <!-- 洱海水域 -->
            <ellipse cx="32" cy="48" rx="8" ry="22" fill="#b4c4d4" opacity="0.32" transform="rotate(-10 32 48)"/>
            <text x="32" y="50" text-anchor="middle" font-size="2.6" fill="#6b5a48" opacity="0.7" font-style="italic">洱海</text>

            <!-- 主路径（底层：虚线轨迹） -->
            <path d="${pathD}" fill="none" stroke="#d8c9a8" stroke-width="1" stroke-linecap="round" stroke-dasharray="1.5 1.5" opacity="0.6"/>
            <!-- 主路径（上层：进度填充） -->
            <path id="routePathProgress" d="${pathD}" fill="none" stroke="url(#pathGrad)" stroke-width="1.4" stroke-linecap="round" pathLength="100" stroke-dasharray="0 100"/>

            <!-- 节点 -->
            <g class="map-markers">${markers}</g>

            <!-- 装饰文字 -->
            <text x="50" y="106" text-anchor="middle" font-size="2.4" fill="#998672" letter-spacing="1.2">
                CATS · TRAVEL · YUNNAN
            </text>
        </svg>

        <!-- 浮动图片卡片（Polaroid 风格） -->
        <div class="route-photo-card" id="routePhotoCard" aria-live="polite"></div>

        <!-- 进度指示器（右下角） -->
        <div class="route-progress-chip">
            <span class="route-progress-label"></span>
            <span class="route-progress-count">
                <strong id="routeStepNum">1</strong>/<span>${MAP_NODES.length}</span>
            </span>
        </div>

        <!-- 节点快捷导航（底部小圆点） -->
        <div class="route-dots" id="routeDots">
            ${MAP_NODES.map((n, i) => `
                <button class="route-dot-btn" data-idx="${i}" aria-label="${n.name}">
                    <span class="route-dot-inner"></span>
                    <span class="route-dot-tip">${n.name}</span>
                </button>
            `).join('')}
        </div>
    `;
}

function renderRouteTimeline() {
    const el = document.getElementById('routeTimeline');
    if (!el) return;
    el.innerHTML = ROUTE_DATA.map((d, i) => {
        const nodeIdx = TIMELINE_TO_NODE[i] ?? i;
        return `
        <div class="timeline-card reveal" data-delay="${i + 1}" data-node-idx="${nodeIdx}">
            <div class="timeline-day">
                <div class="timeline-day-num">${d.day}</div>
                <div class="timeline-day-label">${d.label}</div>
            </div>
            <div class="timeline-body">
                <h3>${d.title}</h3>
                <div class="timeline-path"><i class="ri-route-line"></i> ${d.path}</div>
                <p class="timeline-desc">${d.desc}</p>
                <div class="timeline-tags">
                    ${d.tags.map(t => `<span class="timeline-tag">${t}</span>`).join('')}
                </div>
                <div class="timeline-cat-note">
                    <span class="paw">🐾</span>
                    <span>${d.catNote}</span>
                </div>
            </div>
        </div>`;
    }).join('');
}

/* ========================================
   路线交互：节点激活 + 滚动联动 + 图片卡弹出
   ======================================== */
function bindRouteInteractions() {
    const mapEl = document.getElementById('routeMap');
    if (!mapEl) return;

    // 初始激活第一个
    setActiveNode(0, false);

    // 1) 点击地图节点
    const markersGroup = mapEl.querySelector('.map-markers');
    if (markersGroup) {
        markersGroup.addEventListener('click', (e) => {
            const marker = e.target.closest('.map-marker');
            if (!marker) return;
            const idx = Number(marker.dataset.idx);
            setActiveNode(idx, true);
            // 同步滚动到对应 timeline
            scrollToTimelineByNodeIdx(idx);
        });

        // hover 即预览
        markersGroup.addEventListener('mouseenter', (e) => {
            const marker = e.target.closest && e.target.closest('.map-marker');
            if (!marker) return;
            const idx = Number(marker.dataset.idx);
            hoverPreviewNode(idx);
        }, true);

        markersGroup.addEventListener('mouseleave', (e) => {
            const marker = e.target.closest && e.target.closest('.map-marker');
            if (!marker) return;
            // 还原为 active
            setActiveNode(activeNodeIdx, false);
        }, true);
    }

    // 2) 底部小圆点导航
    const dotsEl = document.getElementById('routeDots');
    if (dotsEl) {
        dotsEl.addEventListener('click', (e) => {
            const btn = e.target.closest('.route-dot-btn');
            if (!btn) return;
            const idx = Number(btn.dataset.idx);
            setActiveNode(idx, true);
            scrollToTimelineByNodeIdx(idx);
        });
    }

    // 3) 滚动联动：timeline-card 进入视口时激活对应节点
    const cards = document.querySelectorAll('#routeTimeline .timeline-card');
    if (cards.length) {
        const observer = new IntersectionObserver((entries) => {
            // 找到最靠近视口中心的那张卡
            let best = null, bestDist = Infinity;
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const rect = entry.boundingClientRect;
                const center = rect.top + rect.height / 2;
                const dist = Math.abs(center - window.innerHeight / 2);
                if (dist < bestDist) {
                    bestDist = dist;
                    best = entry.target;
                }
            });
            if (best) {
                const idx = Number(best.dataset.nodeIdx);
                if (!Number.isNaN(idx)) setActiveNode(idx, false);
                cards.forEach(c => c.classList.toggle('timeline-current', c === best));
            }
        }, { threshold: [0.3, 0.5, 0.7], rootMargin: '-25% 0px -25% 0px' });

        cards.forEach(c => observer.observe(c));

        // 点击 timeline 卡片也可定位节点
        cards.forEach(c => {
            c.addEventListener('click', () => {
                const idx = Number(c.dataset.nodeIdx);
                if (!Number.isNaN(idx)) setActiveNode(idx, true);
            });
        });
    }
}

function hoverPreviewNode(idx) {
    updateMarkersActive(idx);
    updatePhotoCard(idx, true);
    updatePathProgress(idx);
    updateProgressChip(idx);
}

function setActiveNode(idx, userTriggered) {
    if (idx < 0 || idx >= MAP_NODES.length) return;
    activeNodeIdx = idx;
    updateMarkersActive(idx);
    updatePhotoCard(idx, userTriggered);
    updatePathProgress(idx);
    updateProgressChip(idx);
    updateDotsActive(idx);
}

function updateMarkersActive(idx) {
    const markers = document.querySelectorAll('#routeMap .map-marker');
    markers.forEach(m => {
        const mi = Number(m.dataset.idx);
        m.classList.toggle('is-active', mi === idx);
        m.classList.toggle('is-visited', mi < idx);
    });
    // 把 active 的 marker 移到末尾（z-top）
    const activeMarker = document.querySelector(`#routeMap .map-marker[data-idx="${idx}"]`);
    if (activeMarker && activeMarker.parentNode) {
        activeMarker.parentNode.appendChild(activeMarker);
    }
}

function updateDotsActive(idx) {
    document.querySelectorAll('#routeDots .route-dot-btn').forEach(b => {
        const bi = Number(b.dataset.idx);
        b.classList.toggle('is-active', bi === idx);
        b.classList.toggle('is-visited', bi < idx);
    });
}

function updatePathProgress(idx) {
    const p = document.getElementById('routePathProgress');
    if (!p) return;
    const total = MAP_NODES.length - 1;
    const pct = Math.max(0, Math.min(100, (idx / total) * 100));
    // pathLength=100，因此 dasharray 直接用百分比
    p.style.strokeDasharray = `${pct} 100`;
}

function updateProgressChip(idx) {
    const n = MAP_NODES[idx];
    if (!n) return;
    const num = document.getElementById('routeStepNum');
    if (num) num.textContent = idx + 1;
    const label = document.querySelector('.route-progress-label');
    if (label) label.textContent = n.name;
}

function updatePhotoCard(idx, isUserTrigger) {
    const card = document.getElementById('routePhotoCard');
    if (!card) return;
    const n = MAP_NODES[idx];
    if (!n) return;

    // 位置：跟随节点（viewBox 是 100x110，地图区域百分比定位）
    const posLeft = (n.x / 100) * 100;
    const posTop = (n.y / 110) * 110 / 110 * 100; // 保留原算法一致性
    const topPct = (n.y / 110) * 100;

    // 若节点在上半部分，卡片往下弹；在下半部分，卡片往上弹
    const below = n.y < 50;
    const dir = below ? 'below' : 'above';

    const render = () => {
        card.style.left = `${posLeft}%`;
        card.style.top = `${topPct}%`;
        card.dataset.dir = dir;
        card.dataset.idx = String(idx);

        card.innerHTML = `
            <div class="rpc-inner">
                <div class="rpc-photo">
                    <img src="${n.photo}" alt="${n.name}" loading="eager"/>
                    <span class="rpc-day">${n.day || ''}</span>
                </div>
                <div class="rpc-meta">
                    <div class="rpc-title-row">
                        <h5>${n.name}</h5>
                        <span class="rpc-time"><i class="ri-sun-line"></i>${n.bestTime || ''}</span>
                    </div>
                    <div class="rpc-tagline">${n.tagline || ''}</div>
                    <p class="rpc-highlight">${n.highlight || ''}</p>
                </div>
                <span class="rpc-arrow"></span>
            </div>
        `;

        // 下一帧再加 is-show，确保初始 transform 生效后再过渡到最终位置
        requestAnimationFrame(() => {
            requestAnimationFrame(() => card.classList.add('is-show'));
        });
    };

    // 同节点：不重绘，保持当前显示
    if (card.dataset.idx === String(idx) && card.classList.contains('is-show')) {
        return;
    }

    // 首次显示或从隐藏 → 显示：直接渲染
    if (!card.classList.contains('is-show')) {
        render();
        return;
    }

    // 已显示 → 切换到另一个节点：先淡出（利用 transition），再切换内容丝滑淡入
    card.classList.remove('is-show');
    // 等待淡出过渡完成（~320ms）再替换内容，避免闪烁
    clearTimeout(card._rpcTimer);
    card._rpcTimer = setTimeout(render, 260);
}

function scrollToTimelineByNodeIdx(nodeIdx) {
    const tIdx = TIMELINE_TO_NODE.indexOf(nodeIdx);
    if (tIdx < 0) return;
    const cards = document.querySelectorAll('#routeTimeline .timeline-card');
    const target = cards[tIdx];
    if (!target) return;
    const rect = target.getBoundingClientRect();
    const targetTop = window.scrollY + rect.top - window.innerHeight / 2 + rect.height / 2;
    window.scrollTo({ top: targetTop, behavior: 'smooth' });
}

/* ========================================
   洱海骑行 Tabs
   ======================================== */
let currentErhai = 0;
export function renderErhai() {
    const tabs = document.getElementById('erhaiTabs');
    const panel = document.getElementById('erhaiPanel');
    if (!tabs || !panel) return;

    tabs.innerHTML = ERHAI_DATA.map((d, i) =>
        `<div class="erhai-tab ${i === 0 ? 'active' : ''}" data-idx="${i}">${d.title.split(' · ')[0]}</div>`
    ).join('');

    updateErhaiPanel(0);

    tabs.addEventListener('click', e => {
        const tab = e.target.closest('.erhai-tab');
        if (!tab) return;
        const idx = Number(tab.dataset.idx);
        if (idx === currentErhai) return;
        currentErhai = idx;
        tabs.querySelectorAll('.erhai-tab').forEach(t => t.classList.toggle('active', Number(t.dataset.idx) === idx));
        updateErhaiPanel(idx);
    });
}

function updateErhaiPanel(idx) {
    const panel = document.getElementById('erhaiPanel');
    const d = ERHAI_DATA[idx];
    panel.innerHTML = `
        <h3>${d.title}</h3>
        <div class="erhai-panel-meta">
            <span><i class="ri-road-map-line"></i> ${d.distance} km</span>
            <span><i class="ri-time-line"></i> 约 ${d.time}</span>
            <span><i class="ri-bike-line"></i> ${d.level}</span>
        </div>
        <p>${d.desc}</p>
        <div class="erhai-spots">
            ${d.spots.map(s => `
                <div class="erhai-spot">
                    <div class="erhai-spot-name"><i class="${s.icon}"></i>${s.name}</div>
                    <div class="erhai-spot-desc">${s.desc}</div>
                </div>
            `).join('')}
        </div>
    `;
}

/* ========================================
   玉龙雪山
   ======================================== */
export function renderSnow() {
    const el = document.getElementById('snowCards');
    if (!el) return;
    el.innerHTML = SNOW_TIPS.map((d, i) => `
        <div class="snow-card reveal-right" data-delay="${i + 1}">
            <div class="snow-card-icon"><i class="${d.icon}"></i></div>
            <div class="snow-card-body">
                <h4>${d.title}</h4>
                <p>${d.desc}</p>
            </div>
        </div>
    `).join('');
}

/* ========================================
   民宿
   ======================================== */
let currentFilter = 'all';
export function renderStays() {
    const filterEl = document.getElementById('stayFilter');
    const gridEl = document.getElementById('stayGrid');
    if (!filterEl || !gridEl) return;

    filterEl.innerHTML = STAY_FILTERS.map((f, i) =>
        `<div class="filter-chip ${i === 0 ? 'active' : ''}" data-key="${f.key}">${f.label}</div>`
    ).join('');

    renderStaysFiltered('all');

    filterEl.addEventListener('click', e => {
        const chip = e.target.closest('.filter-chip');
        if (!chip) return;
        const key = chip.dataset.key;
        if (key === currentFilter) return;
        currentFilter = key;
        filterEl.querySelectorAll('.filter-chip').forEach(c => c.classList.toggle('active', c.dataset.key === key));
        renderStaysFiltered(key);
    });

    gridEl.addEventListener('click', e => {
        const fav = e.target.closest('.stay-fav');
        if (fav) {
            e.stopPropagation();
            fav.classList.toggle('liked');
            const icon = fav.querySelector('i');
            if (fav.classList.contains('liked')) {
                icon.className = 'ri-heart-fill';
                showToast('💖 已收藏到我的猫窝');
            } else {
                icon.className = 'ri-heart-line';
            }
            return;
        }
        const book = e.target.closest('.stay-book-btn');
        if (book) {
            e.stopPropagation();
            const name = book.dataset.name;
            openBookingModal(name, '预订民宿');
        }
    });
}

function renderStaysFiltered(key) {
    const gridEl = document.getElementById('stayGrid');
    const cats = [IMAGES.erhai, IMAGES.xizhou, IMAGES.lijiang, IMAGES.stay, IMAGES.mapCat, IMAGES.pathCat, IMAGES.blueValley, IMAGES.jacaranda, IMAGES.cycling, IMAGES.luoping, IMAGES.snow, IMAGES.mascot];
    const filtered = key === 'all' ? STAYS_DATA :
        key === '猫咪主题' ? STAYS_DATA.filter(s => s.tag.includes('猫')) :
        key === '海景' ? STAYS_DATA.filter(s => s.features.some(f => f.includes('海'))) :
        STAYS_DATA.filter(s => s.cat === key);

    gridEl.innerHTML = filtered.map((d, i) => `
        <div class="stay-card reveal-scale" data-delay="${(i % 6) + 1}">
            <div class="stay-cover">
                <img src="${cats[STAYS_DATA.indexOf(d) % cats.length]}" alt="${d.name}" loading="lazy">
                <span class="stay-badge">${d.tag}</span>
                <div class="stay-fav"><i class="ri-heart-line"></i></div>
            </div>
            <div class="stay-body">
                <div class="stay-title-row">
                    <div class="stay-name">${d.name}</div>
                    <span class="stay-rating"><i class="ri-star-fill"></i>${d.rating}</span>
                </div>
                <div class="stay-location"><i class="ri-map-pin-line"></i>${d.location} · ${d.desc}</div>
                <div class="stay-features">
                    ${d.features.map(f => `<span class="stay-feature">${f}</span>`).join('')}
                </div>
                <div class="stay-footer">
                    <div class="stay-price">
                        <span class="stay-price-num">¥${d.price}</span>
                        <span class="stay-price-unit">/晚起</span>
                    </div>
                    <a class="stay-book-btn" data-name="${d.name}">立即预订</a>
                </div>
            </div>
        </div>
    `).join('');

    // 重新观察
    observeReveal(gridEl.querySelectorAll('.reveal-scale'));
}

/* ========================================
   鲜花季 Masonry
   ======================================== */
export function renderBlooms() {
    const el = document.getElementById('bloomMasonry');
    if (!el) return;
    el.innerHTML = BLOOM_DATA.map((d, i) => `
        <div class="bloom-card reveal-scale" data-delay="${(i % 3) + 1}">
            <div class="bloom-cover">
                <img src="${IMAGES[d.img]}" alt="${d.name}" loading="lazy">
                <span class="bloom-tag">${d.tag}</span>
            </div>
            <div class="bloom-body">
                <div class="bloom-name">${d.name}</div>
                <div class="bloom-location"><i class="ri-map-pin-line"></i>${d.location}</div>
                <div class="bloom-meta">
                    <span><i class="ri-calendar-line"></i>${d.month}</span>
                    <span><i class="ri-time-line"></i>${d.best}</span>
                    <span>${d.star}</span>
                </div>
            </div>
        </div>
    `).join('');
}

/* ========================================
   健康防护：海拔曲线 + Tips + 自测 + 清单
   ======================================== */
export function renderHealth() {
    renderAltitudeCurve();
    renderHealthTips();
    renderSymptomChecker();
    renderKitList();
}

function renderAltitudeCurve() {
    const el = document.getElementById('altitudeCurve');
    if (!el) return;
    const maxY = 4800;
    const minY = 2000;
    const toSVG = (p) => ({
        x: p.x,
        y: 100 - ((p.y - minY) / (maxY - minY)) * 80
    });
    const pts = ALTITUDE_POINTS.map(toSVG);
    const path = 'M' + pts.map(p => `${p.x} ${p.y}`).join(' L');
    const areaPath = path + ` L100 100 L0 100 Z`;

    el.innerHTML = `
        <h3><i class="ri-line-chart-line"></i> 行程海拔变化</h3>
        <div class="curve-chart">
            <svg viewBox="0 0 100 110" preserveAspectRatio="none">
                <defs>
                    <linearGradient id="altGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stop-color="#d8a79a" stop-opacity="0.5"/>
                        <stop offset="100%" stop-color="#d8a79a" stop-opacity="0"/>
                    </linearGradient>
                </defs>
                <!-- 水平虚线 -->
                ${[25, 50, 75].map(y => `<line x1="0" y1="${y}" x2="100" y2="${y}" stroke="#e6dcc9" stroke-width="0.3" stroke-dasharray="1 1"/>`).join('')}

                <path d="${areaPath}" fill="url(#altGrad)"/>
                <path d="${path}" fill="none" stroke="#c89878" stroke-width="0.8" class="path-draw"/>

                ${pts.map((p, i) => `
                    <g>
                        <circle cx="${p.x}" cy="${p.y}" r="1.2" fill="#c89878"/>
                        <circle cx="${p.x}" cy="${p.y}" r="2.5" fill="#c89878" opacity="0.2"/>
                        <text x="${p.x}" y="${p.y - 3}" text-anchor="middle" font-size="2.6" fill="#6b5a48">${ALTITUDE_POINTS[i].y}m</text>
                        <text x="${p.x}" y="${100 + 6}" text-anchor="middle" font-size="2.6" fill="#998672">${ALTITUDE_POINTS[i].label}</text>
                    </g>
                `).join('')}
            </svg>
        </div>
    `;
}

function renderHealthTips() {
    const el = document.getElementById('healthTips');
    if (!el) return;
    el.innerHTML = HEALTH_TIPS.map((d, i) => `
        <div class="health-tip reveal-scale" data-delay="${(i % 3) + 1}">
            <div class="health-tip-head">
                <div class="health-tip-icon"><i class="${d.icon}"></i></div>
                <h4>${d.title}</h4>
            </div>
            <p>${d.desc}</p>
        </div>
    `).join('');
}

function renderSymptomChecker() {
    const list = document.getElementById('symptomList');
    if (!list) return;
    list.innerHTML = SYMPTOMS.map(s => `
        <div class="symptom-item" data-key="${s.key}" data-weight="${s.weight}">
            <div class="sym-checkbox"><i class="ri-check-line"></i></div>
            <span>${s.label}</span>
        </div>
    `).join('');

    list.addEventListener('click', e => {
        const item = e.target.closest('.symptom-item');
        if (!item) return;
        item.classList.toggle('checked');
        updateSymptomResult();
    });
}

function updateSymptomResult() {
    const list = document.getElementById('symptomList');
    const checked = list.querySelectorAll('.symptom-item.checked');
    let total = 0;
    checked.forEach(el => total += Number(el.dataset.weight));

    const fill = document.getElementById('resultFill');
    const text = document.querySelector('.result-text');
    const advice = document.getElementById('resultAdvice');

    const pct = Math.min(100, (total / 14) * 100);
    fill.style.width = pct + '%';

    if (total === 0) {
        text.textContent = '😺 尚未出现症状';
        advice.textContent = '保持充足休息、多饮温水、避免剧烈运动。';
    } else if (total <= 3) {
        text.textContent = '🙂 轻度 · 可自行观察';
        advice.textContent = '多休息、多喝水，避免剧烈运动。可服用布洛芬缓解头痛。';
    } else if (total <= 7) {
        text.textContent = '😟 中度 · 建议吸氧';
        advice.textContent = '立即停止活动，吸氧半小时。24h 内若症状加剧应下撤。';
    } else {
        text.textContent = '🚨 重度 · 立即下撤';
        advice.textContent = '立即联系导游或景区救援，下撤至海拔 2500m 以下并就医！';
    }
}

function renderKitList() {
    const el = document.getElementById('kitList');
    if (!el) return;
    el.innerHTML = KIT_LIST.map(k => `
        <div class="kit-item">
            <span class="emoji">${k.emoji}</span>
            <span>${k.name}</span>
        </div>
    `).join('');
}

/* ========================================
   实时路况 + 景点预约
   ======================================== */
export function renderTrafficAndBooking() {
    renderHighway();
    renderBookingList();
    updateTime();
    setInterval(updateTime, 60 * 1000);

    const btn = document.getElementById('queryTraffic');
    if (btn) btn.addEventListener('click', queryTraffic);
    queryTraffic(); // 初始渲染
}

function updateTime() {
    const el = document.getElementById('updateTime');
    if (!el) return;
    const now = new Date();
    el.textContent = ` · ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
}

function queryTraffic() {
    const from = document.getElementById('trafficFrom')?.value || '大理';
    const to = document.getElementById('trafficTo')?.value || '丽江';
    const result = document.getElementById('trafficResult');
    if (!result) return;

    // mock 数据
    const distance = Math.floor(150 + Math.random() * 40);
    const time = (distance / 80 + Math.random()).toFixed(1);
    const fee = Math.floor(distance * 0.5);

    result.innerHTML = `
        <div class="traffic-route-info">
            <div class="route-stat">
                <div class="route-stat-num">${distance}</div>
                <div class="route-stat-unit">公里</div>
            </div>
            <div class="route-stat">
                <div class="route-stat-num">${time}</div>
                <div class="route-stat-unit">小时</div>
            </div>
            <div class="route-stat">
                <div class="route-stat-num">¥${fee}</div>
                <div class="route-stat-unit">过路费</div>
            </div>
            <div class="route-stat">
                <div class="route-stat-num">2</div>
                <div class="route-stat-unit">服务区</div>
            </div>
        </div>
        <div class="traffic-level">
            <span class="level-dot"></span>
            <span><strong>${from}</strong> → <strong>${to}</strong>：整体通畅，建议 7:00 前出发，预计 ${(Number(time) + 0.3).toFixed(1)} 小时抵达。</span>
        </div>
    `;
    showToast(`🚗 已查询 ${from} → ${to} 路况`);
}

function renderHighway() {
    const el = document.getElementById('highwayStatus');
    if (!el) return;
    el.innerHTML = HIGHWAY_DATA.map(h => {
        const cls = h.status === 'good' ? '' : h.status === 'warning' ? 'warning' : 'danger';
        return `
            <div class="highway-item ${cls}">
                <span class="highway-name">${h.name}</span>
                <span class="highway-status-text">${h.text}</span>
            </div>
        `;
    }).join('');
}

function renderBookingList() {
    const el = document.getElementById('bookingList');
    if (!el) return;
    el.innerHTML = BOOKING_SPOTS.map(b => {
        const stDot = b.status === 'good' ? '' : b.status === 'tight' ? 'tight' : 'full';
        return `
            <div class="booking-item">
                <div class="booking-icon"><i class="${b.icon}"></i></div>
                <div class="booking-info">
                    <div class="booking-name">${b.name}</div>
                    <div class="booking-status">
                        <span class="booking-status-dot ${stDot}">●</span>
                        <span>${b.quota}</span>
                        <span>·</span>
                        <span>${b.time}</span>
                    </div>
                </div>
                <a class="booking-btn" data-name="${b.name}" ${b.status === 'full' ? 'aria-disabled="true"' : ''}>
                    ${b.status === 'full' ? '已满' : '立即预约'}
                </a>
            </div>
        `;
    }).join('');

    el.addEventListener('click', e => {
        const btn = e.target.closest('.booking-btn');
        if (!btn || btn.getAttribute('aria-disabled')) return;
        openBookingModal(btn.dataset.name);
    });
}

/* ========================================
   猫猫故事章节
   ======================================== */
export function renderStories() {
    const el = document.getElementById('storiesGrid');
    if (!el) return;
    el.innerHTML = STORY_DATA.map((s, i) => `
        <div class="story-chapter ${i % 2 ? 'reverse' : ''}">
            <div class="story-visual reveal-${i % 2 ? 'right' : 'left'}">
                <img src="${IMAGES[s.img]}" alt="${s.title}" loading="lazy">
            </div>
            <div class="story-text reveal-${i % 2 ? 'left' : 'right'}">
                <div class="story-chapter-num">${s.num}</div>
                <h3>${s.title}</h3>
                ${s.lines.map(l => `<p>${l}</p>`).join('')}
                <div class="story-quote">${s.quote}</div>
            </div>
        </div>
    `).join('');
}

/* ========================================
   互动小游戏：找猫爪
   ======================================== */
export function renderTreasureGame() {
    const el = document.getElementById('treasureGame');
    if (!el) return;

    const total = 24;
    const pawIdx = new Set();
    while (pawIdx.size < 5) {
        pawIdx.add(Math.floor(Math.random() * total));
    }

    el.innerHTML = `
        <h3>🎮 找猫爪小游戏</h3>
        <p>5 个猫爪藏在下面格子里，点击找到它们，看看你的运气如何～</p>
        <div class="treasure-grid">
            ${Array.from({ length: total }, (_, i) =>
                `<div class="treasure-cell" data-idx="${i}" data-paw="${pawIdx.has(i)}">?</div>`
            ).join('')}
        </div>
        <div class="treasure-score">已找到：<strong id="treasureFound">0</strong> / 5 个猫爪</div>
    `;

    let found = 0;
    const cells = el.querySelectorAll('.treasure-cell');
    const scoreEl = el.querySelector('#treasureFound');

    cells.forEach(cell => {
        cell.addEventListener('click', () => {
            if (cell.classList.contains('found') || cell.classList.contains('empty')) return;
            if (cell.dataset.paw === 'true') {
                cell.classList.add('found');
                cell.textContent = '🐾';
                found++;
                scoreEl.textContent = found;
                if (found === 5) {
                    showToast('🎉 恭喜找到所有猫爪！你就是今日锦鲤～');
                }
            } else {
                cell.classList.add('empty');
                cell.textContent = '·';
                cell.style.opacity = '0.3';
                cell.style.cursor = 'default';
            }
        });
    });
}

/* ========================================
   通用：IntersectionObserver
   ======================================== */
export function observeReveal(elements) {
    if (!elements || !elements.length) return;
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

    elements.forEach(el => observer.observe(el));
}

/* ========================================
   Toast
   ======================================== */
export function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('show'), 2800);
}

/* ========================================
   预约模态
   ======================================== */
export function openBookingModal(spotName, subtitle = '景点预约') {
    const modal = document.getElementById('bookingModal');
    if (!modal) return;
    document.getElementById('modalTitle').textContent = subtitle;
    document.getElementById('mSpot').value = spotName;
    const dateEl = document.getElementById('mDate');
    if (dateEl) {
        const today = new Date();
        dateEl.min = today.toISOString().split('T')[0];
        if (!dateEl.value) dateEl.value = today.toISOString().split('T')[0];
    }
    modal.classList.add('active');
}