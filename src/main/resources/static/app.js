const I18N = {
    ru: {
        title: 'Библиотека',
        tab_home: 'Главная', tab_books: 'Книги', tab_authors: 'Авторы', tab_readers: 'Читатели', tab_loans: 'Выдачи',
        theme_light: '☀ Светлая', theme_dark: '🌙 Тёмная', theme_bw: '◐ Чёрно-белая',
        home_sub: 'Краткая сводка по библиотеке.',
        stat_books: 'Книг в каталоге', stat_authors: 'Авторов', stat_readers: 'Читателей',
        stat_active: 'Книг на руках', stat_overdue: 'Просроченных выдач',
        books_sub: 'Каталог с поиском, фильтром по автору и остатками.',
        loans_sub: 'Книга выдаётся на 14 дней, не больше трёх книг одному читателю.',
        id: 'ID', fullName: 'ФИО', birthYear: 'Год рождения', add: 'Добавить', remove: 'Удалить',
        edit: 'Изменить', save: 'Сохранить', cancel: 'Отмена',
        empty: 'Пока пусто', email: 'Email', phone: 'Телефон',
        newAuthor: 'Новый автор', newReader: 'Новый читатель', newBook: 'Новая книга',
        editAuthor: 'Изменить автора', editReader: 'Изменить читателя', editBook: 'Изменить книгу',
        bookTitle: 'Название', isbn: 'ISBN', year: 'Год', copiesShort: 'Шт.', copiesTotal: 'Всего экземпляров', author: 'Автор',
        col_book: 'Книга', col_stock: 'В наличии',
        searchPlaceholder: 'Поиск по названию', find: 'Найти', allAuthors: 'Все авторы', allReaders: 'Все читатели',
        sort_title_asc: 'Название А→Я', sort_title_desc: 'Название Я→А', sort_year_asc: 'Год ↑', sort_year_desc: 'Год ↓',
        stock: (a, n) => `${a} из ${n}`,
        pageOf: (p, n) => `Страница ${p} из ${n}`,
        issueBook: 'Выдать книгу', issue: 'Выдать', giveBack: 'Принять возврат',
        f_all: 'Все', f_active: 'На руках', f_returned: 'Возвращены', f_overdue: 'Просрочены',
        reader: 'Читатель', issued: 'Выдана', dueDate: 'Вернуть до', returned: 'Возвращена', status: 'Статус',
        st_returned: 'Возвращена', st_overdue: 'Просрочена', st_onHand: 'На руках',
        done: 'Готово!', saved: 'Сохранено', deleted: 'Удалено', bookReturned: 'Книга возвращена',
        confirmDelete: 'Удалить запись?', needAuthor: 'Сначала добавьте автора',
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
        tab_home: 'Басты бет', tab_books: 'Кітаптар', tab_authors: 'Авторлар', tab_readers: 'Оқырмандар', tab_loans: 'Кітап беру',
        theme_light: '☀ Жарық', theme_dark: '🌙 Қараңғы', theme_bw: '◐ Ақ-қара',
        home_sub: 'Кітапхана туралы қысқаша мәлімет.',
        stat_books: 'Каталогтағы кітаптар', stat_authors: 'Авторлар', stat_readers: 'Оқырмандар',
        stat_active: 'Қолдағы кітаптар', stat_overdue: 'Мерзімі өткен берулер',
        books_sub: 'Іздеу, автор бойынша сүзгі және қалдығы бар каталог.',
        loans_sub: 'Кітап 14 күнге беріледі, бір оқырманға үш кітаптан артық емес.',
        id: 'ID', fullName: 'Аты-жөні', birthYear: 'Туған жылы', add: 'Қосу', remove: 'Жою',
        edit: 'Өзгерту', save: 'Сақтау', cancel: 'Болдырмау',
        empty: 'Әзірге бос', email: 'Email', phone: 'Телефон',
        newAuthor: 'Жаңа автор', newReader: 'Жаңа оқырман', newBook: 'Жаңа кітап',
        editAuthor: 'Авторды өзгерту', editReader: 'Оқырманды өзгерту', editBook: 'Кітапты өзгерту',
        bookTitle: 'Атауы', isbn: 'ISBN', year: 'Жылы', copiesShort: 'Саны', copiesTotal: 'Барлық даналар', author: 'Автор',
        col_book: 'Кітап', col_stock: 'Қолжетімді',
        searchPlaceholder: 'Атауы бойынша іздеу', find: 'Іздеу', allAuthors: 'Барлық авторлар', allReaders: 'Барлық оқырмандар',
        sort_title_asc: 'Атауы А→Я', sort_title_desc: 'Атауы Я→А', sort_year_asc: 'Жылы ↑', sort_year_desc: 'Жылы ↓',
        stock: (a, n) => `${n} ішінен ${a}`,
        pageOf: (p, n) => `${p} / ${n} бет`,
        issueBook: 'Кітап беру', issue: 'Беру', giveBack: 'Қайтаруды қабылдау',
        f_all: 'Барлығы', f_active: 'Қолында', f_returned: 'Қайтарылған', f_overdue: 'Мерзімі өткен',
        reader: 'Оқырман', issued: 'Берілді', dueDate: 'Қайтару мерзімі', returned: 'Қайтарылды', status: 'Күйі',
        st_returned: 'Қайтарылған', st_overdue: 'Мерзімі өткен', st_onHand: 'Қолында',
        done: 'Дайын!', saved: 'Сақталды', deleted: 'Жойылды', bookReturned: 'Кітап қайтарылды',
        confirmDelete: 'Жазбаны жою керек пе?', needAuthor: 'Алдымен автор қосыңыз',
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
        tab_home: 'Home', tab_books: 'Books', tab_authors: 'Authors', tab_readers: 'Readers', tab_loans: 'Loans',
        theme_light: '☀ Light', theme_dark: '🌙 Dark', theme_bw: '◐ Black & white',
        home_sub: 'A quick overview of the library.',
        stat_books: 'Books in catalog', stat_authors: 'Authors', stat_readers: 'Readers',
        stat_active: 'Books on loan', stat_overdue: 'Overdue loans',
        books_sub: 'Catalog with search, author filter and stock levels.',
        loans_sub: 'A book is lent for 14 days, no more than three books per reader.',
        id: 'ID', fullName: 'Full name', birthYear: 'Birth year', add: 'Add', remove: 'Delete',
        edit: 'Edit', save: 'Save', cancel: 'Cancel',
        empty: 'Nothing here yet', email: 'Email', phone: 'Phone',
        newAuthor: 'New author', newReader: 'New reader', newBook: 'New book',
        editAuthor: 'Edit author', editReader: 'Edit reader', editBook: 'Edit book',
        bookTitle: 'Title', isbn: 'ISBN', year: 'Year', copiesShort: 'Qty', copiesTotal: 'Total copies', author: 'Author',
        col_book: 'Book', col_stock: 'Available',
        searchPlaceholder: 'Search by title', find: 'Search', allAuthors: 'All authors', allReaders: 'All readers',
        sort_title_asc: 'Title A→Z', sort_title_desc: 'Title Z→A', sort_year_asc: 'Year ↑', sort_year_desc: 'Year ↓',
        stock: (a, n) => `${a} of ${n}`,
        pageOf: (p, n) => `Page ${p} of ${n}`,
        issueBook: 'Issue a book', issue: 'Issue', giveBack: 'Accept return',
        f_all: 'All', f_active: 'On loan', f_returned: 'Returned', f_overdue: 'Overdue',
        reader: 'Reader', issued: 'Issued', dueDate: 'Due date', returned: 'Returned', status: 'Status',
        st_returned: 'Returned', st_overdue: 'Overdue', st_onHand: 'On loan',
        done: 'Done!', saved: 'Saved', deleted: 'Deleted', bookReturned: 'Book returned',
        confirmDelete: 'Delete this record?', needAuthor: 'Add an author first',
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

// Русские сообщения сервера -> ключи перевода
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
const PAGE_SIZE = 8;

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
    c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));

