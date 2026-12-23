import { lessons, examsList } from './e0.js';

const LETTERS = 'ABCD';
const app = document.getElementById('app');

/* ---------------------------------------------------------------- storage */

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

/* ------------------------------------------------------------------ utils */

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
    const options = q.options
        .map((option, index) => {
            let state = '';
            if (answered) {
                if (index === q.correct) state = 'ok';
                else if (LETTERS[index] === chosen) state = 'bad';
                else state = 'mute';
            }
            return `<button type="button" class="opt" data-state="${state}" data-pick="${index}" ${
                answered ? 'disabled' : ''
            }><span class="letter">${LETTERS[index]}</span><span class="opt-text">${esc(option)}</span></button>`;
        })
        .join('');
    const tag = answered
        ? `<span class="tag ${isRight ? 'tag-ok' : 'tag-bad'}">${isRight ? 'Correct' : 'Wrong'}</span>`
        : '<span class="tag">Not answered</span>';
    const feedback = answered
        ? `<div class="fb ${isRight ? 'fb-ok' : 'fb-bad'}">
             <p class="fb-title">${isRight ? 'Correct answer' : `Wrong - the answer is ${LETTERS[q.correct]}`}</p>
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
            <div class="stat"><span class="stat-n stat-ok">${correct}</span><span class="stat-l">Correct</span></div>
            <div class="stat"><span class="stat-n stat-bad">${wrong}</span><span class="stat-l">Wrong</span></div>
            <div class="stat"><span class="stat-n">${unanswered}</span><span class="stat-l">Unanswered</span></div>
        </div>
        ${wrong > 0 && retryLabel ? `<button type="button" class="btn btn-primary" data-act="retry">${esc(retryLabel)}</button>` : ''}
      </div>`;
}

function nav(active) {
    const items = [
        ['#/', 'Home', 'home'],
        ['#/lessons', 'Lectures', 'lessons'],
        ['#/exams', 'Exams', 'exams'],
    ];
    return `<nav class="nav">${items
        .map(([href, label, key]) => `<a href="${href}"${active === key ? ' class="active"' : ''}>${label}</a>`)
        .join('')}</nav>`;
}

/* -------------------------------------------------------------------- home */

function renderHome() {
    app.onclick = null;
    const questionTotal = lessons.reduce((n, lesson) => n + lessonCount(lesson), 0);
    const examTotal = examsList.reduce((n, exam) => n + exam.questions.length, 0);
    const lessonRows = lessons
        .map(
            (lesson) => `<a class="row" href="#/lesson/${lesson.id}">
                <span class="row-main"><span class="row-title">${esc(lesson.title)}</span>
                <span class="row-sub">${esc(lesson.no)} · ${lesson.parts.length} parts · ${lessonCount(lesson)} questions</span></span>
                <span class="row-go">Open</span></a>`
        )
        .join('');
    const examRows = examsList
        .map(
            (exam) => `<a class="row" href="#/exam/${exam.id}">
                <span class="row-main"><span class="row-title">${esc(exam.title)}</span>
                <span class="row-sub">${esc(exam.scope)} · ${exam.questions.length} questions</span></span>
                <span class="row-go">Start</span></a>`
        )
        .join('');
    app.innerHTML = `${nav('home')}
    <header class="head">
        <h1>Engineering Law, Ethics and Business Foundations</h1>
        <p class="fact">HUM x71 · final on Wednesday 30 December</p>
        <p class="intro">Every lecture is a study page, every part is followed by questions marked on the spot with an explanation, and the exams end with a score. All of it is written from your own course files.</p>
    </header>
    <section>
        <h2>The big picture</h2>
        <dl class="facts">
            <div><dt>Exam</dt><dd>Wednesday 30 December, 11:30 to 13:30</dd></div>
            <div><dt>Question format</dt><dd>Multiple choice (MCQ)</dd></div>
            <div><dt>Ready now</dt><dd>${lessons.length} lectures · ${examsList.length} exams</dd></div>
            <div><dt>Lecture questions</dt><dd>${questionTotal} questions</dd></div>
            <div><dt>Exam questions</dt><dd>${examTotal} questions</dd></div>
        </dl>
    </section>
    <section><h2>Lectures</h2><div class="list">${lessonRows}</div>
        <p class="p">The order follows the course: the introduction, the themes of ethics, the two parts on responsibilities, safety and risk, moral frameworks, regulating the profession, law and contracts, arbitration and liability, environmental ethics and law, the Egyptian statutes, then the five business lectures.</p>
    </section>
    <section><h2>Exams</h2><div class="list">${examRows}</div>
        <p class="p">Every exam is long scenario questions with traps that feel like a real paper, and each question carries an explanation and its slide reference.</p>
    </section>
    <section><h2>Gaps in the source</h2>
        <div class="warn">
            <p>The Egyptian laws file is entirely scanned images in Arabic with no text layer, so the text coming out of it is thin. I read it by OCR and its pages cover arbitration, labour, the environment (Law 4 of 1994), intellectual property, the regulation of companies (Law 159 of 1981), contracting by public bodies, and trade unions. The lecture is written at the level of headings and concepts, without article numbers, because OCR distorts numbers.</p>
            <p>There are no audio or video recordings of the lectures, so the pages are written from the slides. The revision files cover the second midterm only (lectures 6 to 9 and business 4 and 5), so lectures 1 to 5 and business 1 to 3 come from the slides alone.</p>
        </div>
    </section>
    <p class="closing">Everything here is written from the course files in the Drive folder. Where a source was unreadable, the lecture says so on its own page.</p>`;
}

