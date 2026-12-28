import { lessons, examsList, tfSets, mixedBank } from './e0.js';
import { revision, revisionExtra } from './revision.js';

const LETTERS = 'ABCD';
const app = document.getElementById('app');

/* ----------------------------------------------------------------- storage */

function load(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        if (!raw) return fallback;
        const value = JSON.parse(raw);
        return value && typeof value === 'object' ? value : fallback;
    } catch (error) {
        return fallback;
    }
}

function save(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        /* storage may be unavailable; the page still works in memory */
    }
}

const examKey = (id) => `hum.v1.exam.${id}`;
const lessonKey = (id) => `hum.v1.lesson.${id}`;
const THEME_KEY = 'hum:theme';
const QC_KEY = 'hum:qc';
const tfKey = (id) => `hum.v1.tf.${id}`;
const mixedKey = 'hum.v1.mixed.m1';

/* ------------------------------------------------------------------- utils */

function esc(text) {
    return String(text).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

function clock(seconds) {
    const total = Math.max(0, Math.floor(seconds));
    const m = Math.floor(total / 60);
    const s = total % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function pad(str, length, char) {
    const value = typeof str === 'string' ? str : '';
    return value.padEnd(length, char).slice(0, length);
}

function lessonCount(lesson) {
    return lesson.parts.reduce((n, part) => n + part.questions.length, 0);
}

function answeredIn(lesson) {
    const stored = load(lessonKey(lesson.id), { p: {} });
    let answered = 0;
    let correct = 0;
    lesson.parts.forEach((part) => {
        const answers = pad((stored.p || {})[part.id], part.questions.length, '-');
        part.questions.forEach((q, i) => {
            if (answers[i] !== '-') {
                answered += 1;
                if (answers[i] === LETTERS[q.correct]) correct += 1;
            }
        });
    });
    return { answered, correct, total: lessonCount(lesson) };
}

function overall() {
    let answered = 0;
    let correct = 0;
    let total = 0;
    lessons.forEach((lesson) => {
        const row = answeredIn(lesson);
        answered += row.answered;
        correct += row.correct;
        total += row.total;
    });
    return { answered, correct, total };
}

function examScore(exam) {
    const state = load(examKey(exam.id), null);
    if (!state || !state.d) return null;
    const answers = pad(state.a, exam.questions.length, '-');
    let correct = 0;
    exam.questions.forEach((q, i) => {
        if (answers[i] === LETTERS[q.correct]) correct += 1;
    });
    return { correct, total: exam.questions.length, seconds: state.s || 0 };
}

/* ------------------------------------------------------- true / false bank */

function tfCount() {
    return tfSets.reduce((n, set) => n + set.items.length, 0);
}

function tfState(set) {
    const total = set.items.length;
    const state = load(tfKey(set.id), { a: '-'.repeat(total), d: 0 });
    const answers = pad(state.a, total, '-');
    let correct = 0;
    let answered = 0;
    set.items.forEach((item, i) => {
        if (answers[i] === '-') return;
        answered += 1;
        if ((answers[i] === 'T') === item.answer) correct += 1;
    });
    return { answers, answered, correct, wrong: answered - correct, total, done: !!state.d };
}

function tfItemHTML(item, no, total, chosen) {
    const answered = chosen !== '-';
    const isRight = answered && (chosen === 'T') === item.answer;
    const options = [
        ['T', 'True'],
        ['F', 'False'],
    ]
        .map(([key, label]) => {
            let state = '';
            if (answered) {
                if ((key === 'T') === item.answer) state = 'right';
                else if (key === chosen) state = 'wrong';
                else state = 'fade';
            }
            return `<button type="button" class="opt ${state}" data-tf="${key}" ${answered ? 'disabled' : ''}>
                <span class="letter">${key}</span><span class="opt-text">${label}</span></button>`;
        })
        .join('');
    const tag = answered
        ? `<span class="tag ${isRight ? 'ok' : 'bad'}">${isRight ? 'Correct' : 'Wrong'}</span>`
        : '<span class="tag">Not answered</span>';
    const feedback = answered
        ? `<div class="fb ${isRight ? 'ok' : 'bad'}">
             <p class="fb-title">${isRight ? 'Correct answer' : `Wrong - the statement is ${item.answer ? 'true' : 'false'}`}</p>
             <p class="fb-why">${esc(item.why)}</p>
             <p class="fb-ref">${esc(item.ref)}</p>
           </div>`
        : '';
    return `<div class="q">
        <div class="q-top"><span class="q-no">Statement ${no} of ${total}</span>${tag}</div>
        <p class="q-stem">${esc(item.stem)}</p>
        <div class="opts">${options}</div>
        ${feedback}
      </div>`;
}

/* ------------------------------------------------------------------- theme */

function currentTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
}

function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    save(THEME_KEY, theme);
    const btn = document.getElementById('theme-btn');
    if (btn) btn.innerHTML = icon(theme === 'dark' ? 'sun' : 'moon');
}

/* -------------------------------------------------------------------- icons */

const ICONS = {
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M19 18v3H6.5"/>',
    search: '<circle cx="11" cy="11" r="6"/><path d="m20 20-4.2-4.2"/>',
    moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    chev: '<path d="m9 6 6 6-6 6"/>',
    check: '<path d="m5 12 5 5 9-10"/>',
    exam: '<path d="M7 3h10a2 2 0 0 1 2 2v16l-7-3-7 3V5a2 2 0 0 1 2-2z"/>',
    resume: '<path d="M8 5v14l11-7z"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    play: '<path d="M8 5v14l11-7z"/>',
    pause: '<path d="M9 5v14M15 5v14"/>',
};

function icon(name, cls = '') {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" class="${cls}" aria-hidden="true">${ICONS[name] || ''}</svg>`;
}

/* ------------------------------------------------- spoken lecture summary */

/* Arabic spoken summary, one file per lecture, in course order. A lecture with
   no entry simply shows no player. */
const AUDIO = {
    lec1: 'audio/hum-01.m4a',
    lec2: 'audio/hum-02.m4a',
    lec3a: 'audio/hum-03.m4a',
    lec3b: 'audio/hum-04.m4a',
    lec4: 'audio/hum-05.m4a',
    lec5: 'audio/hum-06.m4a',
    lec6: 'audio/hum-07.m4a',
    lec7: 'audio/hum-08.m4a',
    lec8: 'audio/hum-09.m4a',
    lec9: 'audio/hum-10.m4a',
    leclaws: 'audio/hum-11.m4a',
    bus1: 'audio/hum-12.m4a',
    bus2: 'audio/hum-13.m4a',
    bus3: 'audio/hum-14.m4a',
    bus4: 'audio/hum-15.m4a',
    bus5: 'audio/hum-16.m4a',
};

let lessonAudio = null;
let lessonAudioFor = null;

function audioPill(lessonId) {
    const live = lessonAudio && lessonAudioFor === lessonId;
    const playing = live && !lessonAudio.paused;
    const known = live && Number.isFinite(lessonAudio.duration) && lessonAudio.duration > 0;
    const pct = known ? (lessonAudio.currentTime / lessonAudio.duration) * 100 : 0;
    const label = playing ? clock(lessonAudio.currentTime) : known ? clock(lessonAudio.duration) : 'Listen';
    return `<button type="button" class="listen-mini${playing ? ' on' : ''}" data-listen="${lessonId}" aria-label="Listen to the Arabic summary of this lecture" style="--p:${pct.toFixed(1)}%">${icon(playing ? 'pause' : 'play')}<span class="lm-time">${label}</span></button>`;
}

function paintPill(pill) {
    if (!pill || !lessonAudio) return;
    const playing = !lessonAudio.paused;
    const known = Number.isFinite(lessonAudio.duration) && lessonAudio.duration > 0;
    const pct = known ? (lessonAudio.currentTime / lessonAudio.duration) * 100 : 0;
    pill.classList.toggle('on', playing);
    pill.style.setProperty('--p', pct.toFixed(1) + '%');
    const label = playing ? clock(lessonAudio.currentTime) : known ? clock(lessonAudio.duration) : 'Listen';
    pill.innerHTML = icon(playing ? 'pause' : 'play') + `<span class="lm-time">${label}</span>`;
}

function pillFor(lessonId) {
    return document.querySelector(`.listen-mini[data-listen="${lessonId}"]`);
}