function initialTheme() {
    const saved = store('theme');
    if (THEMES.includes(saved)) return saved;
    const dark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    return dark ? 'dark' : 'light';
}

let lang = I18N[store('lang')] ? store('lang') : 'ru';
let theme = initialTheme();
let current = 'home';
let bookPage = 0, bookQuery = '', bookAuthor = '', bookSort = 'title,asc';
let loanStatus = 'all', loanReader = '';
const cache = { authors: [], books: [], readers: [] };

const t = key => (I18N[lang] && I18N[lang][key]) || I18N.ru[key] || key;

function applyTheme() {
    document.documentElement.setAttribute('data-theme', theme);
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

/* ===== Окно редактирования ===== */
function closeModal() {
    const m = $('#modal');
    m.hidden = true;
    m.innerHTML = '';
}
function field(label, name, value, type = 'text', extra = '') {
    return `<label class="field"><span>${label}</span>
    <input class="form-control" type="${type}" name="${name}" value="${esc(value)}" ${extra} required></label>`;
}
function openModal(title, bodyHtml, entity, id) {
    const m = $('#modal');
    m.innerHTML = `<form class="modal-box" onsubmit="submitEdit(event,'${entity}',${id})">
      <h4>${title}</h4>${bodyHtml}
      <div class="modal-actions">
        <button type="button" class="btn btn-outline-secondary" onclick="closeModal()">${t('cancel')}</button>
        <button class="btn btn-primary">${t('save')}</button>
      </div></form>`;
    m.hidden = false;
}
async function editItem(entity, id) {
    try {
        if (entity === 'authors') {
            const a = cache.authors.find(x => x.id === id);
            if (!a) return;
            openModal(t('editAuthor'),
                field(t('fullName'), 'fullName', a.fullName) +
                field(t('birthYear'), 'birthYear', a.birthYear, 'number'), entity, id);
        } else if (entity === 'readers') {
            const r = cache.readers.find(x => x.id === id);
            if (!r) return;
            openModal(t('editReader'),
                field(t('fullName'), 'fullName', r.fullName) +
                field(t('email'), 'email', r.email, 'email') +
                field(t('phone'), 'phone', r.phone), entity, id);
        } else {
            const b = cache.books.find(x => x.id === id);
            if (!b) return;
            const authors = await call('/api/authors');
            const opts = authors.map(a =>
                `<option value="${a.id}" ${a.id === b.authorId ? 'selected' : ''}>${esc(a.fullName)}</option>`).join('');
            openModal(t('editBook'),
                field(t('bookTitle'), 'title', b.title) +
                field(t('isbn'), 'isbn', b.isbn) +
                field(t('year'), 'publishYear', b.publishYear, 'number') +
                field(t('copiesTotal'), 'totalCopies', b.totalCopies, 'number', 'min="1"') +
                `<label class="field"><span>${t('author')}</span>
           <select class="form-select" name="authorId" required>${opts}</select></label>`, entity, id);
        }
    } catch (e) { toast(errorText(e), false); }
}
async function submitEdit(ev, entity, id) {
    const body = formData(ev);
    try {
        await call(`/api/${entity}/${id}`, 'PUT', body);
        closeModal();
        toast(t('saved'));
        show(current);
    } catch (e) { toast(errorText(e), false); }
}

/* ===== Общие части ===== */
const delBtn = (entity, id) =>
    `<button class="btn btn-sm btn-outline-danger" onclick="remove('${entity}',${id})">${t('remove')}</button>`;
const editBtn = (entity, id) =>
    `<button class="btn btn-sm btn-outline-secondary me-1" onclick="editItem('${entity}',${id})">${t('edit')}</button>`;

// rows содержат уже готовый (экранированный) HTML
function table(head, rows, actions) {
    return `<div class="card-box table-responsive"><table class="table table-hover align-middle mb-0">
    <thead><tr>${head.map(h => `<th>${h}</th>`).join('')}<th></th></tr></thead>
    <tbody>${rows.map((r, i) => `<tr>${r.map(c => `<td>${c}</td>`).join('')}
      <td class="text-end text-nowrap">${actions[i]}</td></tr>`).join('') ||
    `<tr><td colspan="${head.length + 1}" class="text-center text-muted">${t('empty')}</td></tr>`}
    </tbody></table></div>`;
}
const options = (list, label, selected = '') => list.map(x =>
    `<option value="${x.id}" ${String(x.id) === String(selected) ? 'selected' : ''}>${esc(label(x))}</option>`).join('');

/* ===== Главная ===== */
async function loadHome() {
    const [books, authors, readers, active] = await Promise.all([
        call('/api/books?size=1'), call('/api/authors'), call('/api/readers'), call('/api/loans?active=true')]);
    const overdue = active.filter(l => l.overdue).length;
    const stat = (v, label) => `<div class="card-box"><div class="stat-value">${v}</div><div class="stat-label">${label}</div></div>`;
    $('#content').innerHTML = `<p class="page-sub">${t('home_sub')}</p><div class="stat-grid">` +
        stat(books.totalElements, t('stat_books')) + stat(authors.length, t('stat_authors')) +
        stat(readers.length, t('stat_readers')) + stat(active.length, t('stat_active')) +
        stat(overdue, t('stat_overdue')) + `</div>`;
}

/* ===== Авторы ===== */
async function loadAuthors() {
    const list = await call('/api/authors');
    cache.authors = list;
    $('#content').innerHTML = `
    <form class="card-box" onsubmit="save(event,'/api/authors')">
      <h5>${t('newAuthor')}</h5>
      <div class="row g-2">
        <div class="col-md-6"><input class="form-control" name="fullName" placeholder="${t('fullName')}" required></div>
        <div class="col-md-3"><input class="form-control" name="birthYear" type="number" placeholder="${t('birthYear')}" required></div>
        <div class="col-md-3"><button class="btn btn-primary w-100">${t('add')}</button></div>
      </div>
    </form>` + table([t('id'), t('fullName'), t('birthYear')],
        list.map(a => [a.id, esc(a.fullName), a.birthYear]),
        list.map(a => editBtn('authors', a.id) + delBtn('authors', a.id)));
}

/* ===== Читатели ===== */
async function loadReaders() {
    const list = await call('/api/readers');
    cache.readers = list;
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
        list.map(r => [r.id, esc(r.fullName), esc(r.email), esc(r.phone)]),
        list.map(r => editBtn('readers', r.id) + delBtn('readers', r.id)));
}