/* ------------------------------------------------------------------ lesson */

const lessonCursor = {};

function renderLesson(id) {
    app.onclick = null;
    const lesson = lessons.find((item) => item.id === id);
    if (!lesson) return renderMissing();
    const stored = load(lessonKey(id), { p: {} });
    const total = lessonCount(lesson);

    const partsHTML = lesson.parts
        .map((part) => {
            const answers = pad(stored.p[part.id], part.questions.length, '-');
            const cursor = Math.min(lessonCursor[part.id] || 0, part.questions.length - 1);
            const answered = part.questions.filter((q, i) => answers[i] !== '-').length;
            const correct = part.questions.filter((q, i) => answers[i] === LETTERS[q.correct]).length;
            const done = answered === part.questions.length;
            return `<section class="part" data-part="${part.id}">
                <h2>${esc(part.title)}</h2>
                ${blocksHTML(part.blocks)}
                ${questionHTML(part.questions[cursor], cursor + 1, part.questions.length, answers[cursor] || '-')}
                <div class="bar">
                    <button type="button" class="btn" data-act="prev" ${cursor === 0 ? 'disabled' : ''}>Previous</button>
                    <button type="button" class="btn" data-act="next" ${
                        cursor === part.questions.length - 1 ? 'disabled' : ''
                    }>Next</button>
                    <span class="bar-note">${answered} of ${part.questions.length} answered</span>
                </div>
                ${done ? scoreHTML('Score for this part', correct, answered - correct, 0, 'Retry the wrong questions') : ''}
            </section>`;
        })
        .join('');

    const all = lesson.parts.flatMap((part) => {
        const answers = pad(stored.p[part.id], part.questions.length, '-');
        return part.questions.map((q, i) => ({ q, a: answers[i] || '-' }));
    });
    const answered = all.filter((item) => item.a !== '-').length;
    const correct = all.filter((item) => item.a === LETTERS[item.q.correct]).length;

    app.innerHTML = `${nav('lessons')}
    <header class="head">
        <h1>${esc(lesson.title)}</h1>
        <p class="fact">${esc(lesson.no)} · ${total} questions</p>
        <p class="intro">${esc(lesson.summary)}</p>
    </header>
    <p class="src">Source: ${esc(lesson.source)}</p>
    ${lesson.gap ? `<div class="warn"><p class="warn-title">Missing from the source</p><p>${esc(lesson.gap)}</p></div>` : ''}
    ${partsHTML}
    <section class="part">
        <h2>Lecture score</h2>
        ${
            answered === total && total > 0
                ? scoreHTML(`All ${lesson.no} questions answered`, correct, answered - correct, total - answered, '')
                : `<p class="p">You have answered ${answered} of ${total} questions in this lecture. Each answer locks as you pick it, and your progress is kept if you close the page and come back.</p>
                   <a class="btn" href="#/lessons">Back to the lecture list</a>`
        }
    </section>
    <p class="closing">Your progress is saved on this device.</p>`;

    app.querySelectorAll('.part').forEach((section) => {
        const part = lesson.parts.find((item) => item.id === section.dataset.part);
        if (!part) return;
        section.addEventListener('click', (event) => {
            const target = event.target.closest('button');
            if (!target || target.disabled) return;
            const current = load(lessonKey(id), { p: {} });
            const answers = pad(current.p[part.id], part.questions.length, '-').split('');
            const cursor = Math.min(lessonCursor[part.id] || 0, part.questions.length - 1);

            if (target.dataset.pick !== undefined) {
                if (answers[cursor] !== '-') return;
                answers[cursor] = LETTERS[Number(target.dataset.pick)];
                save(lessonKey(id), { ...current, p: { ...current.p, [part.id]: answers.join('') } });
                renderLesson(id);
                return;
            }
            if (target.dataset.act === 'next') {
                lessonCursor[part.id] = Math.min(part.questions.length - 1, cursor + 1);
                renderLesson(id);
                return;
            }
            if (target.dataset.act === 'prev') {
                lessonCursor[part.id] = Math.max(0, cursor - 1);
                renderLesson(id);
                return;
            }
            if (target.dataset.act === 'retry') {
                const kept = answers.map((a, i) => (a !== '-' && a === LETTERS[part.questions[i].correct] ? a : '-'));
                save(lessonKey(id), { ...current, p: { ...current.p, [part.id]: kept.join('') } });
                const first = kept.findIndex((a) => a === '-');
                lessonCursor[part.id] = first < 0 ? 0 : first;
                renderLesson(id);
            }
        });
    });
}

