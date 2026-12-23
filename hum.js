import { lessons, examsList } from './hum-data.js';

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
            if (block.k === 'note') return `<div class="note"><span class="note-label">ملاحظة</span><p>${esc(block.text)}</p></div>`;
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
        ? `<span class="tag ${isRight ? 'tag-ok' : 'tag-bad'}">${isRight ? 'صح' : 'غلط'}</span>`
        : '<span class="tag">مش متجاوب</span>';
    const feedback = answered
        ? `<div class="fb ${isRight ? 'fb-ok' : 'fb-bad'}">
             <p class="fb-title">${isRight ? 'إجابة صح' : `إجابة غلط — الصح ${LETTERS[q.correct]}`}</p>
             <p class="fb-why">${esc(q.why)}</p>
             <p class="fb-ref">${esc(q.ref)}</p>
           </div>`
        : '';
    return `<div class="q">
        <div class="q-top"><span class="q-no">سؤال ${no} من ${total}</span>${tag}</div>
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
        <p class="score-pct">${pct}% صح</p>
        <div class="stats">
            <div class="stat"><span class="stat-n stat-ok">${correct}</span><span class="stat-l">صح</span></div>
            <div class="stat"><span class="stat-n stat-bad">${wrong}</span><span class="stat-l">غلط</span></div>
            <div class="stat"><span class="stat-n">${unanswered}</span><span class="stat-l">بدون إجابة</span></div>
        </div>
        ${wrong > 0 && retryLabel ? `<button type="button" class="btn btn-primary" data-act="retry">${esc(retryLabel)}</button>` : ''}
      </div>`;
}

