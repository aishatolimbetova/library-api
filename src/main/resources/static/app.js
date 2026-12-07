const I18N = {
    ru: {
        title: 'Библиотека',
        tab_books: 'Книги', tab_authors: 'Авторы', tab_readers: 'Читатели', tab_loans: 'Выдачи',
        theme_light: '☀ Светлая', theme_dark: '🌙 Тёмная', theme_bw: '◐ Чёрно-белая',
        id: 'ID', fullName: 'ФИО', birthYear: 'Год рождения', add: 'Добавить', remove: 'Удалить',
        empty: 'Пока пусто', email: 'Email', phone: 'Телефон',
        newAuthor: 'Новый автор', newReader: 'Новый читатель', newBook: 'Новая книга',
        bookTitle: 'Название', isbn: 'ISBN', year: 'Год', copiesShort: 'Шт.', author: 'Автор',
        freeTotal: 'Свободно / Всего', searchPlaceholder: 'Поиск по названию', find: 'Найти',
        pageOf: (p, n) => `Страница ${p} из ${n}`,
        issueBook: 'Выдать книгу', issue: 'Выдать', giveBack: 'Вернуть',
        allLoans: 'Все выдачи', activeOnly: 'Только активные', overdueOnly: 'Просроченные',
        book: 'Книга', reader: 'Читатель', issued: 'Выдана', dueDate: 'Вернуть до',
        returned: 'Возвращена', status: 'Статус',
        st_returned: 'Возвращена', st_overdue: 'Просрочена', st_onHand: 'На руках',
        done: 'Готово!', deleted: 'Удалено', bookReturned: 'Книга возвращена',
        confirmDelete: 'Удалить запись?',
        err_noCopies: 'Нет свободных экземпляров книги',
        err_overdue: 'У читателя есть просроченная выдача',
        err_limit: 'У читателя уже 3 невозвращённые книги',
        err_alreadyReturned: 'Эта выдача уже возвращена',
        err_authorHasBooks: 'Нельзя удалить автора: у него есть книги',
        err_isbnExists: 'Книга с таким ISBN уже существует',
        err_emailExists: 'Читатель с таким email уже существует',
        err_bookActiveLoans: 'Нельзя удалить книгу: есть невозвращённые выдачи',
        err_bookHasHistory: 'Нельзя удалить книгу: есть история выдач',
        err_readerActiveLoans: 'Нельзя удалить читателя: есть невозвращённые выдачи',
        err_readerHasHistory: 'Нельзя удалить читателя: есть история выдач',
        err_copiesTooLow: 'Количество экземпляров не может быть меньше числа книг на руках',
        err_notFound: 'Запись не найдена',
        err_validation: 'Проверьте правильность заполнения полей',
        err_conflict: 'Действие невозможно (дубликат или связанные записи)',
        err_generic: 'Произошла ошибка',
        err_network: 'Сервер недоступен'
    },
    kk: {
        title: 'Кітапхана',
        tab_books: 'Кітаптар', tab_authors: 'Авторлар', tab_readers: 'Оқырмандар', tab_loans: 'Кітап беру',
        theme_light: '☀ Жарық', theme_dark: '🌙 Қараңғы', theme_bw: '◐ Ақ-қара',
        id: 'ID', fullName: 'Аты-жөні', birthYear: 'Туған жылы', add: 'Қосу', remove: 'Жою',
        empty: 'Әзірге бос', email: 'Email', phone: 'Телефон',
        newAuthor: 'Жаңа автор', newReader: 'Жаңа оқырман', newBook: 'Жаңа кітап',
        bookTitle: 'Атауы', isbn: 'ISBN', year: 'Жылы', copiesShort: 'Саны', author: 'Автор',
        freeTotal: 'Бос / Барлығы', searchPlaceholder: 'Атауы бойынша іздеу', find: 'Іздеу',
        pageOf: (p, n) => `${p} / ${n} бет`,
        issueBook: 'Кітап беру', issue: 'Беру', giveBack: 'Қайтару',
        allLoans: 'Барлық берулер', activeOnly: 'Тек белсенділер', overdueOnly: 'Мерзімі өткендер',
        book: 'Кітап', reader: 'Оқырман', issued: 'Берілді', dueDate: 'Қайтару мерзімі',
        returned: 'Қайтарылды', status: 'Күйі',
        st_returned: 'Қайтарылған', st_overdue: 'Мерзімі өткен', st_onHand: 'Қолында',
        done: 'Дайын!', deleted: 'Жойылды', bookReturned: 'Кітап қайтарылды',
        confirmDelete: 'Жазбаны жою керек пе?',
        err_noCopies: 'Кітаптың бос даналары жоқ',
        err_overdue: 'Оқырманда мерзімі өткен кітап бар',
        err_limit: 'Оқырманда қайтарылмаған 3 кітап бар',
        err_alreadyReturned: 'Бұл кітап бұрын қайтарылған',
        err_authorHasBooks: 'Авторды жою мүмкін емес: оның кітаптары бар',
        err_isbnExists: 'Мұндай ISBN-мен кітап бұрыннан бар',
        err_emailExists: 'Мұндай email-мен оқырман бұрыннан бар',
        err_bookActiveLoans: 'Кітапты жою мүмкін емес: қайтарылмаған берулер бар',
        err_bookHasHistory: 'Кітапты жою мүмкін емес: беру тарихы бар',
        err_readerActiveLoans: 'Оқырманды жою мүмкін емес: қайтарылмаған берулер бар',
        err_readerHasHistory: 'Оқырманды жою мүмкін емес: беру тарихы бар',
        err_copiesTooLow: 'Даналар саны қолдағы кітаптар санынан аз болмауы керек',
        err_notFound: 'Жазба табылмады',
        err_validation: 'Өрістердің дұрыс толтырылғанын тексеріңіз',
        err_conflict: 'Әрекетті орындау мүмкін емес (қайталану немесе байланысқан жазбалар)',
        err_generic: 'Қате орын алды',
        err_network: 'Сервер қолжетімсіз'
    },
    en: {
        title: 'Library',
        tab_books: 'Books', tab_authors: 'Authors', tab_readers: 'Readers', tab_loans: 'Loans',
        theme_light: '☀ Light', theme_dark: '🌙 Dark', theme_bw: '◐ Black & white',
        id: 'ID', fullName: 'Full name', birthYear: 'Birth year', add: 'Add', remove: 'Delete',
        empty: 'Nothing here yet', email: 'Email', phone: 'Phone',
        newAuthor: 'New author', newReader: 'New reader', newBook: 'New book',
        bookTitle: 'Title', isbn: 'ISBN', year: 'Year', copiesShort: 'Qty', author: 'Author',
        freeTotal: 'Available / Total', searchPlaceholder: 'Search by title', find: 'Search',
        pageOf: (p, n) => `Page ${p} of ${n}`,
        issueBook: 'Issue a book', issue: 'Issue', giveBack: 'Return',
        allLoans: 'All loans', activeOnly: 'Active only', overdueOnly: 'Overdue',
        book: 'Book', reader: 'Reader', issued: 'Issued', dueDate: 'Due date',
        returned: 'Returned', status: 'Status',
        st_returned: 'Returned', st_overdue: 'Overdue', st_onHand: 'On loan',
        done: 'Done!', deleted: 'Deleted', bookReturned: 'Book returned',
        confirmDelete: 'Delete this record?',
        err_noCopies: 'No copies of this book are available',
        err_overdue: 'The reader has an overdue loan',
        err_limit: 'The reader already has 3 unreturned books',
        err_alreadyReturned: 'This loan has already been returned',
        err_authorHasBooks: 'Cannot delete the author: they have books',
        err_isbnExists: 'A book with this ISBN already exists',
        err_emailExists: 'A reader with this email already exists',
        err_bookActiveLoans: 'Cannot delete the book: there are unreturned loans',
        err_bookHasHistory: 'Cannot delete the book: it has loan history',
        err_readerActiveLoans: 'Cannot delete the reader: there are unreturned loans',
        err_readerHasHistory: 'Cannot delete the reader: they have loan history',
        err_copiesTooLow: 'Total copies cannot be less than the number currently on loan',
        err_notFound: 'Record not found',
        err_validation: 'Please check the form fields',
        err_conflict: 'Action not possible (duplicate or related records)',
        err_generic: 'Something went wrong',
        err_network: 'Server is unavailable'
    }
};

