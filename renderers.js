import {
    SITE_CONFIG,
    LAST_UPDATED,
    TRANSPARENT_PIXEL,
    SHORTCUTS_DATA,
    FOOTER_LINKS,
    ABOUT_STACK_DATA,
    GALLERY_DATA,
    POPUP_DATA,
    TECH_STACK_DATA,
    INTERESTS_DATA,
    IDOLS_DATA,
    CURRENT_OBSESSIONS_DATA,
    CHANGELOG_DATA,
    PROJECTS_DATA,
    BLOG_DATA,
    getProjectRecord,
    getReadMinutes,
    getLatestJournalPost,
    getCommandPaletteResults
} from './data.js';

const REVEAL_CLASS = 'opacity-0 translate-y-4 blur-[6px] transition-all duration-700 ease-out motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:blur-0';

const Icons = {
    home: `<i data-lucide="home" class="w-4 h-4"></i>`,
    projects: `<i data-lucide="grid" class="w-4 h-4"></i>`,
    blog: `<i data-lucide="book" class="w-4 h-4"></i>`,
    gallery: `<i data-lucide="image" class="w-4 h-4"></i>`,
    about: `<i data-lucide="user" class="w-4 h-4"></i>`,
    contact: `<i data-lucide="mail" class="w-4 h-4"></i>`
};

// --- MODAL COMPONENTS ---

const renderModal = (state) => {
    if (!state.activeModal) return '';

    let content = '';

    if (state.activeModal === 'photo_stack') {
        content = `
            <div class="space-y-6">
                <h3 class="text-2xl font-bold text-stone-900 dark:text-white">Snapshots</h3>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    ${ABOUT_STACK_DATA.map(src => `
                        <div class="rounded-2xl overflow-hidden shadow-sm">
                             <img src="${src}" class="w-full h-auto object-cover" alt="Snapshot">
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    } else if (state.activeModal === 'bio_stack') {
        content = `
            <div class="space-y-6">
                <h3 class="text-2xl font-bold text-stone-900 dark:text-white">The "Why"</h3>
                <div class="prose prose-stone dark:prose-invert">
                    <p>My journey isn't about being the smartest person in the room. It's about being the most curious.</p>
                    <ul class="list-disc pl-5 space-y-2">
                        <li><strong>Curiosity:</strong> I break things just to see how to fix them.</li>
                        <li><strong>Discipline:</strong> Whether it's coding or gym, consistency wins.</li>
                        <li><strong>Balance:</strong> Code needs Logic, Life needs Rhythm.</li>
                    </ul>
                    <p class="mt-4">Currently focused on:</p>
                    <div class="flex flex-wrap gap-2 mt-2">
                        <span class="px-3 py-1 bg-stone-100 dark:bg-stone-800 rounded-lg text-xs font-bold">D4 Teknik Energi</span>
                        <span class="px-3 py-1 bg-stone-100 dark:bg-stone-800 rounded-lg text-xs font-bold">Rust Lang</span>
                        <span class="px-3 py-1 bg-stone-100 dark:bg-stone-800 rounded-lg text-xs font-bold">System Architecture</span>
                    </div>
                </div>
            </div>
        `;
    } else if (state.activeModal === 'detail_popup' && state.modalData) {
        const data = state.modalData;
        content = `
            <div class="space-y-6">
                <div class="border-b border-stone-200 dark:border-stone-800 pb-4">
                    <h3 class="text-2xl font-bold text-stone-900 dark:text-white">${data.title}</h3>
                    <p class="text-stone-600 dark:text-stone-400 mt-2 text-sm leading-relaxed">${data.intro}</p>
                </div>
                <ul class="space-y-3">
                    ${data.points.map(point => `
                        <li class="flex items-start gap-3 text-sm text-stone-700 dark:text-stone-300">
                            <span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent-500 flex-shrink-0"></span>
                            <span>${point}</span>
                        </li>
                    `).join('')}
                </ul>
                <div class="mt-6 pt-6 border-t border-stone-200 dark:border-stone-800 text-center">
                    <p class="text-xs font-medium text-accent-600 dark:text-accent-400 uppercase tracking-widest">"${data.footer}"</p>
                </div>
            </div>
        `;
    } else if (state.activeModal === 'gallery_detail' && state.modalData) {
        const item = state.modalData;
        const isVideo = item.type === 'video';

        content = `
            <div class="space-y-6">
                <div class="rounded-2xl overflow-hidden shadow-md bg-stone-100 dark:bg-stone-800">
                    ${isVideo ? `
                        <video controls class="w-full h-auto max-h-[60vh] object-contain">
                            <source src="${item.videoSrc}" type="video/mp4">
                            Your browser does not support the video tag.
                        </video>
                    ` : `
                        <img src="${item.src}" alt="${item.alt}" class="w-full h-auto max-h-[60vh] object-contain">
                    `}
                </div>
                <div>
                    <h3 class="text-xl font-bold text-stone-900 dark:text-white mb-2">${item.caption}</h3>
                    <p class="text-stone-600 dark:text-stone-400 text-sm leading-relaxed">${item.desc}</p>
                </div>
            </div>
        `;
    } else if (state.activeModal === 'shortcuts_help') {
        content = `
            <div class="space-y-6">
                <div class="border-b border-stone-200 dark:border-stone-800 pb-4">
                    <p class="text-xs font-bold uppercase tracking-[0.22em] text-accent-600 dark:text-accent-400 mb-2">Keyboard Shortcuts</p>
                    <h3 class="text-2xl font-bold text-stone-900 dark:text-white">Move around the site faster.</h3>
                    <p class="text-sm text-stone-600 dark:text-stone-400 mt-2">Press these keys anytime when you're not typing in a field.</p>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    ${SHORTCUTS_DATA.map(shortcut => `
                        <div class="tahoe-glass-soft flex items-center justify-between rounded-2xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-900 px-4 py-3">
                            <span class="text-sm font-medium text-stone-700 dark:text-stone-300">${shortcut.label}</span>
                            <kbd class="tahoe-glass-pill min-w-[44px] text-center rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-950 px-3 py-1 text-xs font-bold text-stone-900 dark:text-white">${shortcut.key}</kbd>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    } else if (state.activeModal === 'command_palette') {
        const results = getCommandPaletteResults(state.commandSearchTerm);
        content = `
            <div class="space-y-5">
                <div class="border-b border-stone-200 dark:border-stone-800 pb-4">
                    <p class="text-xs font-bold uppercase tracking-[0.22em] text-accent-600 dark:text-accent-400 mb-2">Command Palette</p>
                    <h3 class="text-2xl font-bold text-stone-900 dark:text-white">Search across the whole site.</h3>
                </div>
                <div class="space-y-4">
                    <div class="tahoe-glass-input flex items-center gap-3 rounded-2xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-900 px-4 py-3">
                        <i data-lucide="search" class="w-4 h-4 text-stone-400"></i>
                        <input id="command-palette-input" type="text" value="${state.commandSearchTerm}" placeholder="Search pages, projects, posts, or changelog..." class="w-full bg-transparent outline-none text-sm text-stone-800 dark:text-stone-100 placeholder:text-stone-400 allow-select">
                        <span class="hidden md:inline-flex text-[10px] uppercase tracking-[0.18em] text-stone-400">Ctrl/Cmd + K</span>
                    </div>
                    <div class="space-y-2 max-h-[50vh] overflow-y-auto pr-1">
                        ${results.length > 0 ? results.map((item) => `
                            <button
                                type="button"
                                onclick="appStore.setModal(null); navigateTo('${item.route}')"
                                class="tahoe-glass-list-item w-full text-left rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 px-4 py-3 hover:border-accent-500/60 hover:bg-accent-50/70 dark:hover:bg-accent-900/10 transition-colors">
                                <div class="flex items-center justify-between gap-3">
                                    <div class="flex items-center gap-3 min-w-0">
                                        <span class="w-10 h-10 rounded-xl bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 flex items-center justify-center flex-shrink-0">
                                            <i data-lucide="${item.icon}" class="w-4 h-4"></i>
                                        </span>
                                        <div class="min-w-0">
                                            <p class="text-sm font-bold text-stone-900 dark:text-white truncate">${item.title}</p>
                                            <p class="text-xs text-stone-500 dark:text-stone-400 truncate">${item.subtitle}</p>
                                        </div>
                                    </div>
                                    <span class="text-[10px] uppercase tracking-[0.18em] text-stone-400 flex-shrink-0">${item.type}</span>
                                </div>
                            </button>
                        `).join('') : `
                            <div class="tahoe-glass-soft rounded-2xl border border-dashed border-stone-300 dark:border-stone-700 px-4 py-10 text-center bg-stone-50 dark:bg-stone-900/40">
                                <p class="text-sm font-medium text-stone-600 dark:text-stone-300">Nothing matched that search.</p>
                                <p class="text-xs text-stone-400 mt-2">Try a page name, project title, topic, or month.</p>
                            </div>
                        `}
                    </div>
                </div>
            </div>
        `;
    }

    return `
        <div class="fixed inset-0 z-[100] flex items-end md:items-center justify-center p-0 md:p-4">
            <div class="absolute inset-0 bg-stone-900/80 backdrop-blur-md transition-opacity modal-backdrop" onclick="appStore.setModal(null)"></div>
            <div class="tahoe-glass-modal relative w-full max-w-3xl bg-white dark:bg-stone-950 shadow-2xl p-6 md:p-8 max-h-[92vh] overflow-y-auto border border-stone-200 dark:border-stone-800 modal-panel rounded-t-[2rem] rounded-b-none md:rounded-[2rem]" data-lenis-prevent>
                <button onclick="appStore.setModal(null)" class="tahoe-glass-pill absolute top-4 right-4 p-2 bg-stone-100 dark:bg-stone-800 rounded-full text-stone-500 hover:text-stone-900 dark:hover:text-white transition-colors z-10">
                    <i data-lucide="x" class="w-5 h-5"></i>
                </button>
                ${content}
            </div>
        </div>
    `;
};