function toggleListen(lessonId) {
    if (!AUDIO[lessonId]) return;
    if (!lessonAudio || lessonAudioFor !== lessonId) {
        if (lessonAudio) lessonAudio.pause();
        lessonAudio = new Audio();
        lessonAudio.preload = 'metadata';
        lessonAudio.src = AUDIO[lessonId];
        lessonAudioFor = lessonId;
        lessonAudio.addEventListener('loadedmetadata', () => paintPill(pillFor(lessonAudioFor)));
        lessonAudio.addEventListener('timeupdate', () => paintPill(pillFor(lessonAudioFor)));
        lessonAudio.addEventListener('ended', () => {
            const pill = pillFor(lessonAudioFor);
            if (!pill) return;
            pill.classList.remove('on');
            pill.style.setProperty('--p', '0%');
            pill.innerHTML = icon('play') + `<span class="lm-time">${clock(lessonAudio.duration || 0)}</span>`;
        });
        lessonAudio.play();
    } else if (lessonAudio.paused) {
        lessonAudio.play();
    } else {
        lessonAudio.pause();
    }
    paintPill(pillFor(lessonId));
}

document.addEventListener('click', (event) => {
    const pill = event.target.closest('.listen-mini');
    if (!pill) return;
    event.preventDefault();
    toggleListen(pill.dataset.listen);
});

/* --------------------------------------------------------------- rendering */

function blocksHTML(blocks) {
    return blocks
        .map((block) => {
            if (block.k === 'p') return `<p class="p">${esc(block.text)}</p>`;
            if (block.k === 'bullets')
                return `<ul class="bullets">${block.items.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>`;
            if (block.k === 'key') return `<p class="key">${esc(block.text)}</p>`;
            if (block.k === 'note') return `<div class="note"><span class="note-label">Note</span><p>${esc(block.text)}</p></div>`;
            return `<div class="table-wrap"><table class="table"><thead><tr>${block.head
                .map((cell) => `<th>${esc(cell)}</th>`)
                .join('')}</tr></thead><tbody>${block.rows
                .map((row) => `<tr>${row.map((cell) => `<td>${esc(cell)}</td>`).join('')}</tr>`)
                .join('')}</tbody></table></div>`;
        })
        .join('');
}

function questionHTML(q, no, total, chosen) {
    const answered = chosen !== '-';
    const isRight = chosen === LETTERS[q.correct];
    const labels = q.tf ? ['True', 'False'] : q.options;
    const options = labels
        .map((option, index) => {
            let state = '';
            if (answered) {
                if (index === q.correct) state = 'right';
                else if (LETTERS[index] === chosen) state = 'wrong';
                else state = 'fade';
            }
            return `<button type="button" class="opt ${state}" data-pick="${index}" ${answered ? 'disabled' : ''}>
                <span class="letter">${q.tf ? (index === 0 ? 'T' : 'F') : LETTERS[index]}</span><span class="opt-text">${esc(option)}</span></button>`;
        })
        .join('');
    const tag = answered
        ? `<span class="tag ${isRight ? 'ok' : 'bad'}">${isRight ? 'Correct' : 'Wrong'}</span>`
        : '<span class="tag">Not answered</span>';
    const feedback = answered
        ? `<div class="fb ${isRight ? 'ok' : 'bad'}">
             <p class="fb-title">${isRight ? 'Correct answer' : q.tf ? `Wrong - the statement is ${q.correct === 0 ? 'true' : 'false'}` : `Wrong - the answer is ${LETTERS[q.correct]}`}</p>
             <p class="fb-why">${esc(q.why)}</p>
             <p class="fb-ref">${esc(q.ref)}</p>
           </div>`
        : '';
    return `<div class="q">
        <div class="q-top"><span class="q-no">Question ${no} of ${total}</span>${tag}</div>
        <p class="q-stem">${esc(q.stem)}</p>
        <div class="opts">${options}</div>
        ${feedback}
      </div>`;
}

function scoreHTML(title, correct, wrong, unanswered, retryLabel) {
    const total = correct + wrong + unanswered;
    const pct = total ? Math.round((correct / total) * 100) : 0;
    return `<div class="score">
        <p class="score-label">${esc(title)}</p>
        <p class="score-big">${correct}<span class="score-of"> / ${total}</span></p>
        <p class="score-pct">${pct}% correct</p>
        <div class="stats">
            <div class="stat ok"><span class="stat-n">${correct}</span><span class="stat-l">Correct</span></div>
            <div class="stat bad"><span class="stat-n">${wrong}</span><span class="stat-l">Wrong</span></div>
            <div class="stat"><span class="stat-n">${unanswered}</span><span class="stat-l">Unanswered</span></div>
        </div>
        ${wrong > 0 && retryLabel ? `<button type="button" class="btn primary" data-act="retry">${esc(retryLabel)}</button>` : ''}
      </div>`;
}

/* --------------------------------------------------------------- chrome */

function topbar(active) {
    const items = [
        ['#/', 'Overview', 'home'],
        ['#/lectures', 'Lectures', 'lectures'],
        ['#/exams', 'Exams', 'exams'],
        ['#/tf', 'True/False', 'tf'],
        ['#/mixed', 'Mixed', 'mixed'],
        ['#/revision', 'Revision', 'revision'],
    ];
    return `<header class="topbar">
        <button type="button" class="iconbtn menu" data-act="drawer" aria-label="Open the lecture list">${icon('menu')}</button>
        <a class="brand" href="#/">
            <span class="brandmark">${icon('book', '')}</span>
            <span class="brandname"><span class="brand-long">Ethics &amp; Business · </span>HUM x71</span>
        </a>
        <nav class="topnav">${items
            .map(([href, label, key]) => `<a href="${href}" class="${active === key ? 'on' : ''}">${label}</a>`)
            .join('')}</nav>
        <div class="topsearch">
            ${icon('search')}
            <input id="search" type="search" placeholder="Search lectures and exams" aria-label="Search lectures and exams" autocomplete="off">
        </div>
        <button type="button" class="iconbtn" id="theme-btn" data-act="theme" aria-label="Switch between light and dark">${icon(currentTheme() === 'dark' ? 'sun' : 'moon')}</button>
    </header>`;
}

function sidebarHTML(activeId) {
    const all = overall();
    const pct = all.total ? Math.round((all.answered / all.total) * 100) : 0;
    const next = lessons.find((lesson) => answeredIn(lesson).answered < lessonCount(lesson)) || lessons[0];
    const rows = lessons
        .map((lesson, index) => {
            const row = answeredIn(lesson);
            const done = row.answered === row.total && row.total > 0;
            return `<a class="side-item ${lesson.id === activeId ? 'on' : ''} ${done ? 'done' : ''}" href="#/lecture/${lesson.id}">
                <span class="side-num">${done ? icon('check') : index + 1}</span>
                <span class="side-title">${esc(lesson.title)}</span>
                <span class="side-count">${row.answered}/${row.total}</span>
            </a>`;
        })
        .join('');
    return `<div class="card pad-sm">
        <div class="side-head">
            <span class="eyebrow" style="margin:0">Course progress</span>
            <span class="side-count">${all.answered} of ${all.total}</span>
        </div>
        <div class="side-progress"><i style="width:${pct}%"></i></div>
        <a class="btn primary small side-go" href="#/lecture/${next.id}">${icon('resume')} <span>${all.answered ? 'Resume' : 'Start'} · ${esc(next.no)}</span></a>
        <div class="side-list" style="margin-top:14px">${rows}</div>
        <hr class="hr">
        <a class="side-item" href="#/exams"><span class="side-num">${icon('exam')}</span><span class="side-title">Exams</span><span class="side-count">${examsList.length}</span></a>
        <a class="side-item" href="#/tf"><span class="side-num">${icon('check')}</span><span class="side-title">True/False practice</span><span class="side-count">${tfCount()}</span></a>
        <a class="side-item" href="#/mixed"><span class="side-num">${icon('exam')}</span><span class="side-title">Mixed bank</span><span class="side-count">${mixedBank.questions.length}</span></a>
    </div>`;
}

