import { POPUP_DATA, loadGuestbookEntries, saveGuestbookEntries } from './data.js';
import {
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
} from './renderers.js';

const KNOWN_TABS = new Set(['home', 'projects', 'about', 'blog', 'gallery', 'contact']);

let revealObserver = null;
let lazyMediaObserver = null;
let cursorInitialized = false;
let visitorCount = null;
let cleanupPageEffects = null;
let lenis = null;

window.__setPageCleanup = (cleanup) => {
    cleanupPageEffects = typeof cleanup === 'function' ? cleanup : null;
};

const loadLazyMedia = (node) => {
    const source = node.dataset.src;
    if (!source || node.dataset.lazyLoaded === 'true') return;

    const revealMedia = () => {
        node.classList.remove('opacity-0', 'blur-[10px]', 'scale-[0.985]');
        node.classList.add('opacity-100', 'blur-0', 'scale-100');
    };

    node.dataset.lazyLoaded = 'true';
    node.addEventListener('load', revealMedia, { once: true });
    node.addEventListener('error', revealMedia, { once: true });
    node.src = source;
};

const initRevealObserver = () => {
    if (revealObserver || !('IntersectionObserver' in window)) return;

    revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            entry.target.classList.remove('opacity-0', 'translate-y-4', 'blur-[6px]');
            entry.target.classList.add('opacity-100', 'translate-y-0', 'blur-0');
            revealObserver.unobserve(entry.target);
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -48px 0px'
    });
};

const initLazyMediaObserver = () => {
    if (lazyMediaObserver || !('IntersectionObserver' in window)) return;

    lazyMediaObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            loadLazyMedia(entry.target);
            lazyMediaObserver.unobserve(entry.target);
        });
    }, {
        threshold: 0.1,
        rootMargin: '160px 0px'
    });
};

const attachRevealObservers = () => {
    const nodes = document.querySelectorAll('.reveal-node');

    if (!nodes.length) return;

    if (!('IntersectionObserver' in window)) {
        nodes.forEach((node) => {
            node.classList.remove('opacity-0', 'translate-y-4', 'blur-[6px]');
            node.classList.add('opacity-100', 'translate-y-0', 'blur-0');
        });
        return;
    }

    initRevealObserver();
    nodes.forEach((node) => revealObserver.observe(node));
};

const attachLazyMediaObservers = () => {
    const nodes = document.querySelectorAll('.lazy-media');

    if (!nodes.length) return;

    if (!('IntersectionObserver' in window)) {
        nodes.forEach(loadLazyMedia);
        return;
    }

    initLazyMediaObserver();
    nodes.forEach((node) => lazyMediaObserver.observe(node));
};