let visitorCount = null;
let cleanupPageEffects = null;

window.__setPageCleanup = (cleanup) => {
    cleanupPageEffects = cleanup;
};

const cleanupTransientEffects = () => {
    if (typeof cleanupPageEffects === 'function') {
        cleanupPageEffects();
    }
    cleanupPageEffects = null;

    const progressBar = document.getElementById('reading-progress-bar');
    if (progressBar) progressBar.remove();
};

const runInlineScripts = (container) => {
    container.querySelectorAll('script').forEach((oldScript) => {
        const script = document.createElement('script');
        Array.from(oldScript.attributes).forEach((attr) => script.setAttribute(attr.name, attr.value));
        script.textContent = oldScript.textContent;
        oldScript.replaceWith(script);
    });
};

const updateVisitorCounter = () => {
    const counterNode = document.getElementById('visitor-counter');
    if (!counterNode || visitorCount === null) return;

    counterNode.innerHTML = `&#10022; visitor #${visitorCount.toLocaleString()}`;
    counterNode.classList.remove('hidden');
    counterNode.classList.add('inline-flex');
};

const initCustomCursor = () => {
    if (cursorInitialized) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const cursorDot = document.getElementById('cursor-dot');
    const cursorRing = document.getElementById('cursor-ring');
    if (!cursorDot || !cursorRing) return;

    cursorInitialized = true;

    const moveCursor = (event) => {
        const x = event.clientX;
        const y = event.clientY;
        cursorDot.style.transform = `translate(${x}px, ${y}px)`;
        cursorRing.style.transform = `translate(${x}px, ${y}px)`;
    };

    const setHoverState = (isHovering) => {
        document.documentElement.classList.toggle('cursor-hovering', isHovering);
    };

    window.addEventListener('pointermove', moveCursor);
    window.addEventListener('pointerdown', () => document.documentElement.classList.add('cursor-pressed'));
    window.addEventListener('pointerup', () => document.documentElement.classList.remove('cursor-pressed'));
    document.addEventListener('pointerover', (event) => {
        const hoverTarget = event.target.closest('a, button, input, textarea, [role="button"], label');
        setHoverState(Boolean(hoverTarget));
    });
    document.addEventListener('pointerleave', () => {
        document.documentElement.classList.remove('cursor-hovering', 'cursor-pressed');
    });
};

const SOCIAL_SVGS = {
    instagram: `
        <svg viewBox="0 0 24 24" aria-hidden="true" class="w-4 h-4 fill-current">
            <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5zm8.95 1.35a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2zM12 6.85A5.15 5.15 0 1 1 6.85 12 5.16 5.16 0 0 1 12 6.85zm0 1.8A3.35 3.35 0 1 0 15.35 12 3.35 3.35 0 0 0 12 8.65z"/>
        </svg>
    `,
    github: `
        <svg viewBox="0 0 24 24" aria-hidden="true" class="w-4 h-4 fill-current">
            <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2.17c-3.2.7-3.88-1.35-3.88-1.35-.53-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.18 1.77 1.18 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.27 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a11.03 11.03 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.73.81 1.18 1.83 1.18 3.08 0 4.41-2.68 5.38-5.24 5.66.41.35.78 1.04.78 2.1v3.12c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/>
        </svg>
    `,
    gmail: `
        <svg viewBox="0 0 24 24" aria-hidden="true" class="w-4 h-4 fill-current">
            <path d="M1.5 5.25A2.25 2.25 0 0 1 3.75 3h16.5A2.25 2.25 0 0 1 22.5 5.25v13.5A2.25 2.25 0 0 1 20.25 21H3.75A2.25 2.25 0 0 1 1.5 18.75V5.25zm2.37-.45L12 11.02l8.13-6.22H3.87zm16.83 2.27-8.05 6.16a1.1 1.1 0 0 1-1.34 0L3.3 7.07v11.68c0 .25.2.45.45.45h16.5c.25 0 .45-.2.45-.45V7.07z"/>
        </svg>
    `
};

const renderIntro = () => `
    <div class="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-stone-950 text-white transition-opacity duration-500" id="intro-screen">
        <div class="space-y-6 text-center w-64">
            <h1 class="text-3xl font-bold tracking-tight animate-[fadeIn_0.4s_ease-out]">Rahmad Sains</h1>
            <div class="h-[3px] w-full bg-stone-800 rounded-full overflow-hidden">
                <div class="h-full bg-[#ff8c42] w-0 animate-[fillProgress_1.5s_ease-in-out_forwards]"></div>
            </div>
        </div>
        <style>
            @keyframes fillProgress {
                0% { width: 0%; }
                100% { width: 100%; }
            }

            @keyframes fadeIn {
                from {
                    opacity: 0;
                    transform: translateY(16px) scale(0.98);
                }
                to {
                    opacity: 1;
                    transform: translateY(0) scale(1);
                }
            }
        </style>
    </div>
`;

const getNavbarHTML = (state) => {
    const navLinks = Object.keys(Icons).map(key => {
        const isActive = state.activeTab === key;
        return `
            <button onclick="navigateTo('${key}')" 
                aria-label="Navigate to ${key}"
                class="active:scale-95 flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 relative group focus:outline-none focus:ring-2 focus:ring-accent-500 ${isActive ? 'text-accent-600 dark:text-accent-500 font-bold bg-stone-100 dark:bg-stone-800' : 'text-stone-500 hover:text-stone-900 dark:hover:text-stone-200 hover:bg-stone-50 dark:hover:bg-stone-800/50'}">
                ${Icons[key]} <span class="capitalize">${key}</span>
            </button>
        `;
    }).join('');
    
    const paddingClass = 'py-4'; 
    const bgClass = 'bg-transparent';

    return `
        <div class="w-full px-4 md:px-6 transition-all duration-300 ${paddingClass} ${bgClass}">
            <div class="tahoe-glass-shell w-full max-w-[calc(100vw-2rem)] md:max-w-7xl mx-auto flex justify-between items-center relative px-4 md:px-5 py-3">
                <div class="flex items-center gap-3 justify-start cursor-pointer group active:scale-95 transition-transform" onclick="navigateTo('home')">
                    <div class="w-9 h-9 overflow-hidden rounded-full border border-stone-200 dark:border-stone-800 group-hover:border-accent-500 transition-colors">
                        <div class="w-full h-full bg-stone-200 dark:bg-stone-800 flex items-center justify-center text-xs font-bold text-stone-700 dark:text-stone-300">RS</div> 
                    </div>
                    <span class="font-bold text-lg text-stone-900 dark:text-stone-100 tracking-tight">Rahmad<span class="text-stone-400">Sains</span></span>
                </div>
                <div class="hidden md:flex justify-center absolute left-1/2 -translate-x-1/2">
                    <div class="flex items-center bg-white/60 dark:bg-stone-900/55 px-1.5 py-1.5 rounded-full border border-white/60 dark:border-white/10 shadow-sm gap-1 backdrop-blur-xl">${navLinks}</div>
                </div>
                <div class="flex items-center justify-end gap-3">
                    <button onclick="openCommandPalette()" class="active:scale-95 hidden sm:inline-flex items-center gap-2 px-3 py-2 rounded-full bg-white/60 dark:bg-stone-900/55 border border-white/60 dark:border-white/10 text-stone-500 dark:text-stone-400 hover:border-accent-300 dark:hover:border-accent-700 transition-all shadow-sm backdrop-blur-xl focus:outline-none focus:ring-2 focus:ring-accent-500">
                        <i data-lucide="search" class="w-4 h-4"></i>
                        <span class="text-xs font-medium hidden md:inline">Search</span>
                    </button>
                    <button onclick="appStore.toggleTheme()" class="active:scale-95 p-2 rounded-full bg-white/60 dark:bg-stone-900/55 border border-white/60 dark:border-white/10 hover:border-accent-300 dark:hover:border-accent-700 text-stone-500 dark:text-stone-400 transition-all shadow-sm backdrop-blur-xl focus:outline-none focus:ring-2 focus:ring-accent-500"><i data-lucide="${state.theme === 'dark' ? 'sun' : 'moon'}" class="w-4 h-4"></i></button>
                    <button class="md:hidden active:scale-95 text-stone-600 dark:text-stone-300 p-2" onclick="appStore.toggleMobileMenu()"><i data-lucide="${state.mobileMenuOpen ? 'x' : 'menu'}" class="w-6 h-6"></i></button>
                </div>
            </div>
        </div>
    `;
};