/* -------------------------------------------------------------------- exam */

let examTimer = null;

function examElapsed(state) {
    return state.d ? state.s : state.s + (Date.now() - examStart) / 1000;
}

let examStart = Date.now();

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
                        ? '<span class="tag tag-ok">Correct</span>'
                        : `<span class="tag tag-bad">Wrong - you chose ${a}</span>`;
                return `<div class="rev"><div class="q-top"><span class="q-no">Question ${i + 1}</span>${tag}</div>
                    <p class="rev-stem">${esc(q.stem)}</p>
                    <p class="rev-right">Answer ${keys[i]}: ${esc(q.options[q.correct])}</p>
                    <p class="rev-why">${esc(q.why)}</p>
                    <p class="fb-ref">${esc(q.ref)}</p></div>`;
            })
            .join('');
        app.innerHTML = `${nav('exams')}
        <header class="head"><h1>${esc(exam.title)}</h1><p class="fact">${total} questions · ${clock(state.s)}</p><p class="intro">${esc(exam.scope)}</p></header>
        <section><h2>Score</h2>
        ${scoreHTML('Exam score', correct, answered - correct, total - answered, 'Retry only the wrong questions')}
        ${total - answered > 0 ? `<p class="p">${total - answered} questions are still unanswered. You can go back into the exam and finish them.</p>` : ''}
        <div class="bar"><button type="button" class="btn" data-act="resume">Back to the exam to finish</button></div>
        </section>
        <section><h2>Review every question</h2><div class="review">${review}</div></section>`;
        app.querySelectorAll('[data-act="resume"]').forEach((button) =>
            button.addEventListener('click', () => {
                const next = { ...state, d: 0 };
                save(examKey(id), next);
                examStart = Date.now();
                renderExam(id);
            })
        );
        app.querySelectorAll('[data-act="retry"]').forEach((button) =>
            button.addEventListener('click', () => {
                const kept = answers
                    .split('')
                    .map((a, i) => (a !== '-' && a === keys[i] ? a : '-'))
                    .join('');
                save(examKey(id), { a: kept, f: flags, s: 0, d: 0 });
                examStart = Date.now();
                examIndex = kept.split('').findIndex((a) => a === '-');
                renderExam(id);
            })
        );
        return;
    }

    const cursor = Math.min(examIndex, total - 1);
    const answered = answers.split('').filter((a) => a !== '-').length;
    const grid = exam.questions
        .map((q, i) => {
            const a = answers[i] || '-';
            const stateName = a === '-' ? 'none' : a === keys[i] ? 'ok' : 'bad';
            return `<button type="button" class="cell" data-state="${stateName}" data-flag="${
                flags[i] === '1' ? '1' : '0'
            }" data-current="${i === cursor ? '1' : '0'}" data-jump="${i}">${i + 1}</button>`;
        })
        .join('');

    app.innerHTML = `${nav('exams')}
    <header class="head"><h1>${esc(exam.title)}</h1><p class="fact">${total} questions</p><p class="intro">${esc(exam.scope)}</p></header>
    <div class="exam-top">
        <span class="clock" id="clock">${clock(examElapsed(state))}</span>
        <span class="exam-count">Answered ${answered} of ${total}</span>
        <button type="button" class="btn btn-small" data-act="grid">${showGrid ? 'Hide grid' : 'Question grid'}</button>
    </div>
    ${
        showGrid
            ? `<div class="grid-wrap"><div class="grid-head"><span>Question grid</span><span>${answered} of ${total}</span></div>
               <div class="grid">${grid}</div>
               <p class="legend"><span><i class="dot dot-ok"></i> Correct</span><span><i class="dot dot-bad"></i> Wrong</span><span><i class="dot dot-flag"></i> Flagged</span><span><i class="dot"></i> Left</span></p></div>`
            : ''
    }
    <div id="q-slot">${questionHTML(exam.questions[cursor], cursor + 1, total, answers[cursor] || '-')}</div>
    <div class="bar">
        <button type="button" class="btn" data-act="prev" ${cursor === 0 ? 'disabled' : ''}>Previous</button>
        <button type="button" class="btn" data-act="next" ${cursor === total - 1 ? 'disabled' : ''}>Next</button>
        <button type="button" class="btn" data-act="skip">Skip</button>
        <button type="button" class="btn" data-flag="${flags[cursor] === '1' ? '1' : '0'}" data-act="flag">${
        flags[cursor] === '1' ? 'Clear flag' : 'Flag for review'
    }</button>
        <button type="button" class="btn btn-primary" data-act="finish">Finish exam</button>
    </div>
    <p class="foot">An answer locks as soon as you pick it, and right and wrong show immediately with an explanation. The clock counts up with no limit and closes nothing. Your progress saves itself.</p>`;

    if (examTimer) clearInterval(examTimer);
    examTimer = setInterval(() => {
        const node = document.getElementById('clock');
        if (node) node.textContent = clock(examElapsed(state));
    }, 1000);

    app.onclick = (event) => {
        const target = event.target.closest('button');
        if (!target || target.disabled) return;
        const fresh = load(examKey(id), state);
        const currentAnswers = pad(fresh.a, total, '-');
        const currentFlags = pad(fresh.f, total, '0');
        const elapsed = examElapsed(fresh);

        if (target.dataset.jump !== undefined) {
            examIndex = Number(target.dataset.jump);
            renderExam(id);
            return;
        }
        if (target.dataset.pick !== undefined) {
            if (currentAnswers[cursor] !== '-') return;
            const next = currentAnswers.split('');
            next[cursor] = LETTERS[Number(target.dataset.pick)];
            save(examKey(id), { a: next.join(''), f: currentFlags, s: elapsed, d: 0 });
            renderExam(id);
            return;
        }
        if (target.dataset.act === 'next') {
            examIndex = Math.min(total - 1, cursor + 1);
            renderExam(id);
            return;
        }
        if (target.dataset.act === 'prev') {
            examIndex = Math.max(0, cursor - 1);
            renderExam(id);
            return;
        }
        if (target.dataset.act === 'skip') {
            for (let step = 1; step <= total; step += 1) {
                const next = (cursor + step) % total;
                if (currentAnswers[next] === '-') {
                    examIndex = next;
                    renderExam(id);
                    return;
                }
            }
            examIndex = (cursor + 1) % total;
            renderExam(id);
            return;
        }
        if (target.dataset.act === 'flag') {
            const next = currentFlags.split('');
            next[cursor] = next[cursor] === '1' ? '0' : '1';
            save(examKey(id), { a: currentAnswers, f: next.join(''), s: elapsed, d: 0 });
            renderExam(id);
            return;
        }
        if (target.dataset.act === 'grid') {
            showGrid = !showGrid;
            renderExam(id);
            return;
        }
        if (target.dataset.act === 'finish') {
            save(examKey(id), { a: currentAnswers, f: currentFlags, s: elapsed, d: 1 });
            if (examTimer) clearInterval(examTimer);
            renderExam(id);
        }
    };
}