// Соответствие русских сообщений сервера ключам перевода
const ERROR_MAP = [
    [/свободных экземпляров/, 'err_noCopies'],
    [/просроченная выдача/, 'err_overdue'],
    [/невозвращённых книги/, 'err_limit'],
    [/уже возвращена/, 'err_alreadyReturned'],
    [/удалить автора/, 'err_authorHasBooks'],
    [/ISBN .* уже существует/, 'err_isbnExists'],
    [/email .* уже существует/, 'err_emailExists'],
    [/удалить книгу: есть невозвращ/, 'err_bookActiveLoans'],
    [/удалить книгу: есть история/, 'err_bookHasHistory'],
    [/удалить читателя: есть невозвращ/, 'err_readerActiveLoans'],
    [/удалить читателя: есть история/, 'err_readerHasHistory'],
    [/totalCopies/, 'err_copiesTooLow'],
    [/не найден/, 'err_notFound']
];

const THEMES = ['light', 'dark', 'bw'];

function store(key, value) {
    try {
        if (value === undefined) return localStorage.getItem(key);
        localStorage.setItem(key, value);
    } catch (e) {
        console.warn('Хранилище браузера недоступно', e);
    }
    return null;
}

const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g,
    c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

let lang = I18N[store('lang')] ? store('lang') : 'ru';
let theme = initialTheme();
let current = 'books', bookPage = 0, bookQuery = '', loanFilter = '';