function quickCheckHTML() {
    const bank = [];
    lessons.forEach((lesson) => {
        lesson.parts.forEach((part) => {
            part.questions.forEach((q) => bank.push({ lesson, part, q }));
        });
    });
    if (!bank.length) return '';
    const state = load(QC_KEY, { i: 0, a: '-' });
    const index = Math.min(Math.max(0, state.i | 0), bank.length - 1);
    const item = bank[index];
    const chosen = typeof state.a === 'string' ? state.a : '-';
    const answered = chosen !== '-';
    const isRight = answered && chosen === LETTERS[item.q.correct];
    const qcLabels = item.q.tf ? ['True', 'False'] : item.q.options;
    const options = qcLabels
        .map((option, i) => {
            let cls = '';
            if (answered) {
                if (i === item.q.correct) cls = 'right';
                else if (LETTERS[i] === chosen) cls = 'wrong';
                else cls = 'fade';
            }
            return `<button type="button" class="opt ${cls}" data-qc="${i}" ${answered ? 'disabled' : ''}>
                <span class="letter">${item.q.tf ? (i === 0 ? 'T' : 'F') : LETTERS[i]}</span><span class="opt-text">${esc(option)}</span></button>`;
        })
        .join('');
    const fb = answered
        ? `<div class="qc-fb ${isRight ? 'ok' : 'bad'}">
             <b>${isRight ? 'Correct' : item.q.tf ? `Wrong - the statement is ${item.q.correct === 0 ? 'true' : 'false'}` : `Wrong - the answer is ${LETTERS[item.q.correct]}`}</b>
             <p class="fb-why" style="margin-top:5px">${esc(item.q.why)}</p>
             <a class="qc-src" href="#/lecture/${item.lesson.id}">Open ${esc(item.lesson.no)} · ${esc(item.lesson.title)}</a>
           </div>`
        : '';
    const dots = bank
        .slice(0, 8)
        .map((_, i) => `<i class="${i === index % 8 ? 'on' : ''}"></i>`)
        .join('');
    return `<div class="card qc">
        <div class="qc-head">
            <span class="eyebrow" style="margin:0">Quick check</span>
            <span class="side-count">${index + 1} / ${bank.length}</span>
        </div>
        <p class="qc-note">Practice only, drawn from the lecture question sets. Never from the exams.</p>
        <p class="qc-stem">${esc(item.q.stem)}</p>
        <div class="opts">${options}</div>
        ${fb}
        <div class="bar">
            ${answered ? `<button type="button" class="btn small" data-act="qc-next">Next question</button>` : ''}
            <span class="bar-note">${esc(item.lesson.no)}</span>
        </div>
        <div class="qc-dots">${dots}</div>
    </div>`;
}

function shell(active, mainHTML, activeId, bare = false) {
    app.classList.toggle('bare', !!bare);
    if (bare) {
        return `${topbar(active)}
    <div class="shell shell-bare">
        <main id="main">${mainHTML}</main>
    </div>`;
    }
    return `${topbar(active)}
    <div class="shell">
        <aside class="sidebar">${sidebarHTML(activeId)}</aside>
        <main id="main">${mainHTML}</main>
        <aside class="qc-col">${quickCheckHTML()}</aside>
    </div>
    <div class="scrim" id="scrim" hidden></div>
    <aside class="drawer" id="drawer" hidden>
        <div class="drawer-head">
            <span class="drawer-title">HUM x71</span>
            <button type="button" class="iconbtn" data-act="drawer-close" aria-label="Close the lecture list">${icon('close')}</button>
        </div>
        ${sidebarHTML(activeId)}
    </aside>`;
}

/* -------------------------------------------------------------------- home */

function renderHome() {
    const all = overall();
    const pct = all.total ? Math.round((all.answered / all.total) * 100) : 0;
    const examTotal = examsList.reduce((n, exam) => n + exam.questions.length, 0);
    const mixedRow = mixedState();
    const lectureRows = lessons
        .map((lesson, index) => {
            const row = answeredIn(lesson);
            const done = row.answered === row.total && row.total > 0;
            const p = row.total ? Math.round((row.answered / row.total) * 100) : 0;
            return `<a class="lec-card" href="#/lecture/${lesson.id}">
                <div class="lec-top">
                    <div>
                        <p class="eyebrow" style="margin:0 0 4px">${esc(lesson.no)}</p>
                        <p class="lec-title">${esc(lesson.title)}</p>
                        <p class="lec-meta">${lesson.parts.length} parts · ${row.total} questions${done ? ' · complete' : ''}</p>
                    </div>
                    <span class="medallion">${done ? icon('check') : index + 1}</span>
                </div>
                <div class="lec-bar"><i style="width:${p}%"></i></div>
            </a>`;
        })
        .join('');
    app.innerHTML = shell(
        'home',
        `<div class="card">
            <p class="eyebrow">HUM x71 · final on Wednesday 30 December</p>
            <h1 class="h1">Engineering Law, Ethics and Business Foundations</h1>
            <p class="lead">Sixteen lectures as study pages, questions after every part marked on the spot with an explanation, five exams that end with a score, and a mixed bank across all sixteen at paper difficulty. Everything is written from your own course files.</p>
            <p class="p">Paper shape, from your own practice books: the finals run 90 questions, 60 True/False on Ethics and Law plus 30 multiple choice on Business; the midterm-2 papers run 40 questions, 25 True/False on Ethics and Law plus 15 multiple choice on Business.</p>
            <hr class="hr">
            <div class="stats">
                <div class="stat"><span class="stat-n">${lessons.length}</span><span class="stat-l">Lectures</span></div>
                <div class="stat"><span class="stat-n">${all.total}</span><span class="stat-l">Lecture questions</span></div>
                <div class="stat"><span class="stat-n">${examTotal}</span><span class="stat-l">Exam questions</span></div>
            </div>
            <div class="side-head"><span class="eyebrow" style="margin:0">Your progress</span><span class="side-count">${all.answered} of ${all.total} · ${pct}%</span></div>
            <div class="side-progress"><i style="width:${pct}%"></i></div>
            <p class="muted" style="font-size:14px;margin:0">${all.answered ? `${all.correct} correct so far.` : 'Nothing answered yet. Start with Lecture 1 and the questions open as you go.'}</p>
        </div>
        <h2 class="h2" style="margin:26px 0 12px">Lectures</h2>
        ${lectureRows}
        <h2 class="h2" style="margin:26px 0 12px">Exams</h2>
        ${examsList
            .map((exam) => {
                const score = examScore(exam);
                return `<a class="exam-card" href="#/exam/${exam.id}">
                    <p class="lec-title">${esc(exam.title)}</p>
                    <p class="lec-meta">${esc(exam.scope)}</p>
                    <div class="exam-meta">
                        <span class="chip">${exam.questions.length} questions</span>
                        ${score ? `<span class="chip ok">Previous score ${score.correct}/${score.total}</span>` : '<span class="chip amber">Not taken yet</span>'}
                    </div>
                </a>`;
            })
            .join('')}
        <h2 class="h2" style="margin:26px 0 12px">True/False practice</h2>
        <p class="muted" style="font-size:14px;margin:0 0 12px">${tfCount()} statements on Ethics and Law, in four sets of ${tfSets[0].items.length}. Each one answers True or False, locks as you pick, and shows the reason and its slide at once. Separate from the five exams, with its own progress.</p>
        ${tfSets
            .map((set) => {
                const row = tfState(set);
                return `<a class="exam-card" href="#/tf/${set.id}">
                    <p class="lec-title">${esc(set.title)}</p>
                    <p class="lec-meta">${esc(set.scope)}</p>
                    <div class="exam-meta">
                        <span class="chip">${set.items.length} statements</span>
                        ${row.answered ? `<span class="chip ok">${row.answered} answered · ${row.correct} correct</span>` : '<span class="chip amber">Not started</span>'}
                    </div>
                </a>`;
            })
            .join('')}
        <h2 class="h2" style="margin:26px 0 12px">Mixed practice bank</h2>
        <p class="muted" style="font-size:14px;margin:0 0 12px">${mixedBank.questions.length} questions across all sixteen lectures, at the difficulty of the real paper: long scenario stems, options that are half true, and the traps that catch a half-remembered fact. It has its own store and its own score, and it is separate from the five exams and the True/False sets.</p>
        <a class="exam-card" href="#/mixed">
            <p class="lec-title">${esc(mixedBank.title)}</p>
            <p class="lec-meta">${esc(mixedBank.scope)}</p>
            <div class="exam-meta">
                <span class="chip">${mixedBank.questions.length} questions</span>
                ${mixedRow.answered ? `<span class="chip ok">${mixedRow.correct} of ${mixedRow.answered} correct${mixedRow.done ? ' · finished' : ''}</span>` : '<span class="chip amber">Not started</span>'}
            </div>
        </a>
        <div class="card" style="margin-top:20px">
            <p class="eyebrow">Gaps in the source</p>
            <p class="p">The Egyptian laws file is entirely scanned images in Arabic with no text layer, so the text coming out of it is thin. I read it by OCR and its pages cover arbitration, labour, the environment (Law 4 of 1994), intellectual property, the regulation of companies (Law 159 of 1981), contracting by public bodies, and trade unions. The lecture is written at the level of headings and concepts, without article numbers, because OCR distorts numbers.</p>
            <p class="p">There are no audio or video recordings, so the pages are written from the slides. The revision files cover the second midterm only (lectures 6 to 9 and business 4 and 5), so lectures 1 to 5 and business 1 to 3 come from the slides alone.</p>
        </div>`
    );
}