let examIndex = 0;
let showGrid = true;

/* ------------------------------------------------------------------ router */

function renderMissing() {
    app.onclick = null;
    app.innerHTML = `${nav('home')}<header class="head"><h1>Page not found</h1>
    <p class="intro">That link does not match any lecture or exam.</p></header>
    <a class="btn" href="#/">Back to the home page</a>`;
}

function renderLessonsIndex() {
    app.onclick = null;
    app.innerHTML = `${nav('lessons')}
    <header class="head"><h1>Lectures</h1><p class="fact">${lessons.length} lectures</p></header>
    <div class="list">${lessons
        .map(
            (lesson) => `<a class="row" href="#/lesson/${lesson.id}"><span class="row-main">
            <span class="row-title">${esc(lesson.title)}</span>
            <span class="row-sub">${esc(lesson.no)} · ${lessonCount(lesson)} questions</span></span>
            <span class="row-go">Open</span></a>`
        )
        .join('')}</div>`;
}

function renderExamsIndex() {
    app.onclick = null;
    app.innerHTML = `${nav('exams')}
    <header class="head"><h1>Exams</h1><p class="fact">${examsList.length} exams</p></header>
    <div class="list">${examsList
        .map(
            (exam) => `<a class="row" href="#/exam/${exam.id}"><span class="row-main">
            <span class="row-title">${esc(exam.title)}</span>
            <span class="row-sub">${esc(exam.scope)} · ${exam.questions.length} questions</span></span>
            <span class="row-go">Start</span></a>`
        )
        .join('')}</div>`;
}

function route() {
    if (examTimer) clearInterval(examTimer);
    const hash = location.hash.replace(/^#/, '') || '/';
    const parts = hash.split('/').filter(Boolean);
    window.scrollTo(0, 0);
    if (parts.length === 0) return renderHome();
    if (parts[0] === 'lessons') return renderLessonsIndex();
    if (parts[0] === 'exams') return renderExamsIndex();
    if (parts[0] === 'lesson' && parts[1]) {
        examIndex = 0;
        return renderLesson(parts[1]);
    }
    if (parts[0] === 'exam' && parts[1]) {
        examIndex = 0;
        examStart = Date.now();
        return renderExam(parts[1]);
    }
    return renderMissing();
}

window.addEventListener('hashchange', route);
route();