function initialTheme() {
    const saved = store('theme');
    if (THEMES.includes(saved)) return saved;
    const dark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    return dark ? 'dark' : 'light';
}

const t = key => (I18N[lang] && I18N[lang][key]) || I18N.ru[key] || key;

function applyTheme() {
    document.documentElement.setAttribute('data-theme', theme);
    // data-bs-theme нужен Bootstrap для тёмных полей ввода и стрелок списков
    document.documentElement.setAttribute('data-bs-theme', theme === 'dark' ? 'dark' : 'light');
}

function applyStatic() {
    document.documentElement.lang = lang;
    document.title = t('title');
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
}

class ApiError extends Error {
    constructor(status, message) { super(message); this.status = status; }
}

function errorText(e) {
    if (e instanceof ApiError) {
        for (const [re, key] of ERROR_MAP) {
            if (re.test(e.message)) return t(key);
        }
        if (e.status === 400) return t('err_validation');
        if (e.status === 404) return t('err_notFound');
        if (e.status === 409) return t('err_conflict');
        return t('err_generic');
    }
    return t('err_network');
}

function toast(msg, ok = true) {
    const el = $('#toast');
    el.textContent = msg; el.className = 'toast-msg ' + (ok ? 'ok' : 'err'); el.style.display = 'block';
    setTimeout(() => { el.style.display = 'none'; }, 3500);
}

async function call(url, method = 'GET', body) {
    const r = await fetch(url, { method, headers: {'Content-Type': 'application/json'},
        body: body ? JSON.stringify(body) : undefined });
    if (!r.ok) {
        let m = r.statusText;
        try { m = (await r.json()).message; } catch (e) { console.warn('Не удалось разобрать ошибку', e); }
        throw new ApiError(r.status, m);
    }
    return r.status === 204 ? null : r.json();
}