function renderLecturesIndex() {
    app.innerHTML = shell(
        'lectures',
        `<div class="card"><p class="eyebrow">Lectures</p><h1 class="h1">All sixteen, in course order</h1><p class="lead">Each lecture opens as a page with its parts as collapsible sections, and every part carries its own question set.</p></div>
        ${lessons
            .map((lesson, index) => {
                const row = answeredIn(lesson);
                const done = row.answered === row.total && row.total > 0;
                const p = row.total ? Math.round((row.answered / row.total) * 100) : 0;
                return `<a class="lec-card" href="#/lecture/${lesson.id}">
                    <div class="lec-top">
                        <div>
                            <p class="eyebrow" style="margin:0 0 4px">${esc(lesson.no)}</p>
                            <p class="lec-title">${esc(lesson.title)}</p>
                            <p class="lec-meta">${lesson.parts.length} parts · ${row.total} questions · ${row.answered} answered${done ? ' · complete' : ''}</p>
                        </div>
                        <span class="medallion">${done ? icon('check') : index + 1}</span>
                    </div>
                    <div class="lec-bar"><i style="width:${p}%"></i></div>
                </a>`;
            })
            .join('')}`
    );
}

/* ------------------------------------------------------------------ lesson */

const lessonCursor = {};

function renderLesson(id) {
    const lesson = lessons.find((item) => item.id === id);
    if (!lesson) return renderMissing();
    const stored = load(lessonKey(id), { p: {} });
    const total = lessonCount(lesson);
    const row = answeredIn(lesson);

    const partsHTML = lesson.parts
        .map((part) => {
            const answers = pad((stored.p || {})[part.id], part.questions.length, '-');
            const cursor = Math.min(lessonCursor[part.id] || 0, part.questions.length - 1);
            const answered = part.questions.filter((q, i) => answers[i] !== '-').length;
            const correct = part.questions.filter((q, i) => answers[i] === LETTERS[q.correct]).length;
            const done = answered === part.questions.length;
            const open = done || cursor > 0 || answered > 0 || lesson.parts.indexOf(part) === 0;
            return `<details class="part" data-part="${part.id}" ${open ? 'open' : ''}>
                <summary>
                    ${icon('chev', 'part-chev')}
                    <span class="part-title">${esc(part.title)}</span>
                    <span class="part-count">${answered}/${part.questions.length}</span>
                </summary>
                <div class="part-body">
                    ${blocksHTML(part.blocks)}
                    ${questionHTML(part.questions[cursor], cursor + 1, part.questions.length, answers[cursor] || '-')}
                    <div class="bar">
                        <button type="button" class="btn" data-act="prev" ${cursor === 0 ? 'disabled' : ''}>Previous</button>
                        <button type="button" class="btn" data-act="next" ${cursor === part.questions.length - 1 ? 'disabled' : ''}>Next</button>
                        <span class="bar-note">${answered} of ${part.questions.length} answered</span>
                    </div>
                    ${done ? scoreHTML('Score for this part', correct, answered - correct, 0, 'Retry the wrong questions') : ''}
                </div>
            </details>`;
        })
        .join('');

    const p = total ? Math.round((row.answered / total) * 100) : 0;
    app.innerHTML = shell(
        'lectures',
        `<div class="card">
            <p class="eyebrow">${esc(lesson.no)}</p>
            <h1 class="h1">${esc(lesson.title)}</h1>
            <p class="lead">${esc(lesson.summary)}</p>
            <hr class="hr">
            <p class="muted" style="font-size:13px;margin:0 0 10px">Source: ${esc(lesson.source)}</p>
            <div class="side-head"><span class="side-count">${row.answered} of ${total} questions</span><span class="side-count">${p}%</span></div>
            <div class="side-progress"><i style="width:${p}%"></i></div>
        </div>
        ${AUDIO[lesson.id] ? `<div class="lesson-bar">${audioPill(lesson.id)}</div>` : ''}
        ${lesson.gap ? `<div class="gap-note"><b>Missing from the source</b>${esc(lesson.gap)}</div>` : ''}
        ${partsHTML}
        <div class="card">
            <p class="eyebrow">Lecture score</p>
            ${row.answered === total && total > 0
                ? scoreHTML(`All ${esc(lesson.no)} questions answered`, row.correct, row.answered - row.correct, 0, '')
                : `<p class="p">You have answered ${row.answered} of ${total} questions in this lecture. Each answer locks as you pick it, and your progress is kept if you close the page and come back.</p>
                   <a class="btn" href="#/lectures">Back to the lecture list</a>`}
        </div>`,
        id
    );
}

/* -------------------------------------------------------------------- exam */

let examTimer = null;
let examStart = Date.now();
let examIndex = 0;
let showGrid = true;

function examElapsed(state) {
    return state.d ? state.s : state.s + (Date.now() - examStart) / 1000;
}

function renderExamsIndex() {
    app.innerHTML = shell(
        'exams',
        `<div class="card"><p class="eyebrow">Exams</p><h1 class="h1">Five papers, marked at the end</h1><p class="lead">Each exam has its own store, separate from the lecture sets. Long scenario questions, a question grid, flags, and a score screen once you finish.</p></div>
        ${examsList
            .map((exam) => {
                const score = examScore(exam);
                return `<a class="exam-card" href="#/exam/${exam.id}">
                    <p class="lec-title">${esc(exam.title)}</p>
                    <p class="lec-meta">${esc(exam.scope)}</p>
                    <div class="exam-meta">
                        <span class="chip">${exam.questions.length} questions</span>
                        ${score ? `<span class="chip ok">Previous score ${score.correct}/${score.total} · ${clock(score.seconds)}</span>` : '<span class="chip amber">Not taken yet</span>'}
                    </div>
                </a>`;
            })
            .join('')}`
    );
}

function renderExam(id) {
    const exam = examsList.find((item) => item.id === id);
    if (!exam) return renderMissing();
    const total = exam.questions.length;
    const keys = exam.questions.map((q) => LETTERS[q.correct]);
    const state = load(examKey(id), { a: '-'.repeat(total), f: '0'.repeat(total), s: 0, d: 0 });
    const answers = pad(state.a, total, '-');
    const flags = pad(state.f, total, '0');
    const done = !!state.d;

    if (done) {
        const correct = exam.questions.filter((q, i) => answers[i] === keys[i]).length;
        const answered = answers.split('').filter((a) => a !== '-').length;
        const review = exam.questions
            .map((q, i) => {
                const a = answers[i] || '-';
                const right = a === keys[i];
                const tag =
                    a === '-'
                        ? '<span class="tag">Unanswered</span>'
                        : right
                        ? '<span class="tag ok">Correct</span>'
                        : `<span class="tag bad">Wrong - you chose ${a}</span>`;
                return `<div class="rev"><div class="q-top"><span class="q-no">Question ${i + 1}</span>${tag}</div>
                    <p class="rev-stem">${esc(q.stem)}</p>
                    <p class="rev-right">Answer ${keys[i]}: ${esc(q.options[q.correct])}</p>
                    <p class="rev-why">${esc(q.why)}</p>
                    <p class="fb-ref">${esc(q.ref)}</p></div>`;
            })
            .join('');
        app.innerHTML = shell(
            'exams',
            `<div class="card">
                <p class="eyebrow">${esc(exam.scope)}</p>
                <h1 class="h1">${esc(exam.title)}</h1>
                <p class="lead">${total} questions · ${clock(state.s)}</p>
            </div>
            <div class="card">
                ${scoreHTML('Exam score', correct, answered - correct, total - answered, 'Retry only the wrong questions')}
                ${total - answered > 0 ? `<p class="p" style="margin-top:14px">${total - answered} questions are still unanswered. You can go back into the exam and finish them.</p>` : ''}
                <div class="bar"><button type="button" class="btn" data-act="resume">Back to the exam to finish</button></div>
            </div>
            <h2 class="h2" style="margin:22px 0 12px">Review every question</h2>
            <div class="review">${review}</div>`
        );
        bindExam(id, total, exam, true);
        return;
    }

    const cursor = Math.min(examIndex, total - 1);
    const answered = answers.split('').filter((a) => a !== '-').length;
    const grid = exam.questions
        .map((q, i) => {
            const a = answers[i] || '-';
            const stateName = a === '-' ? '' : a === keys[i] ? 'ok' : 'bad';
            const flagged = flags[i] === '1';
            return `<button type="button" class="gn ${stateName} ${flagged ? 'flag' : ''} ${i === cursor ? 'cur' : ''}" data-jump="${i}">${i + 1}</button>`;
        })
        .join('');
    app.innerHTML = shell(
        'exams',
        `<div class="card">
            <p class="eyebrow">${esc(exam.scope)}</p>
            <h1 class="h1">${esc(exam.title)}</h1>
            <p class="lead">${total} questions</p>
        </div>
        <div class="exam-top">
            <span class="clock" id="clock">${clock(examElapsed(state))}</span>
            <span class="exam-count">Answered ${answered} of ${total}</span>
            <button type="button" class="btn small" data-act="grid">${showGrid ? 'Hide grid' : 'Question grid'}</button>
        </div>
        ${showGrid
            ? `<div class="grid-wrap">
                 <div class="grid-head"><span>Question grid</span><span>${answered} of ${total}</span></div>
                 <div class="grid">${grid}</div>
                 <p class="legend"><span><i class="dot ok"></i> Correct</span><span><i class="dot bad"></i> Wrong</span><span><i class="dot flag"></i> Flagged</span><span><i class="dot"></i> Left</span></p>
               </div>`
            : ''}
        <div id="q-slot">${questionHTML(exam.questions[cursor], cursor + 1, total, answers[cursor] || '-')}</div>
        <div class="bar">
            <button type="button" class="btn" data-act="prev" ${cursor === 0 ? 'disabled' : ''}>Previous</button>
            <button type="button" class="btn" data-act="next" ${cursor === total - 1 ? 'disabled' : ''}>Next</button>
            <button type="button" class="btn" data-act="skip">Skip</button>
            <button type="button" class="btn ${flags[cursor] === '1' ? 'on' : ''}" data-act="flag">${flags[cursor] === '1' ? 'Clear flag' : 'Flag for review'}</button>
            <button type="button" class="btn primary" data-act="finish">Finish exam</button>
        </div>
        <p class="muted" style="font-size:13px;margin-top:14px">An answer locks as soon as you pick it, and right and wrong show immediately with an explanation. The clock counts up with no limit and closes nothing. Your progress saves itself.</p>`
    );
    bindExam(id, total, exam, false);
    if (examTimer) clearInterval(examTimer);
    examTimer = setInterval(() => {
        const node = document.getElementById('clock');
        if (node) node.textContent = clock(examElapsed(state));
    }, 1000);
}