const getMobileMenuHTML = (state) => {
    if (!state.mobileMenuOpen) return '';
    return `
        <div class="fixed inset-0 z-[999] bg-stone-50 dark:bg-stone-950 flex flex-col items-center justify-center animate-fade-in md:hidden touch-none" onclick="appStore.toggleMobileMenu()">
            <button class="absolute top-6 right-6 p-4 text-stone-600 dark:text-stone-300" onclick="event.stopPropagation(); appStore.toggleMobileMenu()"><i data-lucide="x" class="w-8 h-8"></i></button>
            <div class="flex flex-col gap-6 text-center" onclick="event.stopPropagation()">
                ${Object.keys(Icons).map(key => `<button onclick="navigateTo('${key}')" class="text-3xl font-bold text-stone-900 dark:text-white capitalize hover:text-accent-500 transition-colors">${key}</button>`).join('')}
            </div>
            <div class="mt-12 text-sm text-stone-500 font-medium">${SITE_CONFIG.status.label} <span class="ml-2 ${SITE_CONFIG.status.state === 'holiday' ? 'text-green-500' : 'text-red-500'}">●</span></div>
        </div>
    `;
};

const renderBackToTop = (state) => {
    if (!state.showBackToTop) return '';

    return `
        <button
            type="button"
            onclick="window.lenis ? window.lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: 'smooth' })"
            aria-label="Back to top"
            class="tahoe-glass-float back-to-top-button active:scale-95 fixed right-4 md:right-8 z-40 w-12 h-12 rounded-full border border-stone-200 dark:border-stone-800 bg-stone-50/95 dark:bg-stone-900/90 text-stone-700 dark:text-stone-200 shadow-lg backdrop-blur-md flex items-center justify-center hover:border-accent-500 hover:text-accent-600 transition-all animate-fade-up">
            <i data-lucide="arrow-up" class="w-5 h-5"></i>
        </button>
    `;
};

const renderTechStack = () => `
    <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8">
        ${TECH_STACK_DATA.map(item => `
            <div class="tahoe-glass-card bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-xl p-3 shadow-sm hover:border-accent-500/50 transition-colors cursor-pointer active:scale-95" 
                title="${item.fact || ''}"
                onclick="${item.popupId ? `appStore.setModal('detail_popup', POPUP_DATA.setup_and_gear['${item.popupId}'])` : ''}">
                <span class="block text-[10px] text-stone-400 font-bold uppercase tracking-wider mb-1">${item.label}</span>
                <span class="block text-xs font-medium text-stone-800 dark:text-stone-200 truncate">${item.value}</span>
            </div>
        `).join('')}
    </div>
`;

const renderObsessionsSpotlight = () => `
    <section class="${REVEAL_CLASS} reveal-node" style="transition-delay: 180ms">
        <div class="flex flex-col items-center mb-8">
            <h2 class="text-xs font-bold text-stone-400 uppercase tracking-widest text-center mb-2">Current Obsessions</h2>
            <div class="w-8 h-0.5 bg-accent-500 rounded-full mb-4"></div>
            <p class="text-sm text-stone-500 dark:text-stone-400 text-center max-w-xl">A few things currently taking up more space in my head than they probably should.</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${CURRENT_OBSESSIONS_DATA.map((item, idx) => `
                <div class="tahoe-glass-card rounded-3xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5 shadow-sm hover:border-accent-500/50 transition-colors ${REVEAL_CLASS} reveal-node" style="transition-delay: ${220 + (idx * 50)}ms">
                    <div class="flex items-center gap-3 mb-3">
                        <div class="w-11 h-11 rounded-2xl bg-accent-50 dark:bg-accent-900/20 text-accent-600 dark:text-accent-400 flex items-center justify-center">
                            <i data-lucide="${item.icon}" class="w-5 h-5"></i>
                        </div>
                        <div>
                            <p class="text-xs uppercase tracking-[0.18em] text-stone-400">${item.label}</p>
                            <h3 class="text-lg font-bold text-stone-900 dark:text-white">${item.title}</h3>
                        </div>
                    </div>
                    <p class="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">${item.desc}</p>
                </div>
            `).join('')}
        </div>
    </section>
`;

const renderChangelogTimeline = () => `
    <div class="border-t border-stone-200 dark:border-stone-800 pt-8 ${REVEAL_CLASS} reveal-node">
        <div class="mb-8">
            <h3 class="text-sm font-bold text-stone-900 dark:text-white uppercase tracking-widest text-left mb-2">Site Story</h3>
            <p class="text-sm text-stone-500 dark:text-stone-400">A small timeline of how this site slowly became something I actually cared about.</p>
        </div>
        <div class="space-y-5">
            ${CHANGELOG_DATA.map((entry, idx) => `
                <div class="relative pl-8 ${REVEAL_CLASS} reveal-node" style="transition-delay: ${idx * 80}ms">
                    <span class="absolute left-0 top-1.5 w-3 h-3 rounded-full bg-accent-500 ring-4 ring-accent-100 dark:ring-accent-900/30"></span>
                    <span class="absolute left-[5px] top-5 bottom-[-24px] w-px bg-stone-200 dark:bg-stone-800 ${idx === CHANGELOG_DATA.length - 1 ? 'hidden' : ''}"></span>
                    <p class="text-[11px] font-bold uppercase tracking-[0.18em] text-accent-600 dark:text-accent-400 mb-1">${entry.date}</p>
                    <h4 class="text-base font-bold text-stone-900 dark:text-white mb-1">${entry.title}</h4>
                    <p class="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">${entry.desc}</p>
                </div>
            `).join('')}
        </div>
    </div>
`;