const getSafeHash = (input = window.location.hash) => input.replace(/^#\/?/, '').trim();

const parseRoute = (input = getSafeHash()) => {
    const normalized = typeof input === 'string' ? input.trim() : '';
    const clean = normalized.replace(/^#\/?/, '');
    const segments = clean.split('/').filter(Boolean);
    const tab = segments[0] || 'home';
    const id = segments[1] || null;

    return { tab, id };
};

const getActiveTab = (route) => (route && KNOWN_TABS.has(route.tab) ? route.tab : '');

const syncBodyScrollLock = (isLocked) => {
    document.body.style.overflow = isLocked ? 'hidden' : '';
};

class Store {
    constructor() {
        const route = parseRoute();
        const activeTab = getActiveTab(route) || 'home';

        this.listeners = [];
        this.easterEggTimeout = null;
        this.state = {
            theme: 'light',
            visitedTabs: activeTab ? [activeTab] : [],
            activeTab,
            route,
            searchTerm: '',
            commandSearchTerm: '',
            projectFilter: 'All',
            filterCategory: 'All',
            showIntro: true,
            isScrolled: false,
            showBackToTop: false,
            mobileMenuOpen: false,
            easterEggRevealed: false,
            activeModal: null,
            modalData: null,
            guestbookEntries: loadGuestbookEntries()
        };

        this.initTheme();
    }

    initTheme() {
        const storedTheme = window.localStorage.getItem('theme');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const theme = storedTheme || (prefersDark ? 'dark' : 'light');

        document.documentElement.classList.toggle('dark', theme === 'dark');
        this.state.theme = theme;
    }

    setState(partial) {
        const previousState = { ...this.state };
        this.state = { ...this.state, ...partial };
        this.notify(previousState);
    }

    toggleTheme() {
        const nextTheme = this.state.theme === 'dark' ? 'light' : 'dark';
        document.documentElement.classList.toggle('dark', nextTheme === 'dark');
        window.localStorage.setItem('theme', nextTheme);
        this.setState({ theme: nextTheme });
    }

    toggleMobileMenu() {
        const isOpen = !this.state.mobileMenuOpen;
        const shouldLock = isOpen || Boolean(this.state.activeModal);

        this.setState({ mobileMenuOpen: isOpen });
        syncBodyScrollLock(shouldLock);

        if (window.lenis) {
            if (shouldLock) {
                window.lenis.stop();
            } else {
                window.lenis.start();
            }
        }
    }

    setModal(modalType, data = null) {
        const shouldLock = Boolean(modalType) || this.state.mobileMenuOpen;

        this.setState({ activeModal: modalType, modalData: data });
        syncBodyScrollLock(shouldLock);

        if (window.lenis) {
            if (shouldLock) {
                window.lenis.stop();
            } else {
                window.lenis.start();
            }
        }
    }

    triggerEasterEgg() {
        window.clearTimeout(this.easterEggTimeout);
        this.setState({ easterEggRevealed: true });
        this.easterEggTimeout = window.setTimeout(() => {
            this.setState({ easterEggRevealed: false });
        }, 1800);
    }

    addVisitedTab(tab) {
        if (!tab || this.state.visitedTabs.includes(tab)) return;
        this.setState({ visitedTabs: [...this.state.visitedTabs, tab] });
    }

    subscribe(listener) {
        this.listeners.push(listener);
        return () => {
            this.listeners = this.listeners.filter((item) => item !== listener);
        };
    }

    notify(previousState) {
        this.listeners.forEach((listener) => listener(this.state, previousState));
    }
}

const appStore = new Store();

window.appStore = appStore;
window.POPUP_DATA = POPUP_DATA;
window.openCommandPalette = () => {
    appStore.setState({ commandSearchTerm: '' });
    appStore.setModal('command_palette');
};

const cleanupTransientEffects = () => {
    if (!cleanupPageEffects) return;

    cleanupPageEffects();
    cleanupPageEffects = null;
};

const runInlineScripts = (container) => {
    container.querySelectorAll('script').forEach((script) => {
        const executable = document.createElement('script');

        Array.from(script.attributes).forEach((attribute) => {
            executable.setAttribute(attribute.name, attribute.value);
        });

        executable.textContent = script.textContent;
        document.body.appendChild(executable);
        executable.remove();
        script.remove();
    });
};

const updateVisitorCounter = () => {
    const counter = document.getElementById('visitor-counter');
    if (!counter) return;

    if (typeof visitorCount !== 'number') {
        counter.classList.add('hidden');
        counter.textContent = '';
        return;
    }

    counter.textContent = `✦ visitor #${visitorCount.toLocaleString()}`;
    counter.classList.remove('hidden');
}

const initCustomCursor = () => {
    if (cursorInitialized || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const dot = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');

    if (!dot || !ring) return;

    const interactiveSelector = 'a, button, input, textarea, label, summary, [role="button"], [onclick], .cursor-pointer';

    const updatePosition = (event) => {
        const transform = `translate(${event.clientX}px, ${event.clientY}px)`;
        dot.style.transform = transform;
        ring.style.transform = transform;
    };

    document.addEventListener('pointermove', updatePosition);
    document.addEventListener('pointerdown', () => document.body.classList.add('cursor-pressed'));
    document.addEventListener('pointerup', () => document.body.classList.remove('cursor-pressed'));
    document.addEventListener('mouseover', (event) => {
        document.body.classList.toggle('cursor-hovering', Boolean(event.target.closest(interactiveSelector)));
    });
    document.addEventListener('mouseout', (event) => {
        if (!event.relatedTarget || !event.relatedTarget.closest(interactiveSelector)) {
            document.body.classList.remove('cursor-hovering');
        }
    });

    cursorInitialized = true;
};

const bindSearchInput = (mount) => {
    const input = mount.querySelector('#search-input');
    if (!input) return;

    input.addEventListener('input', (event) => {
        appStore.setState({ searchTerm: event.target.value });
    });
};

const bindCategoryFilters = (mount) => {
    mount.querySelectorAll('.category-btn').forEach((button) => {
        button.addEventListener('click', () => {
            appStore.setState({ filterCategory: button.dataset.cat || 'All' });
        });
    });
};

const bindProjectFilters = (mount) => {
    mount.querySelectorAll('.project-filter-btn').forEach((button) => {
        button.addEventListener('click', () => {
            appStore.setState({ projectFilter: button.dataset.projectFilter || 'All' });
        });
    });
};

const bindGuestbookForm = (mount) => {
    const form = mount.querySelector('#guestbook-form');
    if (!form) return;

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const formData = new FormData(form);
        const name = String(formData.get('name') || '').trim();
        const message = String(formData.get('message') || '').trim();

        if (!name || !message) return;

        const nextEntries = [
            {
                name,
                message,
                date: new Date().toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                })
            },
            ...appStore.state.guestbookEntries
        ].slice(0, 12);

        saveGuestbookEntries(nextEntries);
        appStore.setState({ guestbookEntries: nextEntries });
    });
};