function bindExam(id, total, exam, done) {
    const main = document.getElementById('main');
    if (!main) return;
    main.onclick = (event) => {
        const target = event.target.closest('button');
        if (!target || target.disabled) return;
        const state = load(examKey(id), { a: '-'.repeat(total), f: '0'.repeat(total), s: 0, d: 0 });
        const answers = pad(state.a, total, '-');
        const flags = pad(state.f, total, '0');
        const elapsed = examElapsed(state);
        const keys = exam.questions.map((q) => LETTERS[q.correct]);
        const cursor = Math.min(examIndex, total - 1);

        if (target.dataset.jump !== undefined) {
            examIndex = Number(target.dataset.jump);
            return renderExam(id);
        }
        if (target.dataset.act === 'resume') {
            save(examKey(id), { ...state, d: 0 });
            examStart = Date.now();
            return renderExam(id);
        }
        if (target.dataset.act === 'retry') {
            const kept = answers
                .split('')
                .map((a, i) => (a !== '-' && a === keys[i] ? a : '-'))
                .join('');
            save(examKey(id), { a: kept, f: flags, s: 0, d: 0 });
            examStart = Date.now();
            examIndex = kept.split('').findIndex((a) => a === '-');
            return renderExam(id);
        }
        if (done) return;
        if (target.dataset.pick !== undefined) {
            if (answers[cursor] !== '-') return;
            const next = answers.split('');
            next[cursor] = LETTERS[Number(target.dataset.pick)];
            save(examKey(id), { a: next.join(''), f: flags, s: elapsed, d: 0 });
            return renderExam(id);
        }
        if (target.dataset.act === 'next') {
            examIndex = Math.min(total - 1, cursor + 1);
            return renderExam(id);
        }
        if (target.dataset.act === 'prev') {
            examIndex = Math.max(0, cursor - 1);
            return renderExam(id);
        }
        if (target.dataset.act === 'skip') {
            for (let step = 1; step <= total; step += 1) {
                const next = (cursor + step) % total;
                if (answers[next] === '-') {
                    examIndex = next;
                    return renderExam(id);
                }
            }
            examIndex = (cursor + 1) % total;
            return renderExam(id);
        }
        if (target.dataset.act === 'flag') {
            const next = flags.split('');
            next[cursor] = next[cursor] === '1' ? '0' : '1';
            save(examKey(id), { a: answers, f: next.join(''), s: elapsed, d: 0 });
            return renderExam(id);
        }
        if (target.dataset.act === 'grid') {
            showGrid = !showGrid;
            return renderExam(id);
        }
        if (target.dataset.act === 'finish') {
            save(examKey(id), { a: answers, f: flags, s: elapsed, d: 1 });
            if (examTimer) clearInterval(examTimer);
            return renderExam(id);
        }
    };
}

/* ------------------------------------------------------------ true / false */

let tfIndex = 0;

function renderTfIndex() {
    app.innerHTML = shell(
        'tf',
        `<div class="card">
            <p class="eyebrow">True / False practice</p>
            <h1 class="h1">${tfCount()} statements, marked as you pick</h1>
            <p class="lead">The half of the paper that the lectures never gave you practice on. Each statement is written from the course decks and the Egyptian laws file, in the shapes the real papers use: absolutes that fail, statute numbers moved, one wrong clause in a long sentence, and two terms that look alike.</p>
            <p class="p">Four sets of ${tfSets[0].items.length}, each the length of a True/False section. An answer locks when you pick it, the reason and its slide appear straight away, and once you finish a set you can retry just the ones you missed. Progress is kept.</p>
            <p class="muted" style="font-size:13px;margin:0">Its own store, separate from the five exams, so no lecture question, exam, score or progress record moves.</p>
        </div>
        ${tfSets
            .map((set) => {
                const row = tfState(set);
                const pct = row.total ? Math.round((row.answered / row.total) * 100) : 0;
                return `<a class="exam-card" href="#/tf/${set.id}">
                    <p class="lec-title">${esc(set.title)}</p>
                    <p class="lec-meta">${esc(set.scope)}</p>
                    <div class="exam-meta">
                        <span class="chip">${set.items.length} statements</span>
                        ${row.answered ? `<span class="chip ok">${row.correct} of ${row.answered} correct</span>` : '<span class="chip amber">Not started</span>'}
                    </div>
                    <div class="lec-bar" style="margin-top:12px"><i style="width:${pct}%"></i></div>
                </a>`;
            })
            .join('')}`
    );
}

function renderTfSet(id) {
    const set = tfSets.find((item) => item.id === id);
    if (!set) return renderMissing();
    const total = set.items.length;
    const keys = set.items.map((item) => (item.answer ? 'T' : 'F'));
    const row = tfState(set);

    if (row.done) {
        const review = set.items
            .map((item, i) => {
                const a = row.answers[i] || '-';
                const right = a === keys[i];
                const tag =
                    a === '-'
                        ? '<span class="tag">Unanswered</span>'
                        : right
                        ? '<span class="tag ok">Correct</span>'
                        : `<span class="tag bad">Wrong - you chose ${a === 'T' ? 'True' : 'False'}</span>`;
                return `<div class="rev"><div class="q-top"><span class="q-no">Statement ${i + 1}</span>${tag}</div>
                    <p class="rev-stem">${esc(item.stem)}</p>
                    <p class="rev-right">Answer: ${item.answer ? 'True' : 'False'}</p>
                    <p class="rev-why">${esc(item.why)}</p>
                    <p class="fb-ref">${esc(item.ref)}</p></div>`;
            })
            .join('');
        app.innerHTML = shell(
            'tf',
            `<div class="card">
                <p class="eyebrow">${esc(set.scope)}</p>
                <h1 class="h1">${esc(set.title)}</h1>
                <p class="lead">${total} statements, finished</p>
            </div>
            <div class="card">
                ${scoreHTML('Score for this set', row.correct, row.wrong, total - row.answered, 'Retry only the ones I got wrong')}
                ${total - row.answered > 0 ? `<p class="p" style="margin-top:14px">${total - row.answered} statements are still unanswered. You can go back and finish them.</p>` : ''}
                <div class="bar"><button type="button" class="btn" data-act="resume">Back to the set to finish</button></div>
            </div>
            <h2 class="h2" style="margin:22px 0 12px">Every statement, with the reason</h2>
            <div class="review">${review}</div>`,
            id
        );
        bindTf(id, true);
        return;
    }

    const cursor = Math.min(tfIndex, total - 1);
    const grid = set.items
        .map((item, i) => {
            const a = row.answers[i] || '-';
            const stateName = a === '-' ? '' : a === keys[i] ? 'ok' : 'bad';
            return `<button type="button" class="gn ${stateName} ${i === cursor ? 'cur' : ''}" data-jump="${i}">${i + 1}</button>`;
        })
        .join('');
    app.innerHTML = shell(
        'tf',
        `<div class="card">
            <p class="eyebrow">${esc(set.scope)}</p>
            <h1 class="h1">${esc(set.title)}</h1>
            <p class="lead">${total} statements. Answer True or False, then finish for the score.</p>
        </div>
        <div class="exam-top">
            <span class="exam-count">Answered ${row.answered} of ${total} · ${row.correct} correct so far</span>
        </div>
        <div class="grid-wrap">
            <div class="grid-head"><span>Statement grid</span><span>${row.answered} of ${total}</span></div>
            <div class="grid">${grid}</div>
            <p class="legend"><span><i class="dot ok"></i> Correct</span><span><i class="dot bad"></i> Wrong</span><span><i class="dot"></i> Left</span></p>
        </div>
        <div id="q-slot">${tfItemHTML(set.items[cursor], cursor + 1, total, row.answers[cursor] || '-')}</div>
        <div class="bar">
            <button type="button" class="btn" data-act="prev" ${cursor === 0 ? 'disabled' : ''}>Previous</button>
            <button type="button" class="btn" data-act="next" ${cursor === total - 1 ? 'disabled' : ''}>Next</button>
            <button type="button" class="btn" data-act="skip">Skip</button>
            <button type="button" class="btn primary" data-act="finish">Finish set</button>
        </div>
        <p class="muted" style="font-size:13px;margin-top:14px">An answer locks as soon as you pick it, and the reason shows immediately. Progress saves itself.</p>`,
        id
    );
    bindTf(id, false);
}