const renderProjectDetail = (id) => {
    const project = getProjectRecord(id);
    if (!project) { setTimeout(() => navigateTo('projects'), 0); return ''; }

    const isPlaceholder = project.link === "#" || project.image === "";
    const screenshots = project.screenshots && project.screenshots.length > 0
        ? project.screenshots
        : [{ src: project.image || TRANSPARENT_PIXEL, caption: "No screenshots available yet." }];

    return `
        <div class="max-w-4xl mx-auto py-12 px-6 md:px-8 animate-fade-up">
            <button onclick="navigateTo('projects')" class="active:scale-95 touch-target flex items-center gap-2 text-sm text-stone-500 hover:text-stone-900 dark:hover:text-stone-200 mb-8 transition-colors">
                <i data-lucide="arrow-left" class="w-4 h-4"></i> Back to Projects
            </button>
            <div class="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 items-start">
                <div class="space-y-6">
                    <div class="tahoe-glass-card rounded-[2rem] overflow-hidden border border-stone-200 dark:border-stone-800 bg-stone-100 dark:bg-stone-900 shadow-sm">
                        ${isPlaceholder ? `
                            <div class="aspect-[16/10] relative bg-gradient-to-br from-stone-200 via-stone-100 to-stone-300 dark:from-stone-800 dark:via-stone-900 dark:to-stone-700">
                                <div class="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(249,115,22,0.18),_transparent_45%),radial-gradient(circle_at_bottom_right,_rgba(120,113,108,0.22),_transparent_40%)]"></div>
                                <div class="absolute inset-0 flex items-center justify-center">
                                    <div class="px-4 py-2 rounded-full border border-dashed border-stone-400/70 dark:border-stone-600/80 bg-white/60 dark:bg-stone-950/40 backdrop-blur text-xs font-bold uppercase tracking-[0.25em] text-stone-600 dark:text-stone-300">Coming Soon</div>
                                </div>
                            </div>
                        ` : `
                            <div class="relative">
                                <div class="overflow-hidden">
                                    <div id="project-carousel-track" class="flex transition-transform duration-500 ease-out">
                                        ${screenshots.map((shot) => `
                                            <div class="min-w-full">
                                                <img src="${shot.src}" alt="${shot.caption}" class="w-full aspect-[16/10] object-cover">
                                            </div>
                                        `).join('')}
                                    </div>
                                </div>
                                ${screenshots.length > 1 ? `
                                    <button id="project-carousel-prev" type="button" class="tahoe-glass-float absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-stone-950/70 text-white backdrop-blur flex items-center justify-center hover:bg-stone-950/85 transition-colors">
                                        <i data-lucide="chevron-left" class="w-5 h-5"></i>
                                    </button>
                                    <button id="project-carousel-next" type="button" class="tahoe-glass-float absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-stone-950/70 text-white backdrop-blur flex items-center justify-center hover:bg-stone-950/85 transition-colors">
                                        <i data-lucide="chevron-right" class="w-5 h-5"></i>
                                    </button>
                                ` : ''}
                            </div>
                        `}
                    </div>
                    <div class="tahoe-glass-card rounded-3xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5 shadow-sm">
                        <div class="flex items-center justify-between gap-3 mb-4">
                            <h3 class="text-lg font-bold text-stone-900 dark:text-white">Screenshots</h3>
                            <span id="project-carousel-counter" class="text-xs text-stone-400">1 / ${screenshots.length}</span>
                        </div>
                        <div class="flex flex-wrap gap-2">
                            ${screenshots.map((shot, index) => `
                                <button type="button" data-project-slide="${index}" class="tahoe-glass-pill project-slide-thumb active:scale-95 px-3 py-2 rounded-full border border-stone-200 dark:border-stone-700 text-xs font-medium text-stone-600 dark:text-stone-300 hover:border-accent-500 hover:text-accent-600 transition-colors ${index === 0 ? 'border-accent-500 text-accent-600 dark:text-accent-400' : ''}">
                                    ${shot.caption}
                                </button>
                            `).join('')}
                        </div>
                    </div>
                    <div class="tahoe-glass-card rounded-3xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 shadow-sm">
                        <h3 class="text-lg font-bold text-stone-900 dark:text-white mb-3">What this project taught me</h3>
                        <p class="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">${project.outcome}</p>
                    </div>
                </div>
                <div class="space-y-6">
                    <div class="tahoe-glass-card rounded-3xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 shadow-sm">
                        <div class="flex flex-wrap items-center gap-2 mb-4">
                            <span class="px-3 py-1 rounded-full bg-accent-50 dark:bg-accent-900/20 text-accent-700 dark:text-accent-400 text-[10px] font-bold uppercase tracking-[0.18em]">${project.category}</span>
                            <span class="tahoe-glass-pill px-3 py-1 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 text-[10px] font-bold uppercase tracking-[0.18em]">${project.status}</span>
                            <span class="tahoe-glass-pill px-3 py-1 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-500 dark:text-stone-400 text-[10px] font-bold uppercase tracking-[0.18em]">${project.year}</span>
                        </div>
                        <h1 class="text-3xl md:text-4xl font-bold text-stone-900 dark:text-white mb-3">${project.title}</h1>
                        <p class="text-stone-600 dark:text-stone-400 leading-relaxed mb-6">${project.desc}</p>
                        <div class="flex flex-wrap gap-3">
                            ${isPlaceholder
                                ? `<button type="button" disabled class="px-5 py-3 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-500 dark:text-stone-400 text-sm font-bold cursor-not-allowed opacity-60">Visit Site</button>`
                                : `<a href="${project.link}" target="_blank" rel="noopener noreferrer" class="active:scale-95 px-5 py-3 rounded-full bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 text-sm font-bold hover:bg-accent-500 hover:text-white transition-colors">Visit Site</a>`
                            }
                        </div>
                    </div>
                    <div class="tahoe-glass-card rounded-3xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 shadow-sm">
                        <h3 class="text-sm font-bold uppercase tracking-[0.18em] text-stone-400 mb-4">Stack</h3>
                        <div class="flex flex-wrap gap-2">
                            ${project.stack.map((item) => `<span class="tahoe-glass-pill px-3 py-1 rounded-full bg-stone-100 dark:bg-stone-800 text-xs font-medium text-stone-700 dark:text-stone-300">${item}</span>`).join('')}
                        </div>
                    </div>
                    <div class="tahoe-glass-card rounded-3xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 shadow-sm">
                        <h3 class="text-lg font-bold text-stone-900 dark:text-white mb-3">Challenge</h3>
                        <p class="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">${project.challenge}</p>
                    </div>
                    <div class="tahoe-glass-card rounded-3xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 shadow-sm">
                        <h3 class="text-lg font-bold text-stone-900 dark:text-white mb-4">Highlights</h3>
                        <ul class="space-y-3">
                            ${project.highlights.map((item) => `
                                <li class="flex items-start gap-3 text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                                    <span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent-500 flex-shrink-0"></span>
                                    <span>${item}</span>
                                </li>
                            `).join('')}
                        </ul>
                    </div>
                    <div class="tahoe-glass-card rounded-3xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 shadow-sm">
                        <h3 class="text-lg font-bold text-stone-900 dark:text-white mb-4">Project Changelog</h3>
                        <div class="space-y-4">
                            ${project.changelog.map((entry, index) => `
                                <div class="relative pl-7">
                                    <span class="absolute left-0 top-1.5 w-2.5 h-2.5 rounded-full bg-accent-500 ring-4 ring-accent-100 dark:ring-accent-900/30"></span>
                                    <span class="absolute left-[4px] top-4 bottom-[-18px] w-px bg-stone-200 dark:bg-stone-800 ${index === project.changelog.length - 1 ? 'hidden' : ''}"></span>
                                    <p class="text-[11px] font-bold uppercase tracking-[0.18em] text-accent-600 dark:text-accent-400 mb-1">${entry.date}</p>
                                    <p class="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">${entry.note}</p>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
            <script>
                (() => {
                    const track = document.getElementById('project-carousel-track');
                    const prevButton = document.getElementById('project-carousel-prev');
                    const nextButton = document.getElementById('project-carousel-next');
                    const counter = document.getElementById('project-carousel-counter');
                    const thumbs = Array.from(document.querySelectorAll('.project-slide-thumb'));
                    if (!track || !window.__setPageCleanup) return;

                    let currentIndex = 0;
                    const total = ${screenshots.length};

                    const updateCarousel = () => {
                        track.style.transform = 'translateX(-' + (currentIndex * 100) + '%)';
                        if (counter) counter.textContent = (currentIndex + 1) + ' / ' + total;
                        thumbs.forEach((thumb, index) => {
                            if (index === currentIndex) {
                                thumb.classList.add('border-accent-500', 'text-accent-600', 'dark:text-accent-400');
                            } else {
                                thumb.classList.remove('border-accent-500', 'text-accent-600', 'dark:text-accent-400');
                            }
                        });
                    };

                    const goToSlide = (index) => {
                        currentIndex = (index + total) % total;
                        updateCarousel();
                    };

                    const handlePrev = () => goToSlide(currentIndex - 1);
                    const handleNext = () => goToSlide(currentIndex + 1);

                    if (prevButton) prevButton.addEventListener('click', handlePrev);
                    if (nextButton) nextButton.addEventListener('click', handleNext);
                    thumbs.forEach((thumb, index) => thumb.addEventListener('click', () => goToSlide(index)));
                    updateCarousel();

                    window.__setPageCleanup(() => {
                        if (prevButton) prevButton.removeEventListener('click', handlePrev);
                        if (nextButton) nextButton.removeEventListener('click', handleNext);
                    });
                })();
            </script>
        </div>
    `;
};

const renderHome = (state) => {
    const latestPost = getLatestJournalPost();
    return `
    <div id="hero-section" class="max-w-4xl mx-auto space-y-20 py-20 px-6 md:px-8">
        <section class="flex flex-col gap-6 text-center items-center z-10 relative ${REVEAL_CLASS} reveal-node">
            <div onclick="appStore.triggerEasterEgg()" class="cursor-pointer group select-none">
                <h1 class="text-5xl md:text-7xl font-bold leading-tight text-stone-900 dark:text-stone-100 tracking-tight transition-transform group-active:scale-95">
                    Hi, I'm <span class="text-accent-600 dark:text-accent-500 relative inline-block">Rahmad Sains <svg class="absolute w-full h-3 -bottom-1 left-0 text-accent-200 dark:text-accent-800 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0 5 Q 50 10 100 5" stroke="currentColor" stroke-width="8" fill="none" /></svg></span>.
                </h1>
                <p class="h-6 text-sm font-medium text-accent-600 dark:text-accent-400 mt-2 transition-opacity duration-300 ${state.easterEggRevealed ? 'opacity-100' : 'opacity-0'}">"${SITE_CONFIG.quote}"</p>
            </div>
            <p class="text-lg md:text-xl text-stone-600 dark:text-stone-300 font-medium italic font-serif">"I write and build to understand, not to impress."</p>
            <p class="text-base text-stone-500 dark:text-stone-400 max-w-lg leading-relaxed font-light">A D4 Energy Engineering student at Politeknik Negeri Sriwijaya, learning on the web one <code class="bg-stone-200 dark:bg-stone-800 px-1 py-0.5 rounded text-sm font-mono text-stone-700 dark:text-stone-300">&lt;div&gt;</code> at a time.</p>
            <div class="flex flex-wrap gap-4 mt-6 justify-center">
                <button onclick="navigateTo('projects')" class="active:scale-95 touch-target px-6 py-3 bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 font-bold rounded-full hover:bg-accent-600 dark:hover:bg-accent-500 hover:text-white dark:hover:text-white transition-all shadow-md hover:shadow-lg hover:-translate-y-1">See My Work</button>
                <a href="https://instagram.com/${SITE_CONFIG.social.instagram}" target="_blank" rel="noopener noreferrer" class="tahoe-glass-pill active:scale-95 touch-target px-6 py-3 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 font-bold rounded-full hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors">Say Hello</a>
            </div>
        </section>
        
        <section class="${REVEAL_CLASS} reveal-node" style="transition-delay: 120ms">
            <div class="tahoe-glass-soft mb-12 p-6 border border-stone-200 dark:border-stone-800 rounded-2xl bg-stone-100/50 dark:bg-stone-900/50 text-center md:text-left flex flex-col md:flex-row items-center gap-4">
                <div class="p-3 bg-accent-100 dark:bg-accent-900/30 rounded-xl text-accent-600 dark:text-accent-400"><i data-lucide="zap" class="w-6 h-6"></i></div>
                <div><h3 class="text-sm font-bold text-stone-900 dark:text-white mb-1">Currently Experimenting With</h3><p class="text-sm text-stone-600 dark:text-stone-400">Trying to build a custom mechanical keyboard firmware using Rust. It's... challenging.</p></div>
            </div>
            <div class="mb-16"><div class="flex items-center justify-center gap-4 mb-6"><div class="h-px bg-stone-200 dark:bg-stone-800 flex-1"></div><h2 class="text-xs font-bold text-stone-400 uppercase tracking-widest">Setup & Gear</h2><div class="h-px bg-stone-200 dark:bg-stone-800 flex-1"></div></div>${renderTechStack()}</div>
            <div class="flex flex-col items-center mb-8"><h2 class="text-xs font-bold text-stone-400 uppercase tracking-widest text-center mb-2">Obsessions & Interests</h2><div class="w-8 h-0.5 bg-accent-500 rounded-full mb-8"></div></div>
            <div class="flex flex-wrap justify-center gap-4">
                ${INTERESTS_DATA.map(item => `
                    <div title="${item.fact || ''}" class="tahoe-glass-pill hover-rotate-random flex items-center gap-2 px-5 py-3 bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-sm hover:border-accent-400 hover:shadow-md transition-all cursor-pointer" 
                         style="--rotation: ${item.rotation}"
                         onclick="${item.popupId ? `appStore.setModal('detail_popup', POPUP_DATA.obsessions_and_interests['${item.popupId}'])` : ''}">
                        <i data-lucide="${item.icon}" class="w-5 h-5 text-stone-400"></i>
                        <div><span class="block text-sm font-bold text-stone-800 dark:text-stone-200">${item.label}</span><span class="block text-[10px] text-stone-500 uppercase tracking-wider">${item.desc}</span></div>
                    </div>
                `).join('')}
            </div>
        </section>
        <section class="${REVEAL_CLASS} reveal-node" style="transition-delay: 160ms">
            <div class="tahoe-glass-card rounded-[2rem] border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 md:p-8 shadow-sm">
                <div class="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                    <div class="max-w-xl">
                        <p class="text-xs font-bold uppercase tracking-[0.22em] text-accent-600 dark:text-accent-400 mb-3">Latest Journal</p>
                        <h2 class="text-2xl md:text-3xl font-bold text-stone-900 dark:text-white mb-3">${latestPost.title}</h2>
                        <p class="text-sm text-stone-500 dark:text-stone-400 mb-4">${latestPost.excerpt}</p>
                        <div class="flex flex-wrap items-center gap-3 text-xs text-stone-400">
                            <span>${latestPost.date}</span>
                            <span>&middot;</span>
                            <span>${latestPost.category}</span>
                            <span>&middot;</span>
                            <span>${latestPost.readTime} read</span>
                        </div>
                    </div>
                    <button onclick="navigateTo('blog/${latestPost.id}')" class="tahoe-glass-pill active:scale-95 px-5 py-3 rounded-full border border-stone-300 dark:border-stone-700 text-sm font-medium text-stone-600 dark:text-stone-300 hover:border-accent-500 hover:text-accent-600 transition-colors">Read Latest Entry &rarr;</button>
                </div>
            </div>
        </section>
        ${renderObsessionsSpotlight()}
    </div>
`;
};

const renderProjects = (state) => {
    const projectRecords = PROJECTS_DATA.map((project) => getProjectRecord(project.id));
    const stackFilters = ['All', ...new Set(projectRecords.flatMap((project) => project.stack))];
    const visibleProjects = projectRecords.filter((project) => state.projectFilter === 'All' || project.stack.includes(state.projectFilter));

    return `
    <div class="max-w-5xl mx-auto py-12 px-6 md:px-8">
        <div class="mb-12 text-left ${REVEAL_CLASS} reveal-node">
            <h2 class="text-3xl font-bold mb-3 text-stone-900 dark:text-stone-100">Projects</h2>
            <div class="w-10 h-0.5 bg-accent-500 rounded-full mb-4"></div>
            <p class="text-stone-500 dark:text-stone-400">Code I wrote between lectures, labs, and late-night curiosity.</p>
            <div class="mt-6">
                <p class="text-[11px] font-bold uppercase tracking-[0.18em] text-stone-400 mb-3">Filter by stack</p>
                <div class="flex flex-wrap gap-2">
                    ${stackFilters.map((stack) => `
                        <button data-project-filter="${stack}" class="project-filter-btn active:scale-95 px-3 py-2 rounded-full text-xs font-medium transition-colors border ${state.projectFilter === stack ? 'bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 border-transparent' : 'border-stone-200 dark:border-stone-800 text-stone-500 hover:border-accent-500 hover:text-accent-600'}">${stack}</button>
                    `).join('')}
                </div>
            </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            ${visibleProjects.map((project, idx) => {
                const isPlaceholder = project.link === "#" || project.image === "";
                const cardClass = isPlaceholder
                    ? 'bg-stone-50/80 dark:bg-stone-900/60 border-stone-200/80 dark:border-stone-800/80 opacity-85'
                    : 'bg-white dark:bg-stone-900 border-stone-200 dark:border-stone-800 hover:border-accent-500/50 hover:shadow-xl hover:-translate-y-1';
                const imageMarkup = isPlaceholder
                    ? `<div class="h-48 overflow-hidden rounded-xl mb-6 relative bg-gradient-to-br from-stone-200 via-stone-100 to-stone-300 dark:from-stone-800 dark:via-stone-900 dark:to-stone-700">
                            <div class="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(249,115,22,0.18),_transparent_45%),radial-gradient(circle_at_bottom_right,_rgba(120,113,108,0.22),_transparent_40%)]"></div>
                            <div class="absolute inset-0 flex items-center justify-center">
                                <div class="px-4 py-2 rounded-full border border-dashed border-stone-400/70 dark:border-stone-600/80 bg-white/60 dark:bg-stone-950/40 backdrop-blur text-xs font-bold uppercase tracking-[0.25em] text-stone-600 dark:text-stone-300">Coming Soon</div>
                            </div>
                            <div class="absolute top-3 right-3 px-3 py-1 bg-stone-900/70 backdrop-blur text-white text-[10px] font-bold rounded-full uppercase tracking-wider">${project.status}</div>
                        </div>`
                    : `<div class="h-48 overflow-hidden rounded-xl mb-6 bg-stone-100 dark:bg-stone-800 relative">
                            <img src="${TRANSPARENT_PIXEL}" data-src="${project.image}" alt="${project.title}" class="lazy-media w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 transform opacity-0 blur-[10px] scale-[0.985] group-hover:scale-105" loading="lazy" decoding="async">
                            <div class="absolute top-3 right-3 px-3 py-1 bg-stone-900/80 backdrop-blur text-white text-[10px] font-bold rounded-full uppercase tracking-wider">${project.status}</div>
                        </div>`;
                const actionMarkup = `
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                        <button onclick="navigateTo('projects/${project.id}')" class="active:scale-95 touch-target w-full py-3 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-700 dark:text-stone-200 text-sm font-bold flex items-center justify-center gap-2 hover:border-accent-500 hover:text-accent-600 transition-colors">
                            View Details <i data-lucide="arrow-right" class="w-4 h-4"></i>
                        </button>
                        ${isPlaceholder
                            ? `<button type="button" disabled class="touch-target w-full py-3 bg-stone-100 dark:bg-stone-800 rounded-xl text-stone-900 dark:text-white text-sm font-bold flex items-center justify-center gap-2 cursor-not-allowed opacity-50">Visit Site <i data-lucide="lock" class="w-4 h-4"></i></button>`
                            : `<a href="${project.link}" target="_blank" rel="noopener noreferrer" class="active:scale-95 touch-target w-full py-3 bg-stone-100 dark:bg-stone-800 rounded-xl text-stone-900 dark:text-white text-sm font-bold flex items-center justify-center gap-2 group-hover:bg-accent-500 group-hover:text-white transition-all">Visit Site <i data-lucide="arrow-up-right" class="w-4 h-4"></i></a>`
                        }
                    </div>
                `;
                return `
                    <div class="tahoe-glass-card rounded-3xl p-7 border transition-all shadow-sm group flex flex-col h-full relative overflow-hidden ${cardClass} ${REVEAL_CLASS} reveal-node" style="transition-delay: ${idx * 100}ms">
                        ${imageMarkup}
                        <div class="flex flex-wrap gap-2 items-start mb-4">
                            <span class="px-3 py-1 bg-stone-100 dark:bg-stone-800 rounded-lg text-[10px] uppercase font-bold text-stone-500 tracking-wider text-accent-600 dark:text-accent-400">${project.category}</span>
                            <span class="px-3 py-1 bg-stone-100 dark:bg-stone-800 rounded-lg text-[10px] uppercase font-bold text-stone-500 tracking-wider">${project.stack[0]}</span>
                        </div>
                        <h3 class="text-xl font-bold mb-2 text-stone-900 dark:text-white ${isPlaceholder ? '' : 'group-hover:text-accent-600 transition-colors'}">${project.title}</h3>
                        <p class="text-stone-600 dark:text-stone-400 text-sm leading-relaxed mb-4">${project.desc}</p>
                        <div class="tahoe-glass-soft mt-auto mb-6 p-3 bg-stone-50 dark:bg-stone-950/50 rounded-xl border border-stone-100 dark:border-stone-800/50"><p class="text-xs text-stone-500 dark:text-stone-400"><strong class="text-stone-700 dark:text-stone-300">Learning:</strong> ${project.learning}</p></div>
                        ${actionMarkup}
                    </div>
                `;
            }).join('')}
        </div>
        ${visibleProjects.length === 0 ? `
            <div class="tahoe-glass-soft mt-8 rounded-3xl border border-dashed border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-900/40 px-6 py-12 text-center">
                <p class="text-sm font-medium text-stone-600 dark:text-stone-300">No projects match that stack yet.</p>
                <p class="text-xs text-stone-400 mt-2">Try another filter or go back to All.</p>
            </div>
        ` : ''}
        <div class="mt-12 text-center ${REVEAL_CLASS} reveal-node" style="transition-delay: 180ms">
            <p class="text-sm text-stone-500 dark:text-stone-400 mb-4">Curious about my thoughts behind these builds?</p>
            <button onclick="navigateTo('blog')" class="tahoe-glass-pill active:scale-95 mx-auto px-5 py-2.5 rounded-full border border-stone-300 dark:border-stone-700 text-sm font-medium text-stone-600 dark:text-stone-300 hover:border-accent-500 hover:text-accent-600 transition-colors">Read my Journal &rarr;</button>
        </div>
    </div>
`;
};

// [UPDATED] Gallery Page: Image or Video
const renderGallery = () => `
    <div class="max-w-5xl mx-auto py-12 px-6 md:px-8">
        <div class="mb-12 text-left ${REVEAL_CLASS} reveal-node">
            <h2 class="text-3xl font-bold mb-3 text-stone-900 dark:text-stone-100">${GALLERY_DATA.title}</h2>
            <div class="w-10 h-0.5 bg-accent-500 rounded-full mb-4"></div>
            <p class="text-stone-500 dark:text-stone-400">${GALLERY_DATA.description}</p>
        </div>
        <div class="max-w-2xl mx-auto ${REVEAL_CLASS} reveal-node" style="transition-delay: 120ms">
            <div class="tahoe-glass-card rounded-[2rem] border-2 border-dashed border-stone-300 dark:border-stone-700 bg-gradient-to-br from-white via-stone-50 to-accent-50 dark:from-stone-900 dark:via-stone-950 dark:to-stone-900/80 p-10 md:p-14 text-center shadow-sm">
                <div class="w-16 h-16 mx-auto mb-6 rounded-full bg-accent-100 dark:bg-accent-900/20 text-accent-600 dark:text-accent-400 flex items-center justify-center">
                    <i data-lucide="camera" class="w-8 h-8"></i>
                </div>
                <h3 class="text-3xl font-bold text-stone-900 dark:text-white mb-3">Gallery Coming Soon</h3>
                <p class="text-sm md:text-base text-stone-500 dark:text-stone-400 leading-relaxed">Photos and videos will appear here. Check back later.</p>
            </div>
        </div>
    </div>
`;

const renderAbout = () => `
    <div class="max-w-3xl mx-auto space-y-16 py-12 px-6 md:px-8">
        <div class="flex flex-col md:flex-row gap-12 items-center ${REVEAL_CLASS} reveal-node">
            
            <!-- 1. PHOTO STACK (Using Separate ABOUT_STACK_DATA) -->
            <div class="relative w-48 h-64 flex-shrink-0 group cursor-pointer perspective-1000" onclick="appStore.setModal('photo_stack')">
                <div class="absolute -top-8 left-1/2 -translate-x-1/2 text-[10px] text-stone-400 font-medium uppercase tracking-widest opacity-100 transition-opacity whitespace-nowrap">Click to view</div>
                <!-- Stacked Images -->
                <div class="relative w-full h-full rounded-2xl shadow-xl border-4 border-white dark:border-stone-800 bg-stone-100 z-20 transition-transform group-hover:-translate-y-2">
                    <img src="${ABOUT_STACK_DATA[0]}" class="w-full h-full object-cover">
                </div>
            </div>
            
            <div class="prose prose-stone dark:prose-invert prose-lg text-left flex flex-col items-start">
                <h2 class="text-3xl font-bold text-stone-900 dark:text-white mb-4">I'm Rahmad Sains.</h2>
                <div class="w-10 h-0.5 bg-accent-500 rounded-full mb-6"></div>
                <p class="text-lg text-stone-600 dark:text-stone-300 leading-relaxed">I am Rahmad Sains, a mahasiswa vokasi at Politeknik Negeri Sriwijaya in the Faculty of Chemical Engineering, currently studying in the D4 Energy Engineering program. Based in Palembang, I have a strong and growing interest in computer technology, motorsports, and football, especially the behind-the-scenes systems and analytical perspectives that reveal more than what is seen on the surface.</p>
                <p class="text-xs font-medium uppercase tracking-[0.18em] text-stone-400 dark:text-stone-500 mt-4">Last updated: ${LAST_UPDATED}</p>
                
                <!-- 2. INFO STACK -->
                <div class="mt-6 relative group cursor-pointer" onclick="appStore.setModal('bio_stack')">
                    <div class="absolute inset-0 bg-accent-100 dark:bg-accent-900/30 rounded-xl rotate-3 transition-transform group-hover:rotate-6"></div>
                    <div class="absolute inset-0 bg-stone-100 dark:bg-stone-800 rounded-xl -rotate-2 transition-transform group-hover:-rotate-4"></div>
                    <div class="tahoe-glass-card relative bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-4 rounded-xl shadow-sm flex items-center gap-3 transition-transform group-hover:-translate-y-1">
                        <div class="p-2 bg-stone-100 dark:bg-stone-800 rounded-lg text-stone-600 dark:text-stone-300"><i data-lucide="sparkles" class="w-5 h-5"></i></div>
                        <div>
                            <p class="text-xs text-stone-400 font-bold uppercase tracking-wider">The Philosophy</p>
                            <p class="text-sm font-bold text-stone-900 dark:text-white">Why I do what I do</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="border-t border-stone-200 dark:border-stone-800 pt-8 ${REVEAL_CLASS} reveal-node">
            <h3 class="text-sm font-bold text-stone-900 dark:text-white uppercase tracking-widest mb-6 text-left">People I Look Up To</h3>
            <div class="grid gap-4">
                ${IDOLS_DATA.map(idol => `
                    <a href="${idol.link}" target="_blank" rel="noopener noreferrer" class="tahoe-glass-card active:scale-95 touch-target flex items-center justify-between p-4 bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 hover:border-accent-500/50 transition-colors group">
                        <div class="flex items-center gap-4"><span class="text-3xl grayscale group-hover:grayscale-0 transition-all duration-300">${idol.icon}</span><div><h4 class="font-bold text-stone-900 dark:text-white group-hover:text-accent-600 transition-colors">${idol.name}</h4><p class="text-xs text-stone-500">${idol.role}</p></div></div>
                        <i data-lucide="external-link" class="w-4 h-4 text-stone-300 group-hover:text-accent-500"></i>
                    </a>
                `).join('')}
            </div>
        </div>

        ${renderChangelogTimeline()}
    </div>
`;

const renderBlog = (state) => {
    const categories = ['All', 'Technology', 'Motorsports', 'Football', 'Coffee', 'Thoughts'];
    const filteredPosts = BLOG_DATA.filter(post => {
        const matchesCategory = state.filterCategory === 'All' || post.category === state.filterCategory;
        const matchesSearch = post.title.toLowerCase().includes(state.searchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return `
        <div class="max-w-3xl mx-auto py-12 px-6 md:px-8">
            <div class="mb-10 text-left ${REVEAL_CLASS} reveal-node">
                <h2 class="text-3xl font-bold mb-2 text-stone-900 dark:text-white">Journal</h2>
                <div class="w-10 h-0.5 bg-accent-500 rounded-full mb-4"></div>
                <p class="text-xl text-stone-600 dark:text-stone-300 font-serif italic mb-2">"This is where I think out loud."</p>
                <div class="mt-8 space-y-4">
                    <input type="text" placeholder="Search..." id="search-input" value="${state.searchTerm}" class="tahoe-glass-input w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-xl py-3 px-4 focus:ring-2 focus:ring-accent-500 focus:border-transparent outline-none transition-shadow text-sm dark:text-white">
                    <div class="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
                        ${categories.map(cat => `<button data-cat="${cat}" class="category-btn active:scale-95 touch-target px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap border ${state.filterCategory === cat ? 'bg-stone-800 dark:bg-stone-200 text-white dark:text-stone-900 border-transparent' : 'border-stone-200 dark:border-stone-800 text-stone-500 hover:bg-stone-100 dark:hover:bg-stone-800'}">${cat}</button>`).join('')}
                    </div>
                </div>
            </div>
            <div class="space-y-4">
                ${filteredPosts.length > 0 ? filteredPosts.map((post, idx) => `
                    <div onclick="navigateTo('blog/${post.id}')" class="tahoe-glass-card group block p-6 bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 hover:border-accent-500/50 cursor-pointer transition-all ${post.pinned ? 'ring-1 ring-accent-200 dark:ring-accent-900 bg-accent-50/50 dark:bg-accent-900/10' : ''} ${REVEAL_CLASS} reveal-node active:scale-[0.98]" style="transition-delay: ${idx * 100}ms">
                        ${post.pinned ? '<div class="flex items-center gap-1 text-[10px] font-bold text-accent-600 mb-2"><i data-lucide="pin" class="w-3 h-3"></i> START HERE</div>' : ''}
                        <div class="flex items-center gap-3 mb-3"><span class="px-2 py-0.5 rounded-md bg-stone-100 dark:bg-stone-800 text-[10px] font-bold text-stone-600 dark:text-stone-300 uppercase tracking-wider">${post.mood}</span><span class="text-[10px] text-stone-400">&middot;</span><span class="text-[10px] text-stone-400">${post.readTime} read</span></div>
                        <h3 class="text-xl font-bold mb-2 text-stone-900 dark:text-white group-hover:text-accent-600 transition-colors">${post.title}</h3>
                        <p class="text-stone-500 dark:text-stone-400 text-sm line-clamp-2 leading-relaxed">${post.excerpt}</p>
                    </div>
                `).join('') : '<div class="text-center py-12 text-stone-400"><p>Nothing found.</p></div>'}
            </div>
            <div class="mt-12 text-center ${REVEAL_CLASS} reveal-node" style="transition-delay: 180ms">
                <p class="text-sm text-stone-500 dark:text-stone-400 mb-4">Want to see what I've actually built?</p>
                <button onclick="navigateTo('projects')" class="tahoe-glass-pill active:scale-95 mx-auto px-5 py-2.5 rounded-full border border-stone-300 dark:border-stone-700 text-sm font-medium text-stone-600 dark:text-stone-300 hover:border-accent-500 hover:text-accent-600 transition-colors">See my Projects &rarr;</button>
            </div>
        </div>
    `;
};

const renderBlogDetail = (id) => {
    const post = BLOG_DATA.find(p => p.id === parseInt(id));
    if (!post) { setTimeout(() => navigateTo('blog'), 0); return ''; }
    const readMinutes = getReadMinutes(post.readTime);
    return `
        <div id="reading-progress-bar" class="fixed top-[73px] left-0 h-[3px] w-0 bg-accent-500 z-30 transition-[width] duration-100"></div>
        <article class="max-w-2xl mx-auto py-12 px-6 md:px-8 animate-fade-up">
            <button onclick="navigateTo('blog')" class="active:scale-95 touch-target flex items-center gap-2 text-sm text-stone-500 hover:text-stone-900 dark:hover:text-stone-200 mb-8 transition-colors"><i data-lucide="arrow-left" class="w-4 h-4"></i> Back</button>
            <header class="mb-8 text-left">
                <div class="w-full h-64 md:h-80 overflow-hidden rounded-3xl mb-8 bg-stone-100 dark:bg-stone-800">
                    <img src="${post.image}" alt="${post.title}" class="w-full h-full object-cover">
                </div>
                <div class="flex gap-2 mb-4"><span class="px-2 py-1 bg-accent-50 dark:bg-stone-800 text-accent-700 dark:text-accent-400 rounded text-xs font-bold uppercase tracking-wider">${post.category}</span><span class="px-2 py-1 border border-stone-200 dark:border-stone-700 rounded text-xs font-medium text-stone-500">${post.mood}</span></div>
                <h1 class="text-3xl md:text-4xl font-bold mb-4 text-stone-900 dark:text-stone-100 leading-tight">${post.title}</h1>
                <div class="flex flex-wrap items-center gap-3 text-sm text-stone-500"><span>${post.date}</span><span>&middot;</span><span>${post.readTime} read</span><span>&middot;</span><span id="reading-time-left">${readMinutes} min left</span></div>
                <div class="mt-5">
                    <button id="share-post-button" type="button" class="tahoe-glass-pill active:scale-95 inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-stone-200 dark:border-stone-700 text-sm font-medium text-stone-600 dark:text-stone-300 hover:border-accent-500 hover:text-accent-600 transition-colors">
                        <i data-lucide="link-2" class="w-4 h-4"></i>
                        <span>Copy link</span>
                    </button>
                </div>
            </header>
            <div class="prose prose-stone dark:prose-invert prose-lg text-left"><div class="whitespace-pre-line text-stone-700 dark:text-stone-300 leading-relaxed">${post.content}</div></div>
            <div class="mt-12 pt-8 border-t border-stone-200 dark:border-stone-800 flex items-center gap-3"><div class="w-10 h-10 bg-stone-200 dark:bg-stone-800 rounded-full flex items-center justify-center text-xs font-bold text-stone-600 dark:text-stone-300">RS</div><div><p class="text-sm font-bold text-stone-900 dark:text-white">Written by Rahmad Sains</p><p class="text-xs text-stone-500">Mahasiswa Vokasi · D4 Teknik Energi</p></div></div>
        </article>
        <script>
            (() => {
                const progressBar = document.getElementById('reading-progress-bar');
                const timeLeft = document.getElementById('reading-time-left');
                const shareButton = document.getElementById('share-post-button');
                if (!progressBar || !window.__setPageCleanup) return;

                const updateProgress = () => {
                    const scrollTop = window.scrollY || window.pageYOffset || 0;
                    const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 0);
                    const progress = maxScroll > 0 ? Math.min((scrollTop / maxScroll) * 100, 100) : 0;
                    progressBar.style.width = progress + '%';
                    if (timeLeft) {
                        const remaining = Math.max(0, Math.ceil((1 - (progress / 100)) * ${readMinutes}));
                        timeLeft.textContent = remaining > 0 ? remaining + ' min left' : 'Finished reading';
                    }
                };

                window.addEventListener('scroll', updateProgress, { passive: true });
                window.addEventListener('resize', updateProgress);
                const handleShare = async () => {
                    const url = window.location.href;
                    try {
                        if (navigator.share) {
                            await navigator.share({ title: document.title, url });
                        } else if (navigator.clipboard) {
                            await navigator.clipboard.writeText(url);
                        }
                        if (shareButton) shareButton.querySelector('span').textContent = 'Link copied';
                    } catch (error) {
                        if (navigator.clipboard) {
                            try {
                                await navigator.clipboard.writeText(url);
                                if (shareButton) shareButton.querySelector('span').textContent = 'Link copied';
                            } catch (innerError) {
                                if (shareButton) shareButton.querySelector('span').textContent = 'Copy failed';
                            }
                        }
                    }
                };
                if (shareButton) shareButton.addEventListener('click', handleShare);
                updateProgress();

                window.__setPageCleanup(() => {
                    window.removeEventListener('scroll', updateProgress);
                    window.removeEventListener('resize', updateProgress);
                    if (shareButton) shareButton.removeEventListener('click', handleShare);
                    progressBar.remove();
                });
            })();
        </script>
    `;
};

const renderContact = (state) => `
    <div class="max-w-4xl mx-auto py-12 px-6 md:px-8 text-left space-y-10">
        <div class="${REVEAL_CLASS} reveal-node">
            <h2 class="text-3xl font-bold mb-4 text-stone-900 dark:text-white">Get In Touch</h2>
            <p class="text-stone-500 dark:text-stone-400">Want to discuss F1 strategy, code bugs, endurance racing, or just leave a short note? This corner is open.</p>
        </div>
        <div class="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-6">
            <div class="tahoe-glass-card bg-white dark:bg-stone-900 p-8 rounded-3xl border border-stone-200 dark:border-stone-800 shadow-sm ${REVEAL_CLASS} reveal-node">
                <a href="mailto:${SITE_CONFIG.social.email}" class="block mb-8">
                    <div class="w-16 h-16 bg-accent-50 dark:bg-stone-800 rounded-2xl flex items-center justify-center text-accent-600 mb-4"><i data-lucide="mail" class="w-8 h-8"></i></div>
                    <p class="text-lg font-bold text-stone-900 dark:text-white hover:underline">${SITE_CONFIG.social.email}</p>
                    <p class="text-sm text-stone-500">Email Me</p>
                </a>
                <div class="flex flex-wrap justify-start gap-4">
                    <a href="https://instagram.com/${SITE_CONFIG.social.instagram}" target="_blank" rel="noopener noreferrer" class="tahoe-glass-pill active:scale-95 touch-target flex items-center gap-2 px-5 py-2.5 bg-stone-50 dark:bg-stone-800 rounded-full text-sm font-bold text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-700 transition-colors"><i data-lucide="instagram" class="w-4 h-4"></i> Instagram</a>
                    <button onclick="openCommandPalette()" class="tahoe-glass-pill active:scale-95 touch-target flex items-center gap-2 px-5 py-2.5 bg-stone-50 dark:bg-stone-800 rounded-full text-sm font-bold text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-700 transition-colors"><i data-lucide="search" class="w-4 h-4"></i> Search Site</button>
                </div>
            </div>
            <div class="tahoe-glass-card bg-white dark:bg-stone-900 p-8 rounded-3xl border border-stone-200 dark:border-stone-800 shadow-sm ${REVEAL_CLASS} reveal-node" style="transition-delay: 120ms">
                <div class="mb-6">
                    <p class="text-xs font-bold uppercase tracking-[0.2em] text-accent-600 dark:text-accent-400 mb-2">Guestbook</p>
                    <h3 class="text-2xl font-bold text-stone-900 dark:text-white mb-2">Leave a short note.</h3>
                    <p class="text-sm text-stone-500 dark:text-stone-400">This guestbook is intentionally lightweight and saved in your browser for now.</p>
                </div>
                <form id="guestbook-form" class="space-y-4 mb-6">
                    <input name="name" type="text" maxlength="32" placeholder="Your name" class="tahoe-glass-input w-full bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-accent-500 text-sm allow-select">
                    <textarea name="message" rows="4" maxlength="180" placeholder="Write something kind, honest, or chaotic." class="tahoe-glass-input w-full bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-accent-500 text-sm resize-none allow-select"></textarea>
                    <button type="submit" class="active:scale-95 px-5 py-3 rounded-full bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 text-sm font-bold hover:bg-accent-500 hover:text-white transition-colors">Sign Guestbook</button>
                </form>
                <div class="space-y-3">
                    ${state.guestbookEntries.length > 0 ? state.guestbookEntries.map((entry) => `
                        <div class="tahoe-glass-soft rounded-2xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950/60 p-4">
                            <div class="flex items-center justify-between gap-3 mb-2">
                                <p class="text-sm font-bold text-stone-900 dark:text-white">${entry.name}</p>
                                <p class="text-[10px] uppercase tracking-[0.18em] text-stone-400">${entry.date}</p>
                            </div>
                            <p class="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">${entry.message}</p>
                        </div>
                    `).join('') : `
                        <div class="tahoe-glass-soft rounded-2xl border border-dashed border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-950/40 p-6 text-center">
                            <p class="text-sm font-medium text-stone-600 dark:text-stone-300">No notes yet.</p>
                            <p class="text-xs text-stone-400 mt-2">Be the first person to leave a small message here.</p>
                        </div>
                    `}
                </div>
            </div>
        </div>
    </div>
