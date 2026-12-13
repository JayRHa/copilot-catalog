'use strict';
const get = id => document.getElementById(id);
const node = (tag, text, cls) => {
    const n = document.createElement(tag);
    if (text !== undefined) n.textContent = text;
    if (cls) n.className = cls;
    return n;
};
const types = {Skill:'✦', Plugin:'⊞', Agent:'◉', MCP:'⌘', Bot:'◇', Tool:'↯', Library:'≡', Extension:'✧'};
const perPage = 12;
const dialog = get('detail');
const query = get('query');
const host = get('host');
const sort = get('sort');
const key = 'jr-copilot-saved';
const ids = new Set();
let items = [], type = '', page = 1, savedOnly = false;
try {
    const stored = JSON.parse(localStorage.getItem(key) || '[]');
    if (Array.isArray(stored)) for (const id of stored) ids.add(id);
} catch { /* The catalog is usable without persistent storage. */ }

function button(text, fn, cls) {
    const el = node('button', text, cls);
    el.addEventListener('click', fn);
    return el;
}
function saveControl(item) {
    const el = button('', () => {
        if (ids.has(item.id)) ids.delete(item.id);
        else ids.add(item.id);
        try { localStorage.setItem(key, JSON.stringify([...ids])); }
        catch {
            get('toast').textContent = 'Saved for this tab only';
            setTimeout(() => { get('toast').textContent = ''; }, 2500);
        }
        if (savedOnly) render();
        else {
            el.setAttribute('aria-pressed', ids.has(item.id));
            updateSaved();
        }
    }, 'save');
    el.setAttribute('aria-pressed', ids.has(item.id));
    el.setAttribute('aria-label', 'Save ' + item.title);
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(svg.namespaceURI, 'path');
    path.setAttribute('d', 'M6 4Q6 3 7 3H17Q18 3 18 4V21L12 17L6 21Z');
    svg.append(path);
    el.append(svg);
    return el;
}
function updateSaved() {
    get('saved').textContent = 'Saved (' + ids.size + ')';
    get('saved').setAttribute('aria-pressed', savedOnly);
}
function card(item) {
    const el = node('article');
    el.dataset.kind = item.kind;
    const top = node('div', undefined, 'line');
    const label = node('div', undefined, 'category');
    const icon = node('span', types[item.kind], 'symbol');
    icon.setAttribute('aria-hidden', 'true');
    label.append(icon, item.kind);
    top.append(label, saveControl(item));
    const title = node('h3');
    title.append(button(item.title, () => openItem(item)));
    const meta = node('div', undefined, 'line meta');
    meta.append(node('b', item.host), node('span', '· ' + item.mode), node('strong','→'));
    el.append(top, title, node('p', item.summary));
    if (item.stars) el.append(node('div', '★ ' + item.stars.toLocaleString('en-US') + ' on GitHub · Dec 2026', 'stars'));
    el.append(meta);
    return el;
}
function render(reset = false) {
    if (reset) page = 1;
    if (sort.selectedIndex !== 2 && location.hash === '#picks') history.replaceState(null, '', location.pathname + location.search);
    updateSaved();
    const words = query.value.trim().toLowerCase().split(/\s+/);
    const picks = sort.selectedIndex === 2;
    get('method').hidden = !picks;
    const base = items.filter(x => (!picks || x.stars) && (!savedOnly || ids.has(x.id)) && (!host.value || host.value === x.host)
        && words.every(w => x.index.includes(w)));
    get('types').replaceChildren(...['', ...Object.keys(types)].map(t => {
        const selected = t === type;
        const el = button(t || 'All', () => {
            type = t;
            render(true);
            get('types').querySelector('[aria-pressed=true]').focus({preventScroll:true});
        });
        el.setAttribute('aria-pressed', selected);
        el.append(node('span', base.filter(x => !t || x.kind === t).length));
        return el;
    }));
    const rows = base.filter(x => !type || x.kind === type);
    if (sort.selectedIndex === 1) rows.sort((a,b) => a.title.localeCompare(b.title));
    if (picks) rows.sort((a,b) => b.stars - a.stars);
    const pages = Math.ceil(rows.length / perPage);
    page = Math.max(1, Math.min(page, pages));
    get('amount').textContent = rows.length + ' ' + (rows.length === 1 ? 'resource' : 'resources');
    get('grid').replaceChildren(...rows.slice((page-1)*perPage, page*perPage).map(card));
    if (!rows.length) {
        const msg = node('div', undefined, 'empty');
        const text = savedOnly && !ids.size ? 'Use the bookmark icon to save a resource.' : 'No matches. Try fewer words or another platform.';
        msg.append(node('p', text), button('Reset filters', clear, 'btn'));
        get('grid').append(msg);
    }
    get('prev').disabled = page <= 1;
    get('next').disabled = page >= pages;
    get('page').textContent = pages ? 'Page ' + page + ' of ' + pages : '';
    document.querySelector('.paging').hidden = pages <= 1;
}
function clear() {
    type = query.value = host.value = '';
    sort.selectedIndex = 0;
    savedOnly = false;
    render(true);
}
async function copy(el, value) {
    const old = el.textContent;
    try {
        await navigator.clipboard.writeText(value);
        el.textContent = 'Copied ✓';
        setTimeout(() => { el.textContent = old; }, 1800);
    } catch { window.prompt('Copy this text', value); }
}
function sample(title, text, copyLabel) {
    if (!text) return;
    const block = node('div', undefined, 'sample');
    block.append(node('h3', title), node(title === 'Command' ? 'pre' : 'p', text));
    if (copyLabel) block.append(button(copyLabel, e => copy(e.currentTarget, text)));
    get('body').append(block);
}
function openItem(item) {
    get('name').textContent = item.title;
    get('kind').textContent = item.kind + '  /  ' + item.host;
    get('summary').textContent = item.summary;
    get('body').replaceChildren();
    sample('Try this example', item.prompt, 'Copy prompt');
    sample('Command', item.command, 'Copy command');
    sample(item.kind === 'Skill' && item.prompt ? 'Expected result' : 'Before you start', item.expected);
    if (item.stars) {
        sample('Why it made the list', item.take);
        sample('GitHub snapshot', item.stars.toLocaleString('en-US') + ' stars on ' + item.reviewed + '. Review the publisher, host and license before use.');
    }
    const source = get('source');
    source.href = item.url;
    source.textContent = item.id === 'decision-lab' ? 'Start the lab →' : item.kind === 'Extension' ? 'See install guide ↗' : item.download ? 'View instructions ↗' : 'Open resource ↗';
    const download = get('download');
    download.hidden = !item.download;
    download.href = item.download || item.url;
    download.textContent = item.kind === 'Skill' ? 'Open SKILL.md ↗' : 'Download ZIP ↓';
    get('context').textContent = item.source + ' · ' + item.mode +
        (item.command ? ' · Review the setup instructions before running commands.' : '') +
        (item.kind === 'Extension' ? ' · Drafts go to your configured Foundry deployment. Charges may apply.' : '');
    if (location.hash !== '#item-' + item.id) history.replaceState(null, '', '#item-' + item.id);
    if (!dialog.open) dialog.showModal();
}
function browsePicks() {
    type = query.value = host.value = '';
    savedOnly = false;
    sort.selectedIndex = 2;
    render(true);
    get('browse').scrollIntoView();
}
function fromLink() {
    if (location.hash === '#picks') browsePicks();
    const item = items.find(x => '#item-' + x.id === location.hash);
    if (item) openItem(item);
    else if (dialog.open) dialog.close();
}
get('picks').onclick = e => {
    e.preventDefault();
    browsePicks();
    history.replaceState(null, '', '#picks');
};
get('link').onclick = e => copy(e.currentTarget, location.href);
get('close').onclick = () => dialog.close();
dialog.onclose = () => {
    if (location.hash.startsWith('#item-')) history.replaceState(null, '', location.pathname + location.search + (sort.selectedIndex === 2 ? '#picks' : ''));
};
window.addEventListener('hashchange', fromLink);
get('switch').onclick = () => {
    const button = get('switch');
    const show = button.getAttribute('aria-pressed') !== 'true';
    button.setAttribute('aria-pressed', show);
    button.textContent = show ? '← Original draft' : 'See the rewrite →';
    get('shot').src = show ? 'work-result.webp' : 'work-filled.webp';
    get('shot').alt = show ? 'Rewritten request with constraints and an Undo control' : 'Draft Windows update request in Copilot Cowork';
};
get('saved').onclick = () => { savedOnly = !savedOnly; render(true); };
for (const el of [query, host, sort]) el.addEventListener('input', () => render(true));
for (const id of ['next','prev']) get(id).onclick = () => {
    page += id === 'next' ? 1 : -1;
    render();
    get('browse').scrollIntoView();
};
document.addEventListener('keydown', e => {
    if (e.key === '/' && !dialog.open && !e.ctrlKey && !e.metaKey && !e.altKey && !e.target.matches('input,select,textarea')) {
        e.preventDefault();
        query.focus();
    }
});
fetch('./catalog.json').then(response => {
    if (!response.ok) throw new Error();
    return response.json();
}).then(data => {
    items = data.map(x => ({...x, index: [x.id,x.title,x.kind,x.host,x.summary,x.tags,x.source].join(' ').toLowerCase()}));
    for (const id of ids) if (!items.some(x => x.id === id)) ids.delete(id);
    for (const name of [...new Set(items.map(x => x.host))].sort()) host.add(new Option(name,name));
    get('start').onclick = () => openItem(items.find(x => x.id === 'microsoft-365-agent'));
    if (location.hash === '#picks') sort.selectedIndex = 2;
    render();
    fromLink();
}).catch(() => {
    get('grid').replaceChildren(node('p','Could not load catalog data. Reload the page or open the JSON link below.'));
});