function bindTf(id, done) {
    const main = document.getElementById('main');
    const set = tfSets.find((item) => item.id === id);
    if (!main || !set) return;
    const total = set.items.length;
    const keys = set.items.map((item) => (item.answer ? 'T' : 'F'));
    main.onclick = (event) => {
        const target = event.target.closest('button');
        if (!target || target.disabled) return;
        const state = load(tfKey(id), { a: '-'.repeat(total), d: 0 });
        const answers = pad(state.a, total, '-');
        const cursor = Math.min(tfIndex, total - 1);

        if (target.dataset.jump !== undefined) {
            tfIndex = Number(target.dataset.jump);
            return renderTfSet(id);
        }
        if (target.dataset.act === 'resume') {
            save(tfKey(id), { ...state, d: 0 });
            return renderTfSet(id);
        }
        if (target.dataset.act === 'retry') {
            const kept = answers
                .split('')
                .map((a, i) => (a !== '-' && a === keys[i] ? a : '-'))
                .join('');
            save(tfKey(id), { a: kept, d: 0 });
            tfIndex = Math.max(0, kept.split('').findIndex((a) => a === '-'));
            return renderTfSet(id);
        }
        if (done) return;
        if (target.dataset.tf !== undefined) {
            if (answers[cursor] !== '-') return;
            const next = answers.split('');
            next[cursor] = target.dataset.tf;
            save(tfKey(id), { a: next.join(''), d: 0 });
            return renderTfSet(id);
        }
        if (target.dataset.act === 'next') {
            tfIndex = Math.min(total - 1, cursor + 1);
            return renderTfSet(id);
        }
        if (target.dataset.act === 'prev') {
            tfIndex = Math.max(0, cursor - 1);
            return renderTfSet(id);
        }
        if (target.dataset.act === 'skip') {
            for (let step = 1; step <= total; step += 1) {
                const next = (cursor + step) % total;
                if (answers[next] === '-') {
                    tfIndex = next;
                    return renderTfSet(id);
                }
            }
            tfIndex = (cursor + 1) % total;
            return renderTfSet(id);
        }
        if (target.dataset.act === 'finish') {
            save(tfKey(id), { a: answers, d: 1 });
            return renderTfSet(id);
        }
    };
}


/* ------------------------------------------------------------- mixed bank */

let mixedIndex = -1;
let mixedGrid = false;

function mixedState() {
    const total = mixedBank.questions.length;
    const state = load(mixedKey, { a: '-'.repeat(total), d: 0 });
    const answers = pad(state.a, total, '-');
    let correct = 0;
    let answered = 0;
    mixedBank.questions.forEach((q, i) => {
        if (answers[i] === '-') return;
        answered += 1;
        if (answers[i] === LETTERS[q.correct]) correct += 1;
    });
    return { answers, answered, correct, wrong: answered - correct, total, done: !!state.d };
}

function mixedReviewHTML(answers) {
    return mixedBank.questions
        .map((q, i) => {
            const a = answers[i] || '-';
            const right = a === LETTERS[q.correct];
            const tag =
                a === '-'
                    ? '<span class="tag">Unanswered</span>'
                    : right
                    ? '<span class="tag ok">Correct</span>'
                    : `<span class="tag bad">Wrong - you chose ${a}</span>`;
            const answer = q.tf ? (q.correct === 0 ? 'True' : 'False') : `${LETTERS[q.correct]}: ${q.options[q.correct]}`;
            return `<div class="rev"><div class="q-top"><span class="q-no">Question ${i + 1}</span>${tag}</div>
                <p class="rev-stem">${esc(q.stem)}</p>
                <p class="rev-right">Answer ${esc(answer)}</p>
                <p class="rev-why">${esc(q.why)}</p>
                <p class="fb-ref">${esc(q.ref)}</p></div>`;
        })
        .join('');
}

function renderMixed() {
    const total = mixedBank.questions.length;
    const keys = mixedBank.questions.map((q) => LETTERS[q.correct]);
    const row = mixedState();
    const answers = row.answers;

    if (row.done) {
        app.innerHTML = shell(
            'mixed',
            `<div class="card">
                <p class="eyebrow">${esc(mixedBank.scope)}</p>
                <h1 class="h1">${esc(mixedBank.title)}</h1>
                <p class="lead">${total} questions, finished</p>
            </div>
            <div class="card">
                ${scoreHTML('Score in the mixed bank', row.correct, row.wrong, total - row.answered, 'Retry only the questions I got wrong')}
                ${total - row.answered > 0 ? `<p class="p" style="margin-top:14px">${total - row.answered} questions are still unanswered. You can go back and finish them.</p>` : ''}
                <div class="bar"><button type="button" class="btn" data-act="resume">Back to the bank to finish</button></div>
            </div>
            <h2 class="h2" style="margin:22px 0 12px">Every question, with the reason</h2>
            <div class="review">${mixedReviewHTML(answers)}</div>`,
            null
        );
        bindMixed(true);
        return;
    }

    if (mixedIndex < 0) {
        const first = answers.split('').findIndex((a) => a === '-');
        mixedIndex = first < 0 ? 0 : first;
    }
    const cursor = Math.min(Math.max(0, mixedIndex), total - 1);
    const grid = mixedBank.questions
        .map((q, i) => {
            const a = answers[i] || '-';
            const stateName = a === '-' ? '' : a === keys[i] ? 'ok' : 'bad';
            return `<button type="button" class="gn ${stateName} ${i === cursor ? 'cur' : ''}" data-jump="${i}">${i + 1}</button>`;
        })
        .join('');
    app.innerHTML = shell(
        'mixed',
        `<div class="card">
            <p class="eyebrow">${esc(mixedBank.scope)}</p>
            <h1 class="h1">${esc(mixedBank.title)}</h1>
            <p class="lead">${total} questions. Long scenarios, half-true options and traps, drawn from all sixteen lectures. Every answer locks as you pick it, and the reason and its slide appear at once.</p>
            <p class="muted" style="font-size:13px;margin:0">${esc(mixedBank.note)}</p>
        </div>
        <div class="exam-top">
            <span class="exam-count">Answered ${row.answered} of ${total} · ${row.correct} correct so far</span>
            <button type="button" class="btn small" data-act="grid">${mixedGrid ? 'Hide grid' : 'Question grid'}</button>
        </div>
        ${mixedGrid
            ? `<div class="grid-wrap">
                 <div class="grid-head"><span>Question grid</span><span>${row.answered} of ${total}</span></div>
                 <div class="grid" style="max-height:320px;overflow:auto">${grid}</div>
                 <p class="legend"><span><i class="dot ok"></i> Correct</span><span><i class="dot bad"></i> Wrong</span><span><i class="dot"></i> Left</span></p>
               </div>`
            : ''}
        <div id="q-slot">${questionHTML(mixedBank.questions[cursor], cursor + 1, total, answers[cursor] || '-')}</div>
        <div class="bar">
            <button type="button" class="btn" data-act="prev" ${cursor === 0 ? 'disabled' : ''}>Previous</button>
            <button type="button" class="btn" data-act="next" ${cursor === total - 1 ? 'disabled' : ''}>Next</button>
            <button type="button" class="btn" data-act="skip">Skip</button>
            <button type="button" class="btn primary" data-act="finish">Finish and see the score</button>
        </div>
        <p class="muted" style="font-size:13px;margin-top:14px">Progress saves itself. Finish whenever you like: the score screen lists every question with its answer and slide, and the ones you got wrong can be retried.</p>`,
        null
    );
    bindMixed(false);
}