function nav(active) {
    const items = [
        ['#/', 'الرئيسية', 'home'],
        ['#/lessons', 'الدروس', 'lessons'],
        ['#/exams', 'الامتحانات', 'exams'],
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
                <span class="row-sub">${esc(lesson.no)} · ${lesson.parts.length} أجزاء · ${lessonCount(lesson)} سؤال</span></span>
                <span class="row-go">افتح</span></a>`
        )
        .join('');
    const examRows = examsList
        .map(
            (exam) => `<a class="row" href="#/exam/${exam.id}">
                <span class="row-main"><span class="row-title">${esc(exam.title)}</span>
                <span class="row-sub">${esc(exam.scope)} · ${exam.questions.length} سؤال</span></span>
                <span class="row-go">ابدأ</span></a>`
        )
        .join('');
    app.innerHTML = `${nav('home')}
    <header class="head">
        <h1>أخلاقيات ومبادئ الأعمال</h1>
        <p class="fact">HUM x71 · فاينل الأربعاء 30 ديسمبر</p>
        <p class="intro">كل محاضرة درس، وكل جزء من الدرس وراه أسئلة بتتصحح فورًا مع تفسير، وامتحانات كاملة بنتيجة في الآخر. المحتوى كله متكتوب من ملفاتك اللي في الدرايف.</p>
    </header>
    <section>
        <h2>الصورة الكبيرة</h2>
        <dl class="facts">
            <div><dt>الامتحان</dt><dd>الأربعاء 30 ديسمبر، من 11:30 لـ 13:30</dd></div>
            <div><dt>شكل الأسئلة</dt><dd>اختيار من متعدد (MCQ)</dd></div>
            <div><dt>الجاهز دلوقتي</dt><dd>${lessons.length} دروس · ${examsList.length} امتحان</dd></div>
            <div><dt>أسئلة الدروس</dt><dd>${questionTotal} سؤال</dd></div>
            <div><dt>أسئلة الامتحانات</dt><dd>${examTotal} سؤال</dd></div>
        </dl>
    </section>
    <section><h2>الدروس</h2><div class="list">${lessonRows}</div>
        <p class="p">لسه فيه محاضرات بتتضاف: تنظيم المهنة، قانون المهنة، التحكيم والمسؤولية، الأخلاق والقوانين البيئية، القوانين المصرية، وخمس محاضرات الأعمال.</p>
    </section>
    <section><h2>الامتحانات</h2><div class="list">${examRows}</div>
        <p class="p">كل امتحان بمواقف طويلة ومصايد زي الورقة الحقيقية، وكل سؤال معاه تفسير ومصدره من المحاضرة.</p>
    </section>
    <section><h2>الفراغات في المصدر</h2>
        <div class="warn">
            <p>ملف «Egyptian laws» كله صور مسحوبة بالعربي من غير طبقة نص، فالنص اللي خرج منه قليل. قرأته بالـ OCR وصفحاته بتغطي: التحكيم، العمل، البيئة (قانون 4 لسنة 1994)، الملكية الفكرية، تنظيم الشركات (159 لسنة 1981)، التعاقدات مع الجهات العامة، والمنظمات النقابية. هيتكتب منها درس عناوين ومفاهيم، من غير أرقام مواد لأن الـ OCR بيبوّظ الأرقام.</p>
            <p>ومفيش تسجيلات صوت أو فيديو للمحاضرات، فالدروس بتتكتب من السلايدات. وملفات المراجعة كلها على الميدترم التاني (محاضرات 6–9 وأعمال 4–5)، فمحاضرات 1–5 وأعمال 1–3 مصدرها السلايدات بس.</p>
        </div>
    </section>
    <p class="closing">كل حاجة متكتوبة من ملفات المادة في الدرايف. الدروس والامتحانات اللي لسه بتتضاف مكتوبة فوق.</p>`;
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
                    <button type="button" class="btn" data-act="prev" ${cursor === 0 ? 'disabled' : ''}>السابق</button>
                    <button type="button" class="btn" data-act="next" ${
                        cursor === part.questions.length - 1 ? 'disabled' : ''
                    }>التالي</button>
                    <span class="bar-note">${answered} من ${part.questions.length} متجاوب</span>
                </div>
                ${done ? scoreHTML('نتيجة أسئلة الجزء', correct, answered - correct, 0, 'أعد المحاولة في الأسئلة الغلط') : ''}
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
        <p class="fact">${esc(lesson.no)} · ${total} سؤال</p>
        <p class="intro">${esc(lesson.summary)}</p>
    </header>
    <p class="src">المصدر: ${esc(lesson.source)}</p>
    ${lesson.gap ? `<div class="warn"><p class="warn-title">ناقص في المصدر</p><p>${esc(lesson.gap)}</p></div>` : ''}
    ${partsHTML}
    <section class="part">
        <h2>نتيجة الدرس</h2>
        ${
            answered === total && total > 0
                ? scoreHTML(`خلصت أسئلة ${lesson.no}`, correct, answered - correct, total - answered, '')
                : `<p class="p">جاوبت ${answered} من ${total} سؤال في الدرس. الإجابة بتتقفل أول ما تختار، وتقدمك بيتحفظ لو قفلت الصفحة ورجعت.</p>
                   <a class="btn" href="#/lessons">رجع لفهرس الدروس</a>`
        }
    </section>
    <p class="closing">تقدمك محفوظ على الجهاز ده.</p>`;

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
                        ? '<span class="tag">بدون إجابة</span>'
                        : right
                        ? '<span class="tag tag-ok">صح</span>'
                        : `<span class="tag tag-bad">غلط — اخترت ${a}</span>`;
                return `<div class="rev"><div class="q-top"><span class="q-no">سؤال ${i + 1}</span>${tag}</div>
                    <p class="rev-stem">${esc(q.stem)}</p>
                    <p class="rev-right">الصح ${keys[i]}: ${esc(q.options[q.correct])}</p>
                    <p class="rev-why">${esc(q.why)}</p>
                    <p class="fb-ref">${esc(q.ref)}</p></div>`;
            })
            .join('');
        app.innerHTML = `${nav('exams')}
        <header class="head"><h1>${esc(exam.title)}</h1><p class="fact">${total} سؤال · ${clock(state.s)}</p><p class="intro">${esc(exam.scope)}</p></header>
        <section><h2>النتيجة</h2>
        ${scoreHTML('نتيجة الامتحان', correct, answered - correct, total - answered, 'أعد المحاولة في الأسئلة الغلط بس')}
        ${total - answered > 0 ? `<p class="p">فيه ${total - answered} سؤال مش متجاوب. تقدر ترجع للامتحان وتكملهم.</p>` : ''}
        <div class="bar"><button type="button" class="btn" data-act="resume">رجع للامتحان وأكمل الناقص</button></div>
        </section>
        <section><h2>مراجعة كل سؤال</h2><div class="review">${review}</div></section>`;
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
    <header class="head"><h1>${esc(exam.title)}</h1><p class="fact">${total} سؤال</p><p class="intro">${esc(exam.scope)}</p></header>
    <div class="exam-top">
        <span class="clock" id="clock">${clock(examElapsed(state))}</span>
        <span class="exam-count">جاوبت ${answered} من ${total}</span>
        <button type="button" class="btn btn-small" data-act="grid">${showGrid ? 'اخفي الشبكة' : 'شبكة الأسئلة'}</button>
    </div>
    ${
        showGrid
            ? `<div class="grid-wrap"><div class="grid-head"><span>شبكة الأسئلة</span><span>${answered} من ${total}</span></div>
               <div class="grid">${grid}</div>
               <p class="legend"><span><i class="dot dot-ok"></i> صح</span><span><i class="dot dot-bad"></i> غلط</span><span><i class="dot dot-flag"></i> مُعلَّم للمراجعة</span><span><i class="dot"></i> لسه</span></p></div>`
            : ''
    }
    <div id="q-slot">${questionHTML(exam.questions[cursor], cursor + 1, total, answers[cursor] || '-')}</div>
    <div class="bar">
        <button type="button" class="btn" data-act="prev" ${cursor === 0 ? 'disabled' : ''}>السابق</button>
        <button type="button" class="btn" data-act="next" ${cursor === total - 1 ? 'disabled' : ''}>التالي</button>
        <button type="button" class="btn" data-act="skip">تخطي</button>
        <button type="button" class="btn" data-flag="${flags[cursor] === '1' ? '1' : '0'}" data-act="flag">${
        flags[cursor] === '1' ? 'شيل العلامة' : 'علّم للمراجعة'
    }</button>
        <button type="button" class="btn btn-primary" data-act="finish">إنهاء الامتحان</button>
    </div>
    <p class="foot">الإجابة بتتقفل أول ما تختار، والصحة والغلط بيظهروا فورًا مع تفسير. المؤقت بيعد تصاعدي ومالوش سقف، ومش بيقفل حاجة. تقدمك بيتحفظ تلقائيًا.</p>`;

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
    app.innerHTML = `${nav('home')}<header class="head"><h1>الصفحة مش موجودة</h1>
    <p class="intro">الرابط ده مش متطابق مع أي درس أو امتحان.</p></header>
    <a class="btn" href="#/">رجع للرئيسية</a>`;
}

function renderLessonsIndex() {
    app.onclick = null;
    app.innerHTML = `${nav('lessons')}
    <header class="head"><h1>الدروس</h1><p class="fact">${lessons.length} محاضرات</p></header>
    <div class="list">${lessons
        .map(
            (lesson) => `<a class="row" href="#/lesson/${lesson.id}"><span class="row-main">
            <span class="row-title">${esc(lesson.title)}</span>
            <span class="row-sub">${esc(lesson.no)} · ${lessonCount(lesson)} سؤال</span></span>
            <span class="row-go">افتح</span></a>`
        )
        .join('')}</div>`;
}

function renderExamsIndex() {
    app.onclick = null;
    app.innerHTML = `${nav('exams')}
    <header class="head"><h1>الامتحانات</h1><p class="fact">${examsList.length} امتحانات</p></header>
    <div class="list">${examsList
        .map(
            (exam) => `<a class="row" href="#/exam/${exam.id}"><span class="row-main">
            <span class="row-title">${esc(exam.title)}</span>
            <span class="row-sub">${esc(exam.scope)} · ${exam.questions.length} سؤال</span></span>
            <span class="row-go">ابدأ</span></a>`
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