/* ===== Книги ===== */
async function loadBooks() {
    let url = `/api/books?page=${bookPage}&size=${PAGE_SIZE}&sort=${encodeURIComponent(bookSort)}` +
        `&title=${encodeURIComponent(bookQuery)}`;
    if (bookAuthor) url += `&authorId=${bookAuthor}`;
    const [page, authors] = await Promise.all([call(url), call('/api/authors')]);
    cache.books = page.content;
    const sorts = [['title,asc', 'sort_title_asc'], ['title,desc', 'sort_title_desc'],
        ['publishYear,asc', 'sort_year_asc'], ['publishYear,desc', 'sort_year_desc']];
    $('#content').innerHTML = `
    <p class="page-sub">${t('books_sub')}</p>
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
    <div class="card-box d-flex gap-2 flex-wrap">
      <input id="q" class="form-control flex-grow-1" style="min-width:200px" placeholder="${t('searchPlaceholder')}"
             value="${esc(bookQuery)}" onkeydown="if(event.key==='Enter'){applyBookSearch()}">
      <select class="form-select w-auto" onchange="bookAuthor=this.value;bookPage=0;show('books')">
        <option value="">${t('allAuthors')}</option>${options(authors, a => a.fullName, bookAuthor)}
      </select>
      <select class="form-select w-auto" onchange="bookSort=this.value;bookPage=0;show('books')">
        ${sorts.map(([v, k]) => `<option value="${v}" ${v === bookSort ? 'selected' : ''}>${t(k)}</option>`).join('')}
      </select>
      <button class="btn btn-outline-primary" onclick="applyBookSearch()">${t('find')}</button>
    </div>` + table([t('col_book'), t('author'), t('year'), t('col_stock')],
        page.content.map(b => {
            const pct = b.totalCopies ? Math.round(b.availableCopies / b.totalCopies * 100) : 0;
            return [`<strong>${esc(b.title)}</strong><span class="cell-sub">ISBN ${esc(b.isbn)}</span>`,
                esc(b.authorName), b.publishYear,
                `<div class="stock"><span>${t('stock')(b.availableCopies, b.totalCopies)}</span>
                   <div class="progress-bar-mini"><i style="width:${pct}%"></i></div></div>`];
        }),
        page.content.map(b => editBtn('books', b.id) + delBtn('books', b.id))) + `
    <div class="d-flex justify-content-center align-items-center gap-3">
      <button class="btn btn-outline-secondary" ${page.page === 0 ? 'disabled' : ''}
        onclick="bookPage--;show('books')">←</button>
      <span>${t('pageOf')(page.page + 1, Math.max(page.totalPages, 1))}</span>
      <button class="btn btn-outline-secondary" ${page.page + 1 >= page.totalPages ? 'disabled' : ''}
        onclick="bookPage++;show('books')">→</button>
    </div>`;
}
function applyBookSearch() {
    bookQuery = $('#q').value;
    bookPage = 0;
    show('books');
}