function bindMixed(done) {
    const main = document.getElementById('main');
    if (!main) return;
    const total = mixedBank.questions.length;
    const keys = mixedBank.questions.map((q) => LETTERS[q.correct]);
    main.onclick = (event) => {
        const target = event.target.closest('button');
        if (!target || target.disabled) return;
        const state = load(mixedKey, { a: '-'.repeat(total), d: 0 });
        const answers = pad(state.a, total, '-');
        const cursor = Math.min(Math.max(0, mixedIndex), total - 1);

        if (target.dataset.jump !== undefined) {
            mixedIndex = Number(target.dataset.jump);
            return renderMixed();
        }
        if (target.dataset.act === 'resume') {
            save(mixedKey, { ...state, d: 0 });
            return renderMixed();
        }
        if (target.dataset.act === 'retry') {
            const kept = answers
                .split('')
                .map((a, i) => (a !== '-' && a === keys[i] ? a : '-'))
                .join('');
            save(mixedKey, { a: kept, d: 0 });
            const first = kept.split('').findIndex((a) => a === '-');
            mixedIndex = first < 0 ? 0 : first;
            return renderMixed();
        }
        if (target.dataset.act === 'grid') {
            mixedGrid = !mixedGrid;
            return renderMixed();
        }
        if (done) return;
        if (target.dataset.pick !== undefined) {
            if (answers[cursor] !== '-') return;
            const next = answers.split('');
            next[cursor] = LETTERS[Number(target.dataset.pick)];
            save(mixedKey, { a: next.join(''), d: 0 });
            mixedIndex = cursor;
            return renderMixed();
        }
        if (target.dataset.act === 'next') {
            mixedIndex = Math.min(total - 1, cursor + 1);
            return renderMixed();
        }
        if (target.dataset.act === 'prev') {
            mixedIndex = Math.max(0, cursor - 1);
            return renderMixed();
        }
        if (target.dataset.act === 'skip') {
            for (let step = 1; step <= total; step += 1) {
                const next = (cursor + step) % total;
                if (answers[next] === '-') {
                    mixedIndex = next;
                    return renderMixed();
                }
            }
            mixedIndex = (cursor + 1) % total;
            return renderMixed();
        }
        if (target.dataset.act === 'finish') {
            save(mixedKey, { a: answers, d: 1 });
            return renderMixed();
        }
    };
}

/* ------------------------------------------------------------ lesson clicks */

function bindLesson(id) {
    const main = document.getElementById('main');
    const lesson = lessons.find((item) => item.id === id);
    if (!main || !lesson) return;
    main.onclick = (event) => {
        const target = event.target.closest('button');
        if (!target || target.disabled) return;
        const section = target.closest('.part');
        if (!section) return;
        const part = lesson.parts.find((item) => item.id === section.dataset.part);
        if (!part) return;
        const current = load(lessonKey(id), { p: {} });
        const answers = pad((current.p || {})[part.id], part.questions.length, '-').split('');
        const cursor = Math.min(lessonCursor[part.id] || 0, part.questions.length - 1);

        if (target.dataset.pick !== undefined) {
            if (answers[cursor] !== '-') return;
            answers[cursor] = LETTERS[Number(target.dataset.pick)];
            save(lessonKey(id), { ...current, p: { ...(current.p || {}), [part.id]: answers.join('') } });
            return renderLesson(id);
        }
        if (target.dataset.act === 'next') {
            lessonCursor[part.id] = Math.min(part.questions.length - 1, cursor + 1);
            return renderLesson(id);
        }
        if (target.dataset.act === 'prev') {
            lessonCursor[part.id] = Math.max(0, cursor - 1);
            return renderLesson(id);
        }
        if (target.dataset.act === 'retry') {
            const kept = answers.map((a, i) => (a !== '-' && a === LETTERS[part.questions[i].correct] ? a : '-'));
            save(lessonKey(id), { ...current, p: { ...(current.p || {}), [part.id]: kept.join('') } });
            const first = kept.findIndex((a) => a === '-');
            lessonCursor[part.id] = first < 0 ? 0 : first;
            return renderLesson(id);
        }
    };
}

/* ------------------------------------------------------------------ search */

function renderSearch(query) {
    const q = query.trim().toLowerCase();
    if (!q) return route();
    const hits = lessons.filter((lesson) => `${lesson.title} ${lesson.no} ${lesson.summary}`.toLowerCase().includes(q));
    const exams = examsList.filter((exam) => `${exam.title} ${exam.scope}`.toLowerCase().includes(q));
    app.innerHTML = shell(
        'home',
        `<div class="card"><p class="eyebrow">Search</p><h1 class="h1">Results for “${esc(query)}”</h1><p class="lead">${hits.length} lectures and ${exams.length} exams match.</p></div>
        ${hits
            .map(
                (lesson) => `<a class="lec-card" href="#/lecture/${lesson.id}">
                    <p class="lec-title">${esc(lesson.title)}</p>
                    <p class="lec-meta">${esc(lesson.no)} · ${lessonCount(lesson)} questions</p>
                </a>`
            )
            .join('')}
        ${exams
            .map(
                (exam) => `<a class="exam-card" href="#/exam/${exam.id}">
                    <p class="lec-title">${esc(exam.title)}</p>
                    <p class="lec-meta">${esc(exam.scope)}</p>
                </a>`
            )
            .join('')}`
    );
    const input = document.getElementById('search');
    if (input) {
        input.value = query;
        input.focus();
    }
}

/* ------------------------------------------------------------------ router */

function renderMissing() {
    app.innerHTML = shell(
        'home',
        `<div class="card"><p class="eyebrow">Not found</p><h1 class="h1">That page does not exist</h1><p class="lead">The link does not match any lecture or exam.</p><a class="btn" href="#/">Back to the overview</a></div>`
    );
}

/* ---------------------------------------------------------------- revision */

const revKey = (id) => `hum.v1.rev.${id}`;

function revAnswers(id) {
    const stored = load(revKey(id), {});
    return stored && typeof stored === 'object' ? stored : {};
}

function revItems(id) {
    if (id === 'extra') return revisionExtra;
    return revision[id] || [];
}

function revContextHTML(item) {
    if (!item.ctx) return '';
    const lines = String(item.ctx).split(' • ');
    const [start, ...rest] = lines;
    return `<div class="note"><p class="p"${item.ar ? ' dir="rtl"' : ''}>${esc(start)}</p>${
        rest.length ? `<ul class="bullets">${rest.map((line) => `<li${item.ar ? ' dir="rtl"' : ''}>${esc(line)}</li>`).join('')}</ul>` : ''
    }</div>`;
}

function revItemHTML(lecId, item, index, total, chosen) {
    const answered = chosen !== '-';
    const isRight = chosen === LETTERS[item.correct];
    const dir = item.ar ? ' dir="rtl"' : '';
    const options = item.options
        .map((option, i) => {
            let state = '';
            if (answered) {
                if (i === item.correct) state = 'right';
                else if (LETTERS[i] === chosen) state = 'wrong';
                else state = 'fade';
            }
            return `<button type="button" class="opt ${state}" data-pick="${i}" ${answered ? 'disabled' : ''}>
                <span class="letter">${item.tf ? (i === 0 ? 'T' : 'F') : LETTERS[i]}</span><span class="opt-text"${dir}>${esc(option)}</span></button>`;
        })
        .join('');
    const tag = answered
        ? `<span class="tag ${isRight ? 'ok' : 'bad'}">${isRight ? 'Correct' : 'Wrong'}</span>`
        : '<span class="tag">Not answered</span>';
    const feedback = answered
        ? `<div class="fb ${isRight ? 'ok' : 'bad'}">
             <p class="fb-title">${isRight ? 'Correct answer' : item.tf ? `Wrong - the statement is ${item.correct === 0 ? 'true' : 'false'}` : `Wrong - the answer is ${LETTERS[item.correct]}`}</p>
             <p class="fb-why"${dir}>${esc(item.why)}</p>
             ${item.note ? `<p class="fb-why"${dir}><b>Study note</b> · ${esc(item.note)}</p>` : ''}
             <p class="fb-ref">${esc(item.ref)}</p>
           </div>`
        : '';
    return `<div class="q rev-item" data-rev-lec="${lecId}" data-rev-i="${index}">
        <div class="q-top"><span class="q-no">Question ${index + 1} of ${total}</span>${tag}</div>
        ${revContextHTML(item)}
        <p class="q-stem"${dir}>${esc(item.stem)}</p>
        <div class="opts">${options}</div>
        ${feedback}
      </div>`;
}