const bindMainInteractions = (mount) => {
    bindSearchInput(mount);
    bindCategoryFilters(mount);
    bindProjectFilters(mount);
    bindGuestbookForm(mount);
};

const renderNavbar = (state, mounts) => {
    mounts.navbar.innerHTML = getNavbarHTML(state);
};

const mountFooter = (state, mounts) => {
    mounts.footer.innerHTML = renderFooter(state);
    updateVisitorCounter();
};

const mountFloatingUI = (state, mounts) => {
    mounts.floatingUI.innerHTML = renderBackToTop(state);
};

const renderMain = (state, mounts) => {
    cleanupTransientEffects();

    const { route } = state;
    let content = '';

    switch (route.tab) {
        case 'home':
            content = renderHome(state);
            break;
        case 'projects':
            content = route.id ? renderProjectDetail(route.id) : renderProjects(state);
            break;
        case 'about':
            content = renderAbout();
            break;
        case 'blog':
            content = route.id ? renderBlogDetail(route.id) : renderBlog(state);
            break;
        case 'gallery':
            content = renderGallery();
            break;
        case 'contact':
            content = renderContact(state);
            break;
        default:
            content = `
                <section class="min-h-[70vh] flex items-center justify-center px-6">
                    <div class="max-w-xl text-center">
                        <p class="text-7xl md:text-8xl font-black tracking-tight text-accent-600 dark:text-accent-500 mb-4">404</p>
                        <h1 class="text-2xl md:text-3xl font-bold text-stone-900 dark:text-white mb-3">Page not found.</h1>
                        <p class="text-stone-500 dark:text-stone-400 mb-8">Looks like this route missed the apex. Let's get you back to the starting line.</p>
                        <button onclick="navigateTo('home')" class="active:scale-95 px-6 py-3 rounded-full bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 font-bold hover:bg-accent-600 dark:hover:bg-accent-500 hover:text-white transition-colors">
                            Back to Home
                        </button>
                    </div>
                </section>
            `;
            break;
    }

    mounts.main.innerHTML = content;
    runInlineScripts(mounts.main);
    bindMainInteractions(mounts.main);
    attachRevealObservers();
    attachLazyMediaObservers();
};

const handleIntroScreen = (state, mounts) => {
    if (!state.showIntro || document.getElementById('intro-screen')) return;

    mounts.app.insertAdjacentHTML('afterbegin', renderIntro());

    window.setTimeout(() => {
        const introScreen = document.getElementById('intro-screen');
        if (!introScreen) return;

        introScreen.style.opacity = '0';
        window.setTimeout(() => {
            introScreen.remove();
            if (appStore.state.showIntro) {
                appStore.setState({ showIntro: false });
            }
        }, 500);
    }, 1450);
};

const getMounts = () => ({
    app: document.getElementById('app'),
    navbar: document.getElementById('navbar-mount'),
    main: document.getElementById('main-mount'),
    footer: document.getElementById('footer-mount'),
    floatingUI: document.getElementById('floating-ui-mount')
});

const renderModalLayer = (state) => {
    let layer = document.getElementById('modal-layer');
    if (!layer) {
        layer = document.createElement('div');
        layer.id = 'modal-layer';
        document.body.appendChild(layer);
    }

    layer.innerHTML = renderModal(state);
};

const syncMobileMenuLayer = (state) => {
    const existing = document.getElementById('mobile-menu-container');

    if (!state.mobileMenuOpen) {
        existing?.remove();
        return;
    }

    if (existing) {
        existing.innerHTML = getMobileMenuHTML(state);
        return;
    }

    const container = document.createElement('div');
    container.id = 'mobile-menu-container';
    container.innerHTML = getMobileMenuHTML(state);
    document.body.appendChild(container);
};

