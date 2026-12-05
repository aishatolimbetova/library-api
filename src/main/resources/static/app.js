const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g,
    c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let current = 'books', bookPage = 0, bookQuery = '', loanFilter = '';

function toast(msg, ok = true) {
    const t = $('#toast');
    t.textContent = msg; t.className = 'toast-msg ' + (ok ? 'ok' : 'err'); t.style.display = 'block';
    setTimeout(() => t.style.display = 'none', 3500);
}

async function call(url, method = 'GET', body) {
    const r = await fetch(url, { method, headers: {'Content-Type': 'application/json'},
        body: body ? JSON.stringify(body) : undefined });
    if (!r.ok) {
        let m = r.statusText;
        try { m = (await r.json()).message; } catch (e) { console.warn('Не удалось разобрать ошибку', e); }
        throw new Error(m);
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
    try { await call(url, 'POST', body); toast('Готово!'); show(current); }
    catch (e) { toast(e.message, false); }
}
async function remove(entity, id) {
    if (!confirm('Удалить запись?')) return;
    try { await call(`/api/${entity}/${id}`, 'DELETE'); toast('Удалено'); show(current); }
    catch (e) { toast(e.message, false); }
}
async function giveBack(id) {
    try { await call(`/api/loans/${id}/return`, 'POST'); toast('Книга возвращена'); show(current); }
    catch (e) { toast(e.message, false); }
}

const delBtn = (entity, id) =>
    `<button class="btn btn-sm btn-outline-danger" onclick="remove('${entity}',${id})">Удалить</button>`;

function table(head, rows, actions) {
    return `<div class="card-box table-responsive"><table class="table table-hover align-middle mb-0">
    <thead><tr>${head.map(h => `<th>${h}</th>`).join('')}<th></th></tr></thead>
    <tbody>${rows.map((r, i) => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}
      <td class="text-end">${actions[i]}</td></tr>`).join('') ||
    `<tr><td colspan="${head.length + 1}" class="text-center text-muted">Пока пусто</td></tr>`}
    </tbody></table></div>`;
}
const options = (list, label) => list.map(x => `<option value="${x.id}">${esc(label(x))}</option>`).join('');

async function loadAuthors() {
    const list = await call('/api/authors');
    $('#content').innerHTML = `
    <form class="card-box" onsubmit="save(event,'/api/authors')">
      <h5>Новый автор</h5>
      <div class="row g-2">
        <div class="col-md-6"><input class="form-control" name="fullName" placeholder="ФИО" required></div>
        <div class="col-md-3"><input class="form-control" name="birthYear" type="number" placeholder="Год рождения" required></div>
        <div class="col-md-3"><button class="btn btn-primary w-100">Добавить</button></div>
      </div>
    </form>` + table(['ID','ФИО','Год рождения'],
        list.map(a => [a.id, a.fullName, a.birthYear]), list.map(a => delBtn('authors', a.id)));
}

async function loadReaders() {
    const list = await call('/api/readers');
    $('#content').innerHTML = `
    <form class="card-box" onsubmit="save(event,'/api/readers')">
      <h5>Новый читатель</h5>
      <div class="row g-2">
        <div class="col-md-4"><input class="form-control" name="fullName" placeholder="ФИО" required></div>
        <div class="col-md-3"><input class="form-control" name="email" type="email" placeholder="Email" required></div>
        <div class="col-md-3"><input class="form-control" name="phone" placeholder="Телефон" required></div>
        <div class="col-md-2"><button class="btn btn-primary w-100">Добавить</button></div>
      </div>
    </form>` + table(['ID','ФИО','Email','Телефон'],
        list.map(r => [r.id, r.fullName, r.email, r.phone]), list.map(r => delBtn('readers', r.id)));
}

async function loadBooks() {
    const [page, authors] = await Promise.all([
        call(`/api/books?page=${bookPage}&size=5&sort=title&title=${encodeURIComponent(bookQuery)}`),
        call('/api/authors')]);
    $('#content').innerHTML = `
    <form class="card-box" onsubmit="save(event,'/api/books')">
      <h5>Новая книга</h5>
      <div class="row g-2">
        <div class="col-md-3"><input class="form-control" name="title" placeholder="Название" required></div>
        <div class="col-md-2"><input class="form-control" name="isbn" placeholder="ISBN" required></div>
        <div class="col-md-2"><input class="form-control" name="publishYear" type="number" placeholder="Год" required></div>
        <div class="col-md-1"><input class="form-control" name="totalCopies" type="number" min="1" placeholder="Шт." required></div>
        <div class="col-md-2"><select class="form-select" name="authorId" required>${options(authors, a => a.fullName)}</select></div>
        <div class="col-md-2"><button class="btn btn-primary w-100">Добавить</button></div>
      </div>
    </form>
    <div class="card-box d-flex gap-2">
      <input id="q" class="form-control" placeholder="Поиск по названию" value="${esc(bookQuery)}">
      <button class="btn btn-outline-primary" onclick="bookQuery=$('#q').value;bookPage=0;show('books')">Найти</button>
    </div>` + table(['ID','Название','Автор','ISBN','Год','Свободно / Всего'],
        page.content.map(b => [b.id, b.title, b.authorName, b.isbn, b.publishYear,
            `${b.availableCopies} / ${b.totalCopies}`]),
        page.content.map(b => delBtn('books', b.id))) + `
    <div class="d-flex justify-content-center align-items-center gap-3">
      <button class="btn btn-outline-secondary" ${page.page === 0 ? 'disabled' : ''}
        onclick="bookPage--;show('books')">←</button>
      <span>Страница ${page.page + 1} из ${Math.max(page.totalPages, 1)}</span>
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
      <h5>Выдать книгу</h5>
      <div class="row g-2">
        <div class="col-md-5"><select class="form-select" name="readerId" required>${options(readers, r => r.fullName)}</select></div>
        <div class="col-md-5"><select class="form-select" name="bookId" required>${options(books.content, b => `${b.title} (${b.availableCopies})`)}</select></div>
        <div class="col-md-2"><button class="btn btn-primary w-100">Выдать</button></div>
      </div>
    </form>
    <div class="card-box">
      <select class="form-select w-auto" onchange="loanFilter=this.value;show('loans')">
        <option value="" ${loanFilter===''?'selected':''}>Все выдачи</option>
        <option value="active" ${loanFilter==='active'?'selected':''}>Только активные</option>
        <option value="overdue" ${loanFilter==='overdue'?'selected':''}>Просроченные</option>
      </select>
    </div>` + table(['ID','Книга','Читатель','Выдана','Вернуть до','Возвращена','Статус'],
        loans.map(l => [l.id, l.bookTitle, l.readerName, l.loanDate, l.dueDate, l.returnDate ?? '—',
            l.returnDate ? 'Возвращена' : (l.overdue ? 'Просрочена' : 'На руках')]),
        loans.map(l => l.returnDate ? '' :
            `<button class="btn btn-sm btn-success" onclick="giveBack(${l.id})">Вернуть</button>`));
}

const loaders = { books: loadBooks, authors: loadAuthors, readers: loadReaders, loans: loadLoans };
async function show(tab) {
    current = tab;
    document.querySelectorAll('#nav [data-tab]').forEach(a => a.classList.toggle('active', a.dataset.tab === tab));
    try { await loaders[tab](); } catch (e) { toast(e.message, false); }
}
document.querySelectorAll('#nav [data-tab]').forEach(a =>
    a.addEventListener('click', ev => { ev.preventDefault(); show(a.dataset.tab); }));
show('books');