/* A revision group is one lecture's questions, or the closing group that the
   source files under no lecture. The grid lists them; each opens on its own
   page, full width, questions one after another like an exam paper. */
function revGroups() {
    const rows = lessons
        .map((lesson) => ({ id: lesson.id, no: lesson.no, title: lesson.title, items: revision[lesson.id] || [] }))
        .filter((row) => row.items.length > 0);
    rows.push({ id: 'extra', no: 'Closing group', title: 'From the same papers, no lecture given', items: revisionExtra });
    return rows;
}

function revCardHTML(group) {
    const answers = revAnswers(group.id);
    const answered = group.items.filter((item, i) => answers[i]).length;
    const pct = group.items.length ? Math.round((answered / group.items.length) * 100) : 0;
    return `<a class="rev-card" href="#/revision/${group.id}">
        <p class="eyebrow" style="margin:0 0 6px">${esc(group.no)}</p>
        <p class="rev-card-title">${esc(group.title)}</p>
        <p class="rev-card-meta">${group.items.length} ${group.items.length === 1 ? 'question' : 'questions'}${answered ? ` · ${answered} answered` : ''}</p>
        <div class="lec-bar"><i style="width:${pct}%"></i></div>
    </a>`;
}

function renderRevision() {
    const groups = revGroups();
    const lectures = groups.filter((group) => group.id !== 'extra');
    const total = groups.reduce((n, group) => n + group.items.length, 0);
    const quiet = lessons.filter((lesson) => !(revision[lesson.id] || []).length).map((lesson) => `${lesson.no} (${lesson.title})`);
    app.innerHTML = shell(
        'revision',
        `<div class="card">
            <p class="eyebrow">Revision</p>
            <h1 class="h1">Revision by lecture</h1>
            <p class="lead">Every question from the exam papers, one lecture at a time. Open a lecture, answer its questions, then close it and open the next.</p>
            <p class="muted" style="font-size:13px;margin:0">${total} questions: ${total - revisionExtra.length} across ${lectures.length} lectures, plus ${revisionExtra.length} from the same papers that name no lecture.</p>
        </div>
        <div class="rev-grid">${groups.map(revCardHTML).join('')}</div>
        ${quiet.length ? `<p class="muted" style="font-size:13px;margin:16px 0 0">The papers carry no question labelled for ${esc(quiet.join(', '))}, so those lectures have no box here.</p>` : ''}`,
        null,
        true
    );
}

function renderRevisionLecture(id) {
    const group = revGroups().find((row) => row.id === id);
    if (!group) return renderMissing();
    const answers = revAnswers(id);
    const answered = group.items.filter((item, i) => answers[i]).length;
    const body = group.items.map((item, i) => revItemHTML(id, item, i, group.items.length, answers[i] || '-')).join('');
    app.innerHTML = shell(
        'revision',
        `<div class="rev-head">
            <a class="btn small rev-back" href="#/revision">${icon('chev', 'rev-back-ic')} <span>All lectures</span></a>
            <div class="rev-head-text">
                <p class="eyebrow" style="margin:0 0 4px">${esc(group.no)}</p>
                <h1 class="h1" style="margin:0 0 6px">${esc(group.title)}</h1>
                <p class="muted" style="font-size:13px;margin:0"><span class="rev-count">${answered} of ${group.items.length} answered</span> · pick an answer and it locks, with the reason and the paper it came from</p>
            </div>
        </div>
        ${AUDIO[id] ? `<div class="lesson-bar">${audioPill(id)}</div>` : ''}
        <div class="rev-paper">${body}</div>
        <div class="rev-foot"><a class="btn primary" href="#/revision">${icon('close')} <span>Close and back to all lectures</span></a></div>`,
        null,
        true
    );
    bindRevision();
}

function bindRevision() {
    const main = document.getElementById('main');
    if (!main) return;
    main.onclick = (event) => {
        const target = event.target.closest('button');
        if (!target || target.disabled) return;
        if (target.dataset.pick === undefined) return;
        const box = target.closest('.rev-item');
        if (!box) return;
        const lecId = box.dataset.revLec;
        const index = Number(box.dataset.revI);
        const items = revItems(lecId);
        const item = items[index];
        if (!item) return;
        const answers = revAnswers(lecId);
        if (answers[index]) return;
        answers[index] = LETTERS[Number(target.dataset.pick)];
        save(revKey(lecId), answers);
        box.outerHTML = revItemHTML(lecId, item, index, items.length, answers[index]);
        const counter = document.querySelector('.rev-count');
        if (counter) counter.textContent = `${Object.keys(answers).length} of ${items.length} answered`;
    };
}

function bindChrome() {
    document.querySelectorAll('[data-act="theme"]').forEach((btn) => {
        btn.onclick = () => setTheme(currentTheme() === 'dark' ? 'light' : 'dark');
    });
    const input = document.getElementById('search');
    if (input) {
        input.oninput = () => {
            if (input.value.trim()) renderSearch(input.value);
            else route();
        };
    }
    const drawer = document.getElementById('drawer');
    const scrim = document.getElementById('scrim');
    const openDrawer = () => {
        if (!drawer || !scrim) return;
        drawer.hidden = false;
        scrim.hidden = false;
        requestAnimationFrame(() => {
            drawer.classList.add('show');
            scrim.classList.add('show');
        });
    };
    const closeDrawer = () => {
        if (!drawer || !scrim) return;
        drawer.classList.remove('show');
        scrim.classList.remove('show');
        setTimeout(() => {
            drawer.hidden = true;
            scrim.hidden = true;
        }, 200);
    };
    const closeBtn = document.querySelector('[data-act="drawer-close"]');
    if (closeBtn) closeBtn.onclick = closeDrawer;
    const menu = document.querySelector('[data-act="drawer"]');
    if (menu) menu.onclick = openDrawer;
    if (scrim) scrim.onclick = closeDrawer;
    document.querySelectorAll('.drawer a').forEach((a) => a.addEventListener('click', closeDrawer));
}

function bindQuickCheck() {
    const panel = document.querySelector('.qc-col');
    if (!panel) return;
    panel.onclick = (event) => {
        const target = event.target.closest('button');
        if (!target) return;
        const bank = [];
        lessons.forEach((lesson) => {
            lesson.parts.forEach((part) => {
                part.questions.forEach((q) => bank.push({ lesson, part, q }));
            });
        });
        const state = load(QC_KEY, { i: 0, a: '-' });
        const index = Math.min(Math.max(0, state.i | 0), bank.length - 1);
        if (target.dataset.qc !== undefined) {
            if (state.a && state.a !== '-') return;
            save(QC_KEY, { i: index, a: LETTERS[Number(target.dataset.qc)] });
            return route();
        }
        if (target.dataset.act === 'qc-next') {
            save(QC_KEY, { i: (index + 1) % bank.length, a: '-' });
            return route();
        }
    };
}

function route() {
    if (examTimer) clearInterval(examTimer);
    const hash = location.hash.replace(/^#/, '') || '/';
    const parts = hash.split('/').filter(Boolean);
    const active = document.activeElement;
    const keepSearch = active && active.id === 'search';
    window.scrollTo(0, 0);
    if (parts.length === 0) renderHome();
    else if (parts[0] === 'lectures') renderLecturesIndex();
    else if (parts[0] === 'exams') renderExamsIndex();
    else if (parts[0] === 'tf' && parts[1]) {
        renderTfSet(parts[1]);
    } else if (parts[0] === 'tf') renderTfIndex();
    else if (parts[0] === 'mixed') renderMixed();
    else if (parts[0] === 'revision' && parts[1]) renderRevisionLecture(parts[1]);
    else if (parts[0] === 'revision') renderRevision();
    else if (parts[0] === 'lecture' && parts[1]) {
        renderLesson(parts[1]);
        bindLesson(parts[1]);
    } else if (parts[0] === 'exam' && parts[1]) {
        examIndex = examIndex || 0;
        examStart = Date.now();
        renderExam(parts[1]);
    } else renderMissing();
    bindChrome();
    bindQuickCheck();
    if (keepSearch) {
        const input = document.getElementById('search');
        if (input) input.focus();
    }
}

window.addEventListener('hashchange', () => {
    examIndex = 0;
    tfIndex = 0;
    mixedIndex = -1;
    showGrid = true;
    route();
});
setTheme(currentTheme());
route();