`;

const renderFooter = (state) => `
    <div class="w-full max-w-7xl mx-auto px-6 md:px-8 py-12">
        <div class="flex flex-col md:flex-row justify-between items-center md:items-center gap-8 text-center md:text-left">
            <div class="max-w-sm md:max-w-xs">
                <h2 class="text-xl font-bold text-stone-900 dark:text-white tracking-tight">Rahmad<span class="text-stone-400">Sains</span></h2>
                <p class="text-sm md:text-base font-medium text-stone-600 dark:text-stone-400 mt-2 leading-relaxed">Built slowly between lectures, coffee, and late nights.</p>
                <p class="text-[10px] text-stone-400 mt-2 opacity-60">* Please don't copy without context.</p>
                <p class="text-[10px] text-stone-400 mt-3 uppercase tracking-[0.18em]">Last updated: ${LAST_UPDATED}</p>
            </div>
            <div class="flex flex-col items-center md:items-end gap-4 w-full md:w-auto">
                <div class="flex justify-center md:justify-start gap-6 text-base font-medium text-stone-600 dark:text-stone-400">
                    ${FOOTER_LINKS.map((link, index) => `
                        <a onclick="navigateTo('${link.key}')" class="active:scale-95 touch-target cursor-pointer transition-colors ${state.activeTab === link.key ? 'text-accent-600 dark:text-accent-500' : 'hover:text-accent-600'}">${link.label}</a>
                        ${index < FOOTER_LINKS.length - 1 ? '<span class="text-stone-300 dark:text-stone-700 flex items-center">&middot;</span>' : ''}
                    `).join('')}
                </div>
                <div class="flex items-center justify-center md:justify-center w-full gap-3">
                    <a href="https://instagram.com/${SITE_CONFIG.social.instagram}" target="_blank" rel="noopener noreferrer" aria-label="Instagram" class="tahoe-glass-pill active:scale-95 w-11 h-11 rounded-full flex items-center justify-center border border-stone-200 dark:border-stone-800 bg-stone-100/80 dark:bg-stone-900/80 text-stone-600 dark:text-stone-300 shadow-sm hover:scale-110 hover:border-accent-500 hover:bg-accent-500 hover:text-white dark:hover:text-white transition-all">
                        ${SOCIAL_SVGS.instagram}
                    </a>
                    <a href="https://github.com/${SITE_CONFIG.social.github}" target="_blank" rel="noopener noreferrer" aria-label="GitHub" class="tahoe-glass-pill active:scale-95 w-11 h-11 rounded-full flex items-center justify-center border border-stone-200 dark:border-stone-800 bg-stone-100/80 dark:bg-stone-900/80 text-stone-600 dark:text-stone-300 shadow-sm hover:scale-110 hover:border-accent-500 hover:bg-accent-500 hover:text-white dark:hover:text-white transition-all">
                        ${SOCIAL_SVGS.github}
                    </a>
                    <a href="mailto:${SITE_CONFIG.social.email}" aria-label="Gmail" class="tahoe-glass-pill active:scale-95 w-11 h-11 rounded-full flex items-center justify-center border border-stone-200 dark:border-stone-800 bg-stone-100/80 dark:bg-stone-900/80 text-stone-600 dark:text-stone-300 shadow-sm hover:scale-110 hover:border-accent-500 hover:bg-accent-500 hover:text-white dark:hover:text-white transition-all">
                        ${SOCIAL_SVGS.gmail}
                    </a>
                </div>
                <button onclick="appStore.setModal('shortcuts_help')" class="active:scale-95 inline-flex items-center gap-2 text-[11px] font-medium text-stone-500 dark:text-stone-400 hover:text-accent-600 transition-colors">
                    <i data-lucide="keyboard" class="w-3.5 h-3.5"></i>
                    <span>Press ? for shortcuts</span>
                </button>
            </div>
        </div>
        <div class="w-full border-t border-stone-200 dark:border-stone-800 mt-8 pt-6 text-[10px] text-stone-400 text-center pb-4 flex items-center justify-center gap-3 flex-wrap">
            <span>&copy; 2025 Rahmad Sains &middot; Built with curiosity.</span>
            <span id="visitor-counter" class="hidden text-[10px] text-stone-400"></span>
        </div>
    </div>
`;

export {
    renderModal,
    renderIntro,
    getNavbarHTML,
    getMobileMenuHTML,
    renderBackToTop,
    renderProjectDetail,
    renderHome,
    renderProjects,
    renderGallery,
    renderAbout,
    renderBlog,
    renderBlogDetail,
    renderContact,
    renderFooter
};