const renderApp = (state, previousState = {}) => {
    const mounts = getMounts();
    if (!mounts.app || !mounts.navbar || !mounts.main || !mounts.footer || !mounts.floatingUI) return;

    initCustomCursor();
    handleIntroScreen(state, mounts);

    const shouldRenderNavbar =
        !previousState.route ||
        state.activeTab !== previousState.activeTab ||
        state.isScrolled !== previousState.isScrolled ||
        state.theme !== previousState.theme ||
        state.mobileMenuOpen !== previousState.mobileMenuOpen;

    const shouldRenderMain =
        !previousState.route ||
        state.route.tab !== previousState.route?.tab ||
        state.route.id !== previousState.route?.id ||
        state.filterCategory !== previousState.filterCategory ||
        state.projectFilter !== previousState.projectFilter ||
        state.searchTerm !== previousState.searchTerm ||
        state.easterEggRevealed !== previousState.easterEggRevealed ||
        state.guestbookEntries !== previousState.guestbookEntries;

    const shouldRenderFooter =
        !previousState.route ||
        state.activeTab !== previousState.activeTab;

    const shouldRenderFloatingUI =
        !previousState.route ||
        state.showBackToTop !== previousState.showBackToTop;

    const shouldRenderModal =
        !previousState.route ||
        state.activeModal !== previousState.activeModal ||
        state.modalData !== previousState.modalData ||
        (state.activeModal === 'command_palette' && state.commandSearchTerm !== previousState.commandSearchTerm);

    if (shouldRenderNavbar) renderNavbar(state, mounts);
    if (shouldRenderMain) renderMain(state, mounts);
    if (shouldRenderFooter) mountFooter(state, mounts);
    if (shouldRenderFloatingUI) mountFloatingUI(state, mounts);
    if (shouldRenderModal) renderModalLayer(state);

    syncMobileMenuLayer(state);

    window.requestAnimationFrame(() => {
        window.lucide?.createIcons();

        if (state.activeModal === 'command_palette') {
            const input = document.getElementById('command-palette-input');
            if (input && input.dataset.bound !== 'true') {
                input.dataset.bound = 'true';
                input.focus();
                input.addEventListener('input', (event) => {
                    appStore.setState({ commandSearchTerm: event.target.value });
                });
            }
        }
    });
};

const fetchVisitorCount = async () => {
    try {
        const response = await fetch('https://api.counterapi.dev/v1/rahmd-site/visitors/up');
        if (!response.ok) throw new Error(`Counter API failed with ${response.status}`);

        const data = await response.json();
        visitorCount = data.count ?? data.value;
        updateVisitorCounter();
    } catch (error) {
        visitorCount = null;
        updateVisitorCounter();
    }
};

window.navigateTo = (path) => {
    const target = String(path || 'home').replace(/^#\/?/, '');
    const targetHash = `#${target}`;

    if (lenis) {
        lenis.scrollTo(0, { immediate: true });
    } else {
        window.scrollTo(0, 0);
    }

    if (window.location.hash === targetHash) {
        const route = parseRoute(target);
        const activeTab = getActiveTab(route);

        syncBodyScrollLock(Boolean(appStore.state.activeModal));
        if (!appStore.state.activeModal) {
            window.lenis?.start();
        }

        appStore.setState({
            route,
            activeTab,
            mobileMenuOpen: false
        });

        if (activeTab) {
            appStore.addVisitedTab(activeTab);
        }
        return;
    }

    window.location.hash = targetHash;
};

window.addEventListener('keydown', (event) => {
    const isTyping = event.target instanceof HTMLElement && (
        event.target.tagName === 'INPUT' ||
        event.target.tagName === 'TEXTAREA' ||
        event.target.isContentEditable
    );

    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        window.openCommandPalette();
        return;
    }

    if (event.key === 'Escape' && appStore.state.activeModal) {
        appStore.setModal(null);
        return;
    }

    if (isTyping) return;

    if (event.key === '?') {
        event.preventDefault();
        appStore.setModal('shortcuts_help');
        return;
    }

    const shortcuts = {
        h: 'home',
        p: 'projects',
        j: 'blog',
        g: 'gallery',
        a: 'about',
        c: 'contact'
    };

    const destination = shortcuts[event.key.toLowerCase()];
    if (destination) {
        event.preventDefault();
        window.navigateTo(destination);
    }
});

appStore.subscribe(renderApp);

window.addEventListener('hashchange', () => {
    const route = parseRoute();
    const activeTab = getActiveTab(route);

    syncBodyScrollLock(Boolean(appStore.state.activeModal));
    if (!appStore.state.activeModal) {
        window.lenis?.start();
    }

    appStore.setState({
        route,
        activeTab,
        mobileMenuOpen: false
    });

    if (activeTab) {
        appStore.addVisitedTab(activeTab);
    }
});

fetchVisitorCount();
renderApp(appStore.state);

if (window.Lenis) {
    lenis = new window.Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.5,
        infinite: false
    });

    lenis.on('scroll', ({ scroll }) => {
        const isScrolled = scroll > 20;
        const showBackToTop = scroll > 480;
        const nextState = {};

        if (isScrolled !== appStore.state.isScrolled) {
            nextState.isScrolled = isScrolled;
        }

        if (showBackToTop !== appStore.state.showBackToTop) {
            nextState.showBackToTop = showBackToTop;
        }

        if (Object.keys(nextState).length) {
            appStore.setState(nextState);
        }
    });

    const raf = (time) => {
        lenis.raf(time);
        window.requestAnimationFrame(raf);
    };

    window.requestAnimationFrame(raf);
    window.lenis = lenis;
}
