'use strict';
const get = id => document.getElementById(id);
function el(tag, label, cls) {
    const target = document.createElement(tag);
    if (label) target.textContent = label;
    if (cls) target.className = cls;
    return target;
}
const rounds = ['Quick round', 'The workday', 'Agents and operations'];
const answers = new Map();
const base = location.origin + location.pathname;
let cases = [];
const timers = new WeakMap();

async function copy(button, text) {
    const label = button.dataset.label ||= button.textContent;
    try {
        await navigator.clipboard.writeText(text);
        button.textContent = 'Copied ✓';
        clearTimeout(timers.get(button));
        timers.set(button, setTimeout(() => { button.textContent = label; }, 1600));
    } catch { window.prompt('Copy this text', text); }
}

function showIndex(active) {
    const list = get('cases');
    list.replaceChildren();
    cases.forEach((c, i) => {
        if (i % 5 === 0) list.append(el('h3', rounds[i / 5]));
        const button = el('button');
        const done = answers.has(i);
        const hit = answers.get(i) === c.correct;
        button.append(el('span', done ? hit ? '✓' : '×' : String(i+1), done ? hit ? 'hit' : 'miss' : ''), c.app);
        if (active === i) button.setAttribute('aria-current', 'step');
        button.setAttribute('aria-label', 'Case ' + (i+1) + ', ' + c.app + (done ? hit ? ', correct' : ', missed' : ''));
        button.onclick = () => show(i);
        list.append(button);
    });
    get('progress').textContent = answers.size + ' / ' + cases.length + ' done';
}

function show(i, focus = 'title') {
    const c = cases[i];
    const done = answers.has(i);
    const chosen = answers.get(i);
    get('board').hidden = false;
    get('result').hidden = true;
    get('restart').hidden = answers.size === 0;
    get('share').hidden = false;
    history.replaceState(null, '', '#' + c.skill);
    get('topic').textContent = c.app;
    get('counter').textContent = 'Case ' + (i+1) + ' of ' + cases.length;
    get('title').textContent = c.title;
    get('evidence').textContent = c.context;
    get('ask').textContent = c.question;
    get('copy').onclick = () => copy(get('copy'), c.context + '\n\n' + c.question);
    get('share').onclick = () => copy(get('share'), base + '#' + c.skill);
    get('answers').replaceChildren(...c.choices.map((text, j) => {
        const button = el('button', '', 'answer');
        const badge = el('b');
        badge.append(el('i', 'AB'[j]));
        if (done) {
            button.disabled = true;
            if (j === c.correct) {
                button.classList.add('correct');
                badge.append(chosen === j ? 'Your pick · Correct' : 'Correct answer');
            } else if (chosen === j) {
                button.classList.add('wrong');
                badge.append('Your pick · Missed');
            }
        }
        button.append(badge, el('span', text));
        button.onclick = () => {
            if (answers.has(i)) return;
            answers.set(i, j);
            show(i, 'feedback');
        };
        return button;
    }));
    get('feedback').hidden = !done;
    if (done) {
        get('verdict').textContent = chosen === c.correct ? 'Correct. Here’s why.' : 'Look again at answer ' + 'AB'[c.correct] + '.';
        get('why').textContent = c.reason;
        get('rubric').textContent = c.rubric;
        get('skill').href = './#item-' + c.skill;
        get('next').textContent = answers.size === cases.length ? 'See results →' : 'Next case →';
        get('next').onclick = () => {
            for (let offset=1; offset <= cases.length; offset++) {
                const next = (i + offset) % cases.length;
                if (!answers.has(next)) return show(next);
            }
            finish();
        };
    }
    showIndex(i);
    if (focus) {
        get(focus).focus({preventScroll:true});
        (focus === 'title' ? get('board') : get(focus)).scrollIntoView({block:focus === 'title' ? 'start' : 'nearest'});
    }
}

function finish() {
    get('result').hidden = false;
    get('board').hidden = get('share').hidden = true;
    history.replaceState(null, '', location.pathname);
    const misses = cases.filter((c,i) => answers.get(i) !== c.correct);
    const score = (cases.length - misses.length) + ' / ' + cases.length;
    get('score').textContent = score + ' correct';
    get('recap').textContent = misses.length ? 'Revisit the evidence for the cases you missed.' : 'Every decision matched the evidence. Try one of the prompts with your own agent.';
    get('review').replaceChildren(...misses.map(c => {
        const button = el('button', c.app + ' ↗', 'btn');
        button.onclick = () => show(cases.indexOf(c));
        return button;
    }));
    get('challenge').onclick = () => copy(get('challenge'), 'I scored ' + score + ' on the Copilot Decision Lab. Which Microsoft 365 answers would you trust? ' + base);
    get('score').focus();
}
function fromLink() {
    const idx = cases.findIndex(c => '#' + c.skill === location.hash);
    show(Math.max(0,idx), null);
}
fetch('./cases.json').then(response => {
    if (!response.ok) throw new Error();
    return response.json();
}).then(data => {
    cases = data;
    get('restart').onclick = () => { answers.clear(); show(0); };
    get('share').disabled = false;
    get('status').textContent = '';
    window.addEventListener('hashchange', fromLink);
    fromLink();
}).catch(() => {
    get('status').textContent = 'Could not load cases. Reload the page or use the JSON download below.';
});