function formData(ev) {
    ev.preventDefault();
    const o = {};
    new FormData(ev.target).forEach((v, k) => {
        const el = ev.target.elements[k];
        o[k] = (el.type === 'number' || el.tagName === 'SELECT') ? Number(v) : v;
    });
    return o;
}
async function save(ev, url) {
    const body = formData(ev);
    try { await call(url, 'POST', body); toast(t('done')); show(current); }
    catch (e) { toast(errorText(e), false); }
}
async function remove(entity, id) {
    if (!confirm(t('confirmDelete'))) return;
    try { await call(`/api/${entity}/${id}`, 'DELETE'); toast(t('deleted')); show(current); }
    catch (e) { toast(errorText(e), false); }
}
async function giveBack(id) {
    try { await call(`/api/loans/${id}/return`, 'POST'); toast(t('bookReturned')); show(current); }
    catch (e) { toast(errorText(e), false); }
}

const delBtn = (entity, id) =>
    `<button class="btn btn-sm btn-outline-danger" onclick="remove('${entity}',${id})">${t('remove')}</button>`;

function table(head, rows, actions) {
    return `<div class="card-box table-responsive"><table class="table table-hover align-middle mb-0">
    <thead><tr>${head.map(h => `<th>${h}</th>`).join('')}<th></th></tr></thead>
    <tbody>${rows.map((r, i) => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}
      <td class="text-end">${actions[i]}</td></tr>`).join('') ||
    `<tr><td colspan="${head.length + 1}" class="text-center text-muted">${t('empty')}</td></tr>`}
    </tbody></table></div>`;
}
const options = (list, label) => list.map(x => `<option value="${x.id}">${esc(label(x))}</option>`).join('');

async function loadAuthors() {
    const list = await call('/api/authors');
    $('#content').innerHTML = `
    <form class="card-box" onsubmit="save(event,'/api/authors')">
      <h5>${t('newAuthor')}</h5>
      <div class="row g-2">
        <div class="col-md-6"><input class="form-control" name="fullName" placeholder="${t('fullName')}" required></div>
        <div class="col-md-3"><input class="form-control" name="birthYear" type="number" placeholder="${t('birthYear')}" required></div>
        <div class="col-md-3"><button class="btn btn-primary w-100">${t('add')}</button></div>
      </div>
    </form>` + table([t('id'), t('fullName'), t('birthYear')],
        list.map(a => [a.id, a.fullName, a.birthYear]), list.map(a => delBtn('authors', a.id)));
}

async function loadReaders() {
    const list = await call('/api/readers');
    $('#content').innerHTML = `
    <form class="card-box" onsubmit="save(event,'/api/readers')">
      <h5>${t('newReader')}</h5>
      <div class="row g-2">
        <div class="col-md-4"><input class="form-control" name="fullName" placeholder="${t('fullName')}" required></div>
        <div class="col-md-3"><input class="form-control" name="email" type="email" placeholder="${t('email')}" required></div>
        <div class="col-md-3"><input class="form-control" name="phone" placeholder="${t('phone')}" required></div>
        <div class="col-md-2"><button class="btn btn-primary w-100">${t('add')}</button></div>
      </div>
    </form>` + table([t('id'), t('fullName'), t('email'), t('phone')],
        list.map(r => [r.id, r.fullName, r.email, r.phone]), list.map(r => delBtn('readers', r.id)));
}

async function loadBooks() {
    const [page, authors] = await Promise.all([
        call(`/api/books?page=${bookPage}&size=5&sort=title&title=${encodeURIComponent(bookQuery)}`),
        call('/api/authors')]);
    $('#content').innerHTML = `
    <form class="card-box" onsubmit="save(event,'/api/books')">
      <h5>${t('newBook')}</h5>
      <div class="row g-2">
        <div class="col-md-3"><input class="form-control" name="title" placeholder="${t('bookTitle')}" required></div>
        <div class="col-md-2"><input class="form-control" name="isbn" placeholder="${t('isbn')}" required></div>
        <div class="col-md-2"><input class="form-control" name="publishYear" type="number" placeholder="${t('year')}" required></div>
        <div class="col-md-1"><input class="form-control" name="totalCopies" type="number" min="1" placeholder="${t('copiesShort')}" required></div>
        <div class="col-md-2"><select class="form-select" name="authorId" required>${options(authors, a => a.fullName)}</select></div>
        <div class="col-md-2"><button class="btn btn-primary w-100">${t('add')}</button></div>
      </div>
    </form>
    <div class="card-box d-flex gap-2">
      <input id="q" class="form-control" placeholder="${t('searchPlaceholder')}" value="${esc(bookQuery)}">
      <button class="btn btn-outline-primary" onclick="bookQuery=$('#q').value;bookPage=0;show('books')">${t('find')}</button>
    </div>` + table([t('id'), t('bookTitle'), t('author'), t('isbn'), t('year'), t('freeTotal')],
        page.content.map(b => [b.id, b.title, b.authorName, b.isbn, b.publishYear,
            `${b.availableCopies} / ${b.totalCopies}`]),
        page.content.map(b => delBtn('books', b.id))) + `
    <div class="d-flex justify-content-center align-items-center gap-3">
      <button class="btn btn-outline-secondary" ${page.page === 0 ? 'disabled' : ''}
        onclick="bookPage--;show('books')">←</button>
      <span>${t('pageOf')(page.page + 1, Math.max(page.totalPages, 1))}</span>
      <button class="btn btn-outline-secondary" ${page.page + 1 >= page.totalPages ? 'disabled' : ''}
        onclick="bookPage++;show('books')">→</button>
    </div>`;
}

async function loadLoans() {
    const url = loanFilter === 'overdue' ? '/api/loans/overdue'
        : loanFilter === 'active' ? '/api/loans?active=true' : '/api/loans';
    const [loans, readers, books] = await Promise.all([call(url), call('/api/readers'),
        call('/api/books?size=100&sort=title')]);
    $('#content').innerHTML = `
    <form class="card-box" onsubmit="save(event,'/api/loans')">
      <h5>${t('issueBook')}</h5>
      <div class="row g-2">
        <div class="col-md-5"><select class="form-select" name="readerId" required>${options(readers, r => r.fullName)}</select></div>
        <div class="col-md-5"><select class="form-select" name="bookId" required>${options(books.content, b => `${b.title} (${b.availableCopies})`)}</select></div>
        <div class="col-md-2"><button class="btn btn-primary w-100">${t('issue')}</button></div>
      </div>
    </form>
    <div class="card-box">
      <select class="form-select w-auto" onchange="loanFilter=this.value;show('loans')">
        <option value="" ${loanFilter === '' ? 'selected' : ''}>${t('allLoans')}</option>
        <option value="active" ${loanFilter === 'active' ? 'selected' : ''}>${t('activeOnly')}</option>
        <option value="overdue" ${loanFilter === 'overdue' ? 'selected' : ''}>${t('overdueOnly')}</option>
      </select>
    </div>` + table([t('id'), t('book'), t('reader'), t('issued'), t('dueDate'), t('returned'), t('status')],
        loans.map(l => [l.id, l.bookTitle, l.readerName, l.loanDate, l.dueDate, l.returnDate ?? '—',
            l.returnDate ? t('st_returned') : (l.overdue ? t('st_overdue') : t('st_onHand'))]),
        loans.map(l => l.returnDate ? '' :
            `<button class="btn btn-sm btn-success" onclick="giveBack(${l.id})">${t('giveBack')}</button>`));
}

const loaders = { books: loadBooks, authors: loadAuthors, readers: loadReaders, loans: loadLoans };
async function show(tab) {
    current = tab;
    document.querySelectorAll('#nav [data-tab]').forEach(a => a.classList.toggle('active', a.dataset.tab === tab));
    try { await loaders[tab](); } catch (e) { toast(errorText(e), false); }
}

// ===== Запуск =====
document.querySelectorAll('#nav [data-tab]').forEach(a =>
    a.addEventListener('click', ev => { ev.preventDefault(); show(a.dataset.tab); }));

$('#lang').value = lang;
$('#lang').addEventListener('change', ev => {
    lang = ev.target.value;
    store('lang', lang);
    applyStatic();
    show(current);
});

$('#theme').value = theme;
$('#theme').addEventListener('change', ev => {
    theme = ev.target.value;
    store('theme', theme);
    applyTheme();
});

applyTheme();
applyStatic();
show('books');