/* ===== Выдачи ===== */
function setLoanStatus(s) { loanStatus = s; show('loans'); }

async function loadLoans() {
    let url = '/api/loans?';
    if (loanReader) url += `readerId=${loanReader}&`;
    if (loanStatus === 'active' || loanStatus === 'overdue') url += 'active=true';
    if (loanStatus === 'returned') url += 'active=false';
    const [all, readers, books] = await Promise.all([call(url), call('/api/readers'),
        call('/api/books?size=100&sort=title')]);
    const loans = loanStatus === 'overdue' ? all.filter(l => l.overdue) : all;
    const seg = [['all', 'f_all'], ['active', 'f_active'], ['returned', 'f_returned'], ['overdue', 'f_overdue']];
    const badge = l => l.returnDate ? `<span class="badge-status ok">${t('st_returned')}</span>`
        : (l.overdue ? `<span class="badge-status danger">${t('st_overdue')}</span>`
            : `<span class="badge-status warn">${t('st_onHand')}</span>`);
    $('#content').innerHTML = `
    <p class="page-sub">${t('loans_sub')}</p>
    <form class="card-box" onsubmit="save(event,'/api/loans')">
      <h5>${t('issueBook')}</h5>
      <div class="row g-2">
        <div class="col-md-5"><select class="form-select" name="readerId" required>${options(readers, r => r.fullName)}</select></div>
        <div class="col-md-5"><select class="form-select" name="bookId" required>${options(books.content, b => `${b.title} (${b.availableCopies})`)}</select></div>
        <div class="col-md-2"><button class="btn btn-primary w-100">${t('issue')}</button></div>
      </div>
    </form>
    <div class="card-box d-flex gap-3 flex-wrap align-items-center">
      <div class="seg">${seg.map(([v, k]) =>
        `<button class="${loanStatus === v ? 'active' : ''}" onclick="setLoanStatus('${v}')">${t(k)}</button>`).join('')}</div>
      <select class="form-select w-auto" onchange="loanReader=this.value;show('loans')">
        <option value="">${t('allReaders')}</option>${options(readers, r => r.fullName, loanReader)}
      </select>
    </div>` + table([t('col_book'), t('reader'), t('issued'), t('dueDate'), t('returned'), t('status')],
        loans.map(l => [`<strong>${esc(l.bookTitle)}</strong>`, esc(l.readerName), esc(l.loanDate), esc(l.dueDate),
            l.returnDate ? esc(l.returnDate) : '—', badge(l)]),
        loans.map(l => l.returnDate ? '' :
            `<button class="btn btn-sm btn-outline-secondary" onclick="giveBack(${l.id})">${t('giveBack')}</button>`));
}

/* ===== Навигация и запуск ===== */
const loaders = { home: loadHome, books: loadBooks, authors: loadAuthors, readers: loadReaders, loans: loadLoans };
async function show(tab) {
    current = tab;
    document.querySelectorAll('#nav [data-tab]').forEach(a => a.classList.toggle('active', a.dataset.tab === tab));
    try { await loaders[tab](); } catch (e) { toast(errorText(e), false); }
}

document.querySelectorAll('#nav [data-tab]').forEach(a =>
    a.addEventListener('click', ev => { ev.preventDefault(); show(a.dataset.tab); }));

$('#modal').addEventListener('click', ev => { if (ev.target.id === 'modal') closeModal(); });
document.addEventListener('keydown', ev => { if (ev.key === 'Escape') closeModal(); });

$('#lang').value = lang;
$('#lang').addEventListener('change', ev => {
    lang = ev.target.value;
    store('lang', lang);
    applyStatic();
    closeModal();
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
show('home');