/* ==========================================================
   Общие компоненты и страницы сайта. Контент — в js/data.js
   ========================================================== */
(function () {
const S = window.SITE, C = S.company;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const dash = v => v ? esc(v) : '—';
const svc = k => S.services.find(s => s.key === k || s.slug === k);
const typeName = k => (svc(k) || {}).title || '';
const img = (src, alt, eager) => `<img src="${src}" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'}>`;
const arrow = '<i>→</i>';
const priceTxt = p => p ? esc(p) : 'Стоимость — по запросу';
const page = document.body.dataset.page, slug = document.body.dataset.slug;

const NAV = [['/uslugi/', 'Услуги'], ['/proekty/', 'Проекты'], ['/#prices', 'Цены'], ['/o-kompanii/', 'О компании'], ['/blog/', 'Блог'], ['/kontakty/', 'Контакты']];

/* ---------- layout ---------- */
function header() {
  const p = location.pathname;
  const links = NAV.map(([h, t]) => `<a href="${h}"${h.length > 2 && !h.includes('#') && p.startsWith(h) ? ' class="act"' : ''}>${t}</a>`).join('');
  return `<header class="hdr" id="hdr"><div class="in">
    <a href="/" class="logo" aria-label="${esc(C.name)} — на главную"><b>${esc(C.name)}</b><span>${esc(C.tagline)}</span></a>
    <nav class="nav" aria-label="Основное меню">${links}</nav>
    <div class="hr"><a class="tel" href="tel:${C.phoneHref}">${esc(C.phone)}</a><a class="btn-s" href="/#calc">Рассчитать</a>
    <button class="burger" id="burger" aria-label="Открыть меню" aria-expanded="false"><span></span><span></span></button></div>
  </div></header>
  <div class="mmenu" id="mmenu">${NAV.map(([h, t]) => `<a class="h" href="${h}">${t}</a>`).join('')}<a class="h" href="/#calc">Калькулятор</a>
    <div class="foot"><a class="tel" href="tel:${C.phoneHref}">${esc(C.phone)}</a>${messengers()}<a class="btn" href="/#calc">Рассчитать стоимость</a></div></div>`;
}
function messengers() {
  const m = C.messengers, names = { telegram: 'Telegram', whatsapp: 'WhatsApp', vk: 'VK' };
  const on = Object.keys(names).filter(k => m[k]);
  return on.length ? `<div class="msg">${on.map(k => `<a href="${esc(m[k])}" target="_blank" rel="noopener">${names[k]}</a>`).join('')}</div>` : '';
}
function footer() {
  return `<footer class="ftr" id="footer"><div class="wrap"><div class="g">
    <div><a href="/" class="logo"><b>${esc(C.name)}</b><span>${esc(C.tagline)}</span></a>
      <p class="ftxt">Ремонт квартир в Казани: косметический, капитальный и под ключ.</p></div>
    <div><h4>Услуги</h4><ul>${S.services.map(s => `<li><a href="/uslugi/${s.slug}/">${s.title}</a></li>`).join('')}<li><a href="/uslugi/">Все услуги</a></li></ul></div>
    <div><h4>Компания</h4><ul><li><a href="/proekty/">Проекты</a></li><li><a href="/#prices">Цены</a></li><li><a href="/#calc">Калькулятор</a></li><li><a href="/o-kompanii/">О компании</a></li><li><a href="/blog/">Блог</a></li><li><a href="/kontakty/">Контакты</a></li></ul></div>
    <div class="ct"><h4>Контакты</h4><a class="tel" href="tel:${C.phoneHref}">${esc(C.phone)}</a><br>
      <a href="mailto:${esc(C.email)}">${esc(C.email)}</a><br>${esc(C.address)} · ${esc(C.area)}<br>${esc(C.hours)}${messengers()}</div>
  </div>
  <div class="bot cap"><span>© ${new Date().getFullYear()} ${esc(C.name)}. ${esc(C.legal)}</span><a href="/politika/">Политика обработки персональных данных</a></div>
  </div></footer>
  <a class="fab" href="/kontakty/#form" aria-label="Связаться"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12Z"/></svg></a>
  <div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Просмотр фото"><button class="x" aria-label="Закрыть">×</button><button class="pv" aria-label="Предыдущее">←</button><img alt=""><button class="nx" aria-label="Следующее">→</button><div class="cnt cap"></div></div>`;
}
const crumbs = items => `<nav class="crumbs cap" aria-label="Навигация"><a href="/">Главная</a>${items.map(([h, t]) => h ? `<span><a href="${h}">${esc(t)}</a></span>` : `<span>${esc(t)}</span>`).join('')}</nav>`;
const phero = (src, title, lead, cr, btns) => `<section class="phero on-photo">${img(src, title, 1)}<div class="in"><div>${crumbs(cr)}<h1 class="h">${title}</h1></div>
  <div>${lead ? `<p>${esc(lead)}</p>` : ''}<div class="btns">${btns || `<a class="btn" href="#form">Получить расчёт</a>`}</div></div></div></section>`;
const phead = (title, cr, lead) => `<section class="phead"><div class="wrap">${crumbs(cr)}<div class="q-top" style="margin-bottom:0"><h1 class="h rv">${title}</h1>${lead ? `<p class="txt rv">${esc(lead)}</p>` : ''}</div></div></section>`;
const qtop = (t, txt, tag = 'h2') => `<div class="q-top"><${tag} class="h h2 rv">${t}</${tag}>${txt ? `<p class="txt rv">${esc(txt)}</p>` : ''}</div>`;

/* ---------- sections ---------- */
const numGrid = (arr, cls = '') => `<div class="num-grid ${cls}">${arr.map(([t, d], i) => `<div class="rv"><em>${String(i + 1).padStart(2, '0')}</em><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('')}</div>`;

const secAdvantages = () => `<section class="sec" id="advantages"><div class="wrap">${qtop('Качество,<br>надёжность,<br>комфорт', 'Мы проектируем и ремонтируем квартиры так, чтобы каждое решение — от планировки до последнего плинтуса — работало на удобство жизни.')}${numGrid(S.advantages)}</div></section>`;

const typeCards = () => `<div class="cards">${S.services.map((s, i) => `<div class="rv"><a class="card" href="/uslugi/${s.slug}/">${img(s.img, s.title)}<span class="num cap">0${i + 1}</span><span class="lbl"><b>${s.title.replace(' ', '<br>')}</b><span>↗</span></span></a>
  <div class="card-d"><p>${esc(s.lead)}</p><a class="link" href="/uslugi/${s.slug}/">Подробнее ${arrow}</a></div></div>`).join('')}</div>`;
const secTypes = () => `<section class="sec" id="types" style="padding-top:0"><div class="wrap"><div class="s-top"><h2 class="h h2 rv">Виды ремонта</h2><a class="link rv" href="/uslugi/">Все услуги ${arrow}</a></div>${typeCards()}</div></section>`;

const pcard = p => `<article class="pc rv" data-type="${p.type}"><a class="ph zoom" href="/proekty/${p.slug}/">${img(p.cover, p.title)}</a>
  <div class="m cap">${p.complex ? esc(p.complex) + ' · ' : ''}${typeName(p.type)}</div><h3><a href="/proekty/${p.slug}/">${esc(p.title)}</a></h3>
  <dl><div><dt>Площадь</dt><dd>${dash(p.area)}</dd></div><div><dt>Срок</dt><dd>${dash(p.term)}</dd></div><div><dt>Тип ремонта</dt><dd>${svc(p.type).short}</dd></div><div><dt>Стоимость</dt><dd>${dash(p.price)}</dd></div></dl></article>`;
const secProjects = () => `<section class="banner on-photo" id="projects"><img data-par src="/images/projects-banner.jpg" alt="Реализованный интерьер" loading="lazy">
  <span class="c tl cap">Избранные объекты</span><h2 class="h rv">Проекты</h2><span class="c bl cap">Квартиры · Казань</span><a class="c br link" href="/proekty/">Все проекты ${arrow}</a></section>
  <section class="sec" style="padding-top:clamp(50px,6vw,80px)"><div class="wrap"><div class="pgrid home">${S.projects.slice(0, 3).map(pcard).join('')}</div>
  <div style="margin-top:56px;display:flex;justify-content:center"><a class="btn o rv" href="/proekty/">Смотреть все проекты ${arrow}</a></div></div></section>`;

const priceGrid = () => `<div class="prices">${S.services.map(s => `<div class="rv"><span class="cap" style="opacity:.6">${s.short}</span><h3>${s.title}</h3><div class="pr">${priceTxt(s.price)}</div>
  <ul>${s.works.slice(0, 5).map(w => `<li>${esc(w)}</li>`).join('')}</ul><div class="btns"><a class="btn" href="/#calc">Рассчитать стоимость</a><a class="link" href="/uslugi/${s.slug}/" style="padding:10px 0">Подробнее ${arrow}</a></div></div>`).join('')}</div>`;
const secPrices = (light) => `<section class="sec ${light ? 'light-prices' : 'dark'}" id="prices"><div class="wrap">${qtop('Стоимость<br>ремонта', 'Точная стоимость зависит от площади, состояния квартиры и материалов. Мы фиксируем её в смете после замера.')}${priceGrid()}</div></section>`;

const secCalc = () => `<section class="sec milk" id="calc"><div class="wrap"><div class="calc">
  <div><h2 class="h h2 rv">Калькулятор<br>стоимости</h2><p class="txt rv" style="margin-top:28px">Ответьте на несколько вопросов — подготовим предварительный расчёт и предложим подходящий формат ремонта. Ответы можно изменить на любом шаге.</p></div>
  <div class="calc-box rv" id="calcBox"></div></div></div></section>`;

const secSteps = () => stagesSection('Этапы<br>ремонта', 'Наш регламент работы: от первой встречи до финальной меблировки. Нажмите на этап, чтобы раскрыть подробности.', 'steps');

const mosaic = (items, group) => `<div class="mosaic">${items.map(([t, src]) => `<a class="rv" href="${src}" data-lb="${group}" data-cap="${esc(t)}">${img(src, t)}<span class="cap">${esc(t)}</span></a>`).join('')}</div>`;
const secQuality = () => `<section class="sec dark" id="quality"><div class="wrap">${qtop('Качество<br>в деталях', 'Ровные плоскости, аккуратные примыкания, продуманный свет — из этих деталей складывается интерьер, в котором приятно жить.')}${mosaic(S.quality, 'q')}</div></section>`;

const facts = () => `<div class="facts">${S.about.facts.map(([v, l]) => `<div><b>${v ? esc(v) : '—'}</b><span>${esc(l)}</span></div>`).join('')}</div>`;
const person = () => { const d = S.about.director; return `<div class="person"><div class="av">${d.photo ? img(d.photo, d.name) : 'Фото руководителя'}</div><div><b>${esc(d.name)}</b><span>${esc(d.role)}</span></div></div>`; };
const secAbout = () => `<section class="sec" id="about"><div class="wrap"><div class="split"><div class="ph rv">${img('/images/projects/polushkina-1/36.jpg', 'Интерьер — работа компании')}</div>
  <div><h2 class="h h2 rv">О компании</h2><div class="rv" style="margin-top:28px">${S.about.text.map(t => `<p class="txt">${esc(t)}</p>`).join('')}</div>${facts()}
  <a class="link" href="/o-kompanii/" style="margin-top:32px">Подробнее о компании ${arrow}</a></div></div></div></section>`;

const secReviews = () => `<section class="sec milk" id="reviews"><div class="wrap">${qtop('Отзывы<br>клиентов', 'Мнения наших клиентов о ремонте, сроках и результате.')}
  <div class="reviews">${S.reviews.map(r => `<article class="rv-card rv"><div class="ph">${img(r.img, 'Объект: ' + r.object)}</div><div class="bd">${r.template ? '<span class="ph-note">Шаблон отзыва</span>' : ''}
  <q>${esc(r.text)}</q><b>${esc(r.name)}</b><small>${esc(r.object)} · ${esc(r.type)}</small></div></article>`).join('')}</div></div></section>`;

const secGuarantees = () => `<section class="sec dark" id="guarantees"><div class="wrap">${qtop('Гарантии<br>и условия', 'Прозрачные правила сотрудничества — до начала работ и на каждом этапе.')}
  <div class="glist">${S.guarantees.map(([t, d], i) => `<div class="rv"><em>${String(i + 1).padStart(2, '0')}</em><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('')}</div></div></section>`;

const faqList = arr => `<div class="faq">${arr.map(([q, a]) => `<details><summary>${esc(q)}<i>+</i></summary><div class="a">${esc(a)}</div></details>`).join('')}</div>`;
const secFaq = (arr = S.faq) => `<section class="sec" id="faq"><div class="wrap"><div class="faq-wrap"><div><h2 class="h h2 rv">Частые<br>вопросы</h2><p class="txt rv" style="margin-top:28px">Не нашли ответ? Позвоните: <a href="tel:${C.phoneHref}"><b>${esc(C.phone)}</b></a></p></div>${faqList(arr)}</div></div></section>`;

function leadForm(id, btn = 'Получить расчёт', comment) {
  return `<form class="form js-form" id="${id}" novalidate data-form="${id}">
    <div class="f"><label class="cap" for="${id}-n">Имя</label><input id="${id}-n" name="name" type="text" placeholder="Как к вам обращаться" autocomplete="name"><div class="e">Укажите имя</div></div>
    <div class="f"><label class="cap" for="${id}-p">Телефон</label><input id="${id}-p" name="phone" type="tel" placeholder="+7 (___) ___-__-__" autocomplete="tel" inputmode="tel"><div class="e">Укажите номер телефона полностью</div></div>
    ${comment ? `<div class="f"><label class="cap" for="${id}-c">Комментарий</label><textarea id="${id}-c" name="comment" placeholder="Площадь, адрес, пожелания"></textarea></div>` : ''}
    <label class="chk"><input type="checkbox" name="consent"><span>Я согласен на обработку персональных данных в соответствии с <a href="/politika/" target="_blank">политикой</a></span></label>
    <button class="btn" type="submit" style="align-self:flex-start">${btn} <span>→</span></button><p class="fmsg" role="status"></p></form>`;
}
const secCta = (title = 'Обсудим<br>ваш проект?', photo = '/images/projects/polushkina-1/23.jpg', btn) => `<section class="sec milk cta" id="form"><div class="wrap"><div class="g">
  <div><h2 class="h rv">${title}</h2><p class="txt rv">Расскажите о своей квартире — подготовим предварительный расчёт и предложим подходящий формат ремонта.</p><div class="cta-ph rv">${img(photo, 'Интерьер')}</div></div>
  <div class="rv">${leadForm('lead', btn)}</div></div></div></section>`;


/* ---------- ход работ (js/stages.js) ---------- */
const KEY_SOLUTIONS = ['Механизированная штукатурка стен по маякам с лазерным уровнем', 'Утепление пола плитами PENOPLEX, армирующая сетка 50 × 50 мм (проволока 3 мм)', 'Водяной тёплый пол с шагом труб 15 см и демпферной лентой по периметру', 'Стяжка ориентировочно 7–9 см', 'Каркасы санузлов, обшитые ЦСП в два слоя, двухслойная гидроизоляция', 'Внешние углы плитки — запил под 45°, без металлических и пластиковых уголков', 'Эпоксидная затирка швов в санузлах', 'Подготовка стен: стеклохолст, шпаклёвка, шлифовка и контроль инспекционной лампой', 'Закладные под свет, встроенные карнизы и трековые системы по плану освещения', 'Технический надзор и акты на ключевых этапах'];
function stageBlocks(bl) {
  let out = '', list = [];
  const flush = () => { if (list.length) { out += `<ul class="dash">${list.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`; list = []; } };
  bl.forEach(b => { if (Array.isArray(b)) { out += `<ul class="dash">${b.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`; } else if (b.startsWith('# ')) { out += `<h3>${esc(b.slice(2))}</h3>`; } else { out += `<p>${esc(b)}</p>`; } });
  return out;
}
function stagesSection(title = 'Ход работ<br>по этапам', lead = '', id = 'stages') {
  const st = window.STAGES || []; if (!st.length) return '';
  return `<section class="sec${id === 'steps' ? '' : ' milk'}" id="${id}"><div class="wrap"><div class="faq-wrap"><div><h2 class="h h2 rv">${title}</h2><p class="txt rv" style="margin-top:28px">${lead || `От первой встречи до финальной меблировки: ${st.length} этапов, которые мы проходим на каждом объекте. Нажмите на этап, чтобы раскрыть подробности.`}</p>
  <button class="link" id="stagesAll" style="margin-top:26px">Раскрыть все ${arrow}</button></div>
  <div class="faq stages">${st.map(([t, bl], i) => `<details><summary><span class="sn">${String(i + 1).padStart(2, '0')}</span><span class="st">${esc(t)}</span><i>+</i></summary><div class="a prose">${stageBlocks(bl)}</div></details>`).join('')}</div></div></div></section>`;
}

/* ---------- pages ---------- */
const P = {};
P.home = () => `<section class="hero on-photo">${img('/images/hero-main.jpg', 'Домашний кинотеатр в интерьере квартиры', 1)}<span class="meta cap">Казань</span>
  <div class="in"><h1 class="h">Ремонт квартир<br>под ключ<br>в Казани</h1><div class="side"><p>Создаём пространства, в которых хочется жить. Косметический, капитальный ремонт и ремонт под ключ — от сметы до сдачи объекта.</p>
  <div class="btns"><a class="btn" href="#calc">Рассчитать стоимость</a><a class="btn o" href="/proekty/">Наши проекты</a></div><a class="tel" href="tel:${C.phoneHref}">${esc(C.phone)}</a></div></div></section>
  ${secAdvantages()}${secTypes()}${secProjects()}${secPrices()}${secCalc()}${secSteps()}${secQuality()}${secAbout()}${secReviews()}${secGuarantees()}${secFaq()}${secCta()}`;

P.services = () => `${phero('/images/projects-banner.jpg', 'Услуги', 'Три формата ремонта для разных задач — от быстрого обновления до полной реализации под ключ.', [[0, 'Услуги']], '<a class="btn" href="/#calc">Рассчитать стоимость</a><a class="btn o" href="#form">Оставить заявку</a>')}
  <section class="sec"><div class="wrap">${qtop('Ремонт<br>для любой задачи', 'Подберём формат работ под состояние квартиры, бюджет и сроки. Каждый вид ремонта начинается со сметы и заканчивается сдачей объекта.')}${typeCards()}</div></section>
  ${S.services.map((s, i) => `<section class="sec ${i % 2 ? 'milk' : 'dark'}"><div class="wrap"><div class="split"><div class="ph wide rv" ${i % 2 ? 'style="order:2"' : ''}>${img(s.hero, s.title)}</div>
  <div><span class="cap" style="opacity:.6">0${i + 1} · ${s.short}</span><h2 class="h h2 rv" style="margin:14px 0 24px">${s.title}</h2><p class="txt rv">${esc(s.text)}</p>
  <ul class="dash rv" style="margin:26px 0 30px">${s.works.map(w => `<li>${esc(w)}</li>`).join('')}</ul><p class="cap" style="margin-bottom:22px">${priceTxt(s.price)}</p>
  <div class="btns"><a class="btn" href="/uslugi/${s.slug}/">Подробнее</a><a class="btn o" href="/#calc">Рассчитать</a></div></div></div></div></section>`).join('')}
  ${secPrices(true)}${secSteps(true)}${secFaq()}${secCta()}`;

P.service = () => {
  const s = svc(slug), others = S.services.filter(x => x !== s), rel = S.projects.filter(p => p.type === s.key).slice(0, 3);
  return `${phero(s.hero, s.title, s.lead, [['/uslugi/', 'Услуги'], [0, s.title]], '<a class="btn" href="/#calc">Рассчитать стоимость</a><a class="btn o" href="#form">Оставить заявку</a>')}
  <section class="sec"><div class="wrap"><div class="split"><div><h2 class="h h2 rv">Что входит</h2><p class="txt rv" style="margin:28px 0">${esc(s.text)}</p><p class="cap rv">${priceTxt(s.price)}</p></div>
  <ul class="dash rv">${s.works.map(w => `<li>${esc(w)}</li>`).join('')}</ul></div></div></section>
  <section class="sec dark"><div class="wrap">${qtop('Преимущества', 'Почему клиенты выбирают нас для этого формата работ.')}${numGrid(s.plus, 'c3')}</div></section>
  ${rel.length ? `<section class="sec"><div class="wrap"><div class="s-top"><h2 class="h h2 rv">Проекты</h2><a class="link" href="/proekty/?type=${s.key}">Все проекты ${arrow}</a></div><div class="pgrid">${rel.map(pcard).join('')}</div></div></section>` : ''}
  <section class="sec milk light-prices"><div class="wrap"><div class="split" style="align-items:start"><div><h2 class="h h2 rv">Стоимость</h2><p class="txt rv" style="margin-top:28px">Итоговая сумма зависит от площади, состояния помещения и материалов. Точный расчёт — в смете после замера.</p></div>
  <div class="rv"><div class="est">${priceTxt(s.price)}</div><p class="txt" style="margin-bottom:28px">Предварительно оценить бюджет поможет калькулятор.</p><div class="btns"><a class="btn" href="/#calc">Рассчитать стоимость</a><a class="btn o" href="#form">Заказать замер</a></div></div></div></div></section>
  ${secSteps()}
  ${secFaq(s.faq.concat(S.faq.slice(0, 2)))}
  <section class="sec dark" style="padding:clamp(60px,8vw,100px) 0"><div class="wrap"><div class="s-top" style="margin-bottom:36px"><h2 class="h h2">Другие услуги</h2></div><div class="cards" style="grid-template-columns:1fr 1fr">${others.map(o => `<a class="card" href="/uslugi/${o.slug}/" style="aspect-ratio:16/10">${img(o.img, o.title)}<span class="lbl"><b>${o.title}</b><span>↗</span></span></a>`).join('')}</div></div></section>
  ${secCta('Обсудим<br>ваш ремонт?', s.img)}`;
};

P.projects = () => `${phead('Проекты', [[0, 'Проекты']], 'Реализованные объекты: интерьеры, отделка и инженерные решения. Выберите тип ремонта, чтобы отфильтровать проекты.')}
  <section class="sec" style="padding-top:0"><div class="wrap"><div class="filters" role="group" aria-label="Фильтр проектов"><button class="act" data-f="all">Все</button>${S.services.map(s => `<button data-f="${s.key}">${s.title}</button>`).join('')}</div>
  <div class="pgrid" id="pgrid">${S.projects.map(pcard).join('')}</div><p class="txt" id="pempty" style="display:none">Проектов этого типа пока нет.</p></div></section>${secCta('Обсудим<br>ваш проект?')}`;

P.project = () => {
  const p = S.projects.find(x => x.slug === slug), others = S.projects.filter(x => x !== p).slice(0, 3);
  return `${phero(p.cover, esc(p.title), (p.complex ? p.complex + ' · ' : '') + typeName(p.type), [['/proekty/', 'Проекты'], [0, p.title]], '<a class="btn" href="#form">Обсудить похожий проект</a>')}
  <section class="sec" style="padding-top:clamp(50px,6vw,80px)"><div class="wrap"><dl class="pmeta rv"><div><dt class="cap">Площадь</dt><dd>${dash(p.area)}</dd></div><div><dt class="cap">Тип ремонта</dt><dd>${svc(p.type).short}</dd></div><div><dt class="cap">Срок</dt><dd>${dash(p.term)}</dd></div><div><dt class="cap">Стоимость</dt><dd>${dash(p.price)}</dd></div></dl>
  <div class="split" style="align-items:start;margin-top:clamp(50px,7vw,90px)"><div class="prose rv"><h2>О проекте</h2><p>${esc(p.text)}</p><p>${p.complex ? 'Объект: ' + esc(p.complex) + '. ' : ''}Вид работ: ${typeName(p.type).toLowerCase()}.</p>
  <p>Каждый проект мы ведём по единому регламенту: от знакомства с заказчиком и замеров до финальной приёмки и меблировки. Ниже — подробный ход работ из ${(window.STAGES || []).length} этапов, по которому выполняется ремонт.</p><p><a class="link" href="#stages">Смотреть ход работ ${arrow}</a></p></div>
  <div class="prose rv"><h2>Использованные решения</h2><ul class="dash">${p.solutions.concat(KEY_SOLUTIONS).map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></div></div></section>
  ${stagesSection()}
  <section class="sec" style="padding-top:0"><div class="wrap"><div class="pgal">${p.photos.map((src, i) => `<a href="${src}" data-lb="p" data-cap="${esc(p.title)}" class="rv">${img(src, p.title + ' — фото ' + (i + 1))}</a>`).join('')}</div>
  <div style="margin-top:56px;display:flex;flex-wrap:wrap;gap:12px;justify-content:center"><a class="btn" href="#form">Обсудить похожий проект</a><a class="btn o" href="/proekty/">Все проекты</a></div></div></section>
  <section class="sec dark"><div class="wrap"><div class="s-top"><h2 class="h h2">Другие проекты</h2><a class="link" href="/proekty/">Все проекты ${arrow}</a></div><div class="pgrid">${others.map(pcard).join('')}</div></div></section>
  ${secCta('Хотите<br>так же?', p.photos[1] || p.cover, 'Обсудить похожий проект')}`;
};

P.about = () => `${phero('/images/projects/vasilevo-raduzhnaya-3/35.jpg', 'О компании', 'Ремонт квартир в Казани с вниманием к деталям и ответственностью за результат.', [[0, 'О компании']], '<a class="btn" href="/proekty/">Наши проекты</a><a class="btn o" href="#form">Связаться</a>')}
  <section class="sec"><div class="wrap"><div class="split"><div><h2 class="h h2 rv">Наш подход</h2><div class="rv" style="margin-top:28px">${S.about.text.map(t => `<p class="txt">${esc(t)}</p>`).join('')}</div>${facts()}</div><div class="ph rv">${img('/images/projects/grivskaya-12b/16.jpg', 'Интерьер после ремонта')}</div></div></div></section>
  <section class="sec dark"><div class="wrap">${qtop('Принципы<br>работы', 'То, на чём строится каждый наш проект.')}${numGrid(S.about.principles, 'c2')}</div></section>
  ${secSteps()}${secQuality()}${secReviews()}${secGuarantees()}${secCta()}`;

P.contacts = () => `${phead('Контакты', [[0, 'Контакты']], 'Позвоните, напишите или оставьте заявку — согласуем удобное время замера.')}
  <section class="sec" style="padding-top:0" id="form"><div class="wrap"><div class="cgrid"><div><dl class="clist rv">
  <div><dt class="cap">Телефон</dt><dd><a href="tel:${C.phoneHref}">${esc(C.phone)}</a></dd></div><div><dt class="cap">E-mail</dt><dd><a href="mailto:${esc(C.email)}">${esc(C.email)}</a></dd></div>
  <div><dt class="cap">Адрес / зона работы</dt><dd>${esc(C.address)} · ${esc(C.area)}</dd></div><div><dt class="cap">Режим работы</dt><dd>${esc(C.hours)}</dd></div>
  <div><dt class="cap">Мессенджеры</dt><dd style="font-family:var(--body)">${messengers().replace('class="msg"', 'class="msg" style="filter:invert(1)"')}</dd></div></dl>
  <div class="map rv">${C.mapEmbed ? `<iframe src="${esc(C.mapEmbed)}" title="Карта" loading="lazy"></iframe>` : '<span class="cap">Карта появится после указания адреса офиса</span>'}</div></div>
  <div class="rv"><h2 class="h h2" style="margin-bottom:36px">Написать нам</h2>${leadForm('contact', 'Отправить заявку', true)}</div></div></div></section>`;

P.blog = () => `${phead('Блог', [[0, 'Блог']], 'Статьи о ремонте, материалах и дизайне интерьера появятся здесь совсем скоро.')}
  <section class="sec" style="padding-top:0"><div class="wrap"><div class="map" style="aspect-ratio:auto;padding:clamp(50px,8vw,110px) 24px"><div><p class="h" style="font-size:clamp(28px,3.4vw,44px);color:var(--ink)">Скоро здесь будут статьи</p><p class="txt" style="margin:18px auto 28px">Пока раздел пуст. Посмотрите наши проекты или узнайте стоимость ремонта.</p><div class="btns" style="justify-content:center"><a class="btn" href="/proekty/">Наши проекты</a><a class="btn o" href="/#calc">Рассчитать стоимость</a></div></div></div></div></section>${secCta()}`;

P.privacy = () => `${phead('Политика<br>конфиденциальности', [[0, 'Политика обработки персональных данных']])}
  <section class="sec" style="padding-top:0"><div class="wrap prose"><p><span class="ph-note">Шаблон — согласуйте текст с юристом</span></p>
  <h3>1. Общие положения</h3><p>Настоящая политика определяет порядок обработки персональных данных пользователей сайта ${esc(C.name)} (далее — Оператор) в соответствии с Федеральным законом № 152-ФЗ «О персональных данных».</p>
  <h3>2. Какие данные обрабатываются</h3><p>Имя, номер телефона, а также сведения, которые пользователь добровольно указывает в формах сайта.</p>
  <h3>3. Цели обработки</h3><p>Связь с пользователем, подготовка расчёта стоимости и консультация по услугам.</p>
  <h3>4. Хранение и защита</h3><p>Оператор принимает необходимые меры для защиты персональных данных и не передаёт их третьим лицам, кроме случаев, предусмотренных законодательством.</p>
  <h3>5. Отзыв согласия</h3><p>Пользователь может отозвать согласие, направив запрос на ${esc(C.email)}.</p>
  <h3>6. Реквизиты оператора</h3><p>${esc(C.legal)}</p></div></section>`;

P.notfound = () => `${phead('Страница<br>не найдена', [[0, '404']], 'Возможно, страница была перемещена. Перейдите на главную или в раздел проектов.')}<section class="sec" style="padding-top:0"><div class="wrap btns"><a class="btn" href="/">На главную</a><a class="btn o" href="/proekty/">Проекты</a></div></section>`;

/* ---------- render ---------- */
const main = document.getElementById('app');
main.insertAdjacentHTML('beforebegin', header());
main.innerHTML = (P[page] || P.notfound)();
main.insertAdjacentHTML('afterend', footer());

/* ---------- behaviour ---------- */
const b = document.body, burger = $('#burger');
burger.onclick = () => { const o = b.classList.toggle('menu-open'); burger.setAttribute('aria-expanded', o); };
$$('.mmenu a').forEach(a => a.addEventListener('click', () => b.classList.remove('menu-open')));
const hdr = $('#hdr'); addEventListener('scroll', () => hdr.classList.toggle('s', scrollY > 10), { passive: true });

const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in-v'); io.unobserve(e.target); } }), { threshold: .08, rootMargin: '0px 0px -30px 0px' });
$$('.rv').forEach(el => io.observe(el));
const par = $$('[data-par]');
if (par.length && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const run = () => par.forEach(im => { const r = im.parentElement.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; im.style.transform = `translateY(${(r.top + r.height / 2 - innerHeight / 2) / innerHeight * -6}%)`; });
  addEventListener('scroll', () => requestAnimationFrame(run), { passive: true }); run();
}
if (location.hash) setTimeout(() => { const t = document.getElementById(location.hash.slice(1)); t && t.scrollIntoView(); }, 60);

/* lightbox */
const lb = $('#lb'), lbImg = $('img', lb), lbCnt = $('.cnt', lb); let set = [], cur = 0;
const show = i => { cur = (i + set.length) % set.length; lbImg.src = set[cur].href; lbImg.alt = set[cur].dataset.cap || ''; lbCnt.textContent = `${set[cur].dataset.cap || ''}  ${cur + 1} / ${set.length}`; };
document.addEventListener('click', e => { const a = e.target.closest('[data-lb]'); if (!a) return; e.preventDefault(); set = $$(`[data-lb="${a.dataset.lb}"]`); show(set.indexOf(a)); lb.classList.add('on'); b.style.overflow = 'hidden'; });
const close = () => { lb.classList.remove('on'); b.style.overflow = ''; };
$('.x', lb).onclick = close; $('.pv', lb).onclick = () => show(cur - 1); $('.nx', lb).onclick = () => show(cur + 1);
lb.addEventListener('click', e => { if (e.target === lb) close(); });
document.addEventListener('keydown', e => { if (!lb.classList.contains('on')) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') show(cur - 1); if (e.key === 'ArrowRight') show(cur + 1); });
let tx = 0; lb.addEventListener('touchstart', e => tx = e.touches[0].clientX, { passive: true });
lb.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 50) show(cur + (d < 0 ? 1 : -1)); });

const sa = $('#stagesAll');
if (sa) sa.onclick = () => { const ds = $$('.stages details'), open = ds.some(d => !d.open); ds.forEach(d => d.open = open); sa.innerHTML = (open ? 'Свернуть все' : 'Раскрыть все') + ' <i>→</i>'; };
/* project filter */
const grid = $('#pgrid');
if (grid) {
  const apply = f => { $$('.filters button').forEach(x => x.classList.toggle('act', x.dataset.f === f)); let n = 0;
    $$('.pc', grid).forEach(c => { const on = f === 'all' || c.dataset.type === f; c.classList.toggle('hide', !on); if (on) { n++; c.classList.add('in-v'); } }); $('#pempty').style.display = n ? 'none' : 'block'; };
  $$('.filters button').forEach(x => x.onclick = () => { apply(x.dataset.f); history.replaceState(null, '', x.dataset.f === 'all' ? location.pathname : '?type=' + x.dataset.f); });
  const q = new URLSearchParams(location.search).get('type'); if (q && svc(q)) apply(q);
}

/* phone mask + validation + sending */
function mask(inp) {
  inp.addEventListener('input', () => { let d = inp.value.replace(/\D/g, ''); if (!d) { inp.value = ''; return; } if (d[0] === '8') d = '7' + d.slice(1); if (d[0] !== '7') d = '7' + d; d = d.slice(0, 11);
    let r = '+7'; if (d.length > 1) r += ' (' + d.slice(1, 4); if (d.length >= 4) r += ')'; if (d.length > 4) r += ' ' + d.slice(4, 7); if (d.length > 7) r += '-' + d.slice(7, 9); if (d.length > 9) r += '-' + d.slice(9, 11); inp.value = r; });
}
const validName = v => v.trim().length >= 2, validPhone = v => v.replace(/\D/g, '').length === 11;
async function send(data, msg, btn) {
  msg.className = 'fmsg on';
  if (!S.forms.endpoint) { msg.classList.add('err'); msg.innerHTML = `Онлайн-отправка заявок пока не подключена. Пожалуйста, позвоните нам: <a href="tel:${C.phoneHref}">${esc(C.phone)}</a>`; return false; }
  btn.disabled = true; msg.textContent = 'Отправляем…';
  try {
    const r = await fetch(S.forms.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ ...data, page: location.href, sent: new Date().toISOString() }) });
    if (!r.ok) throw 0; msg.textContent = 'Спасибо! Заявка отправлена — мы свяжемся с вами в ближайшее время.'; return true;
  } catch (e) { msg.classList.add('err'); msg.innerHTML = `Не удалось отправить заявку. Попробуйте ещё раз или позвоните: <a href="tel:${C.phoneHref}">${esc(C.phone)}</a>`; return false; }
  finally { btn.disabled = false; }
}
function check(form) {
  let ok = true; const n = form.elements.name, p = form.elements.phone, c = form.elements.consent;
  [[n, validName], [p, validPhone]].forEach(([el, fn]) => { const bad = !fn(el.value); el.closest('.f').classList.toggle('bad', bad); if (bad) ok = false; });
  const cb = !c.checked; c.closest('.chk').classList.toggle('bad', cb); if (cb) ok = false; return ok;
}
$$('.js-form').forEach(form => {
  mask(form.elements.phone);
  $$('input', form).forEach(i => i.addEventListener('input', () => { const f = i.closest('.f'); f && f.classList.remove('bad'); }));
  form.elements.consent.addEventListener('change', e => e.target.closest('.chk').classList.remove('bad'));
  form.addEventListener('submit', async e => { e.preventDefault(); const msg = $('.fmsg', form);
    if (!check(form)) { msg.className = 'fmsg on err'; msg.textContent = 'Проверьте выделенные поля и подтвердите согласие.'; return; }
    const ok = await send({ form: form.dataset.form, name: form.elements.name.value.trim(), phone: form.elements.phone.value, comment: form.elements.comment ? form.elements.comment.value : '' }, msg, $('button', form));
    if (ok) form.reset(); });
});

/* calculator */
const box = $('#calcBox');
if (box) {
  const Q = [
    { k: 'housing', t: 'Тип жилья', o: [['Новостройка', 'Без отделки или с предчистовой'], ['Вторичное жильё', 'Квартира с существующей отделкой']] },
    { k: 'area', t: 'Площадь квартиры', type: 'area' },
    { k: 'condition', t: 'Текущее состояние', o: [['Без отделки', 'Бетон, нет стяжки и штукатурки'], ['Предчистовая отделка', 'Стяжка и штукатурка выполнены'], ['Нужно обновление', 'Отделка устарела, инженерия в порядке'], ['Нужна полная замена', 'Включая проводку и трубы']] },
    { k: 'works', t: 'Необходимые работы', type: 'works' },
    { k: 'design', t: 'Дизайн-проект', o: [['Есть готовый', 'Работаем по вашему проекту'], ['Нужен дизайн-проект', 'Поможем с проектом'], ['Не нужен', 'Достаточно сметы и планировки']] },
    { k: 'start', t: 'Когда начать ремонт', o: [['В ближайший месяц'], ['Через 1–3 месяца'], ['Позже'], ['Пока изучаю варианты']] },
    { k: 'contacts', t: 'Контактные данные', type: 'contacts' }
  ];
  const EXTRA = ['Демонтаж', 'Электрика', 'Сантехника', 'Плитка и санузлы', 'Напольные покрытия', 'Потолки', 'Перепланировка', 'Закупка материалов'];
  const A = { area: 50, format: '', extras: [], name: '', phone: '', consent: false }; let st = 0;
  const opt = (name, val, label, sub, type = 'radio', checked) => `<label class="opt"><input type="${type}" name="${name}" value="${esc(val)}"${checked ? ' checked' : ''}><span>${esc(label)}${sub ? `<small>${esc(sub)}</small>` : ''}</span></label>`;
  const prog = n => `<div class="calc-prog" aria-hidden="true">${Q.map((_, i) => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')}</div>`;
  function body(q) {
    if (q.type === 'area') return `<div class="area"><input type="range" min="15" max="250" step="1" value="${A.area}" aria-label="Площадь"><div class="f"><input type="number" min="10" max="1000" value="${A.area}" aria-label="Площадь, м²" style="font-size:24px"></div><span class="cap">м²</span></div>`;
    if (q.type === 'works') return `<p class="cap" style="color:var(--mute);margin-bottom:12px">Формат ремонта</p><div class="opts">${S.services.map(s => opt('format', s.key, s.title, '', 'radio', A.format === s.key)).join('')}${opt('format', 'unknown', 'Пока не знаю', 'Поможем определиться', 'radio', A.format === 'unknown')}</div>
      <p class="cap" style="color:var(--mute);margin:26px 0 12px">Дополнительно (необязательно)</p><div class="opts">${EXTRA.map(x => opt('extras', x, x, '', 'checkbox', A.extras.includes(x))).join('')}</div>`;
    if (q.type === 'contacts') return `<div class="form"><div class="f"><label class="cap" for="cn">Имя</label><input id="cn" name="name" value="${esc(A.name)}" placeholder="Как к вам обращаться" autocomplete="name"><div class="e">Укажите имя</div></div>
      <div class="f"><label class="cap" for="cp">Телефон</label><input id="cp" name="phone" type="tel" inputmode="tel" value="${esc(A.phone)}" placeholder="+7 (___) ___-__-__" autocomplete="tel"><div class="e">Укажите номер телефона полностью</div></div>
      <label class="chk"><input type="checkbox" name="consent"${A.consent ? ' checked' : ''}><span>Я согласен на обработку персональных данных в соответствии с <a href="/politika/" target="_blank">политикой</a></span></label></div>`;
    return `<div class="opts">${q.o.map(([l, s]) => opt(q.k, l, l, s, 'radio', A[q.k] === l)).join('')}</div>`;
  }
  function draw() {
    if (st === Q.length) return result();
    const q = Q[st];
    box.innerHTML = `${prog(st)}<div class="calc-step"><span class="cap" style="color:var(--mute)">Шаг ${st + 1} из ${Q.length}</span><h3>${q.t}</h3>${body(q)}</div><p class="calc-err" role="alert"></p>
      <div class="calc-nav">${st ? '<button class="link" data-a="back">← Назад</button>' : '<span></span>'}<button class="btn" data-a="next">${st === Q.length - 1 ? 'Показать расчёт' : 'Далее'} <span>→</span></button></div>`;
    if (q.type === 'area') { const [r, n] = $$('input', box); r.oninput = () => { n.value = r.value; A.area = +r.value; }; n.oninput = () => { A.area = +n.value; if (n.value >= 15 && n.value <= 250) r.value = n.value; }; }
    if (q.type === 'contacts') mask($('#cp'));
    $$('input[type=radio]', box).forEach(i => i.addEventListener('change', () => { if (q.o) { A[q.k] = i.value; setTimeout(() => { st++; draw(); }, 180); } }));
  }
  function save() {
    const q = Q[st], err = $('.calc-err', box);
    const fail = t => { err.textContent = t; return false; };
    if (q.o) { if (!A[q.k]) return fail('Выберите один из вариантов'); }
    if (q.type === 'area') { if (!(A.area >= 10 && A.area <= 1000)) return fail('Укажите площадь от 10 до 1000 м²'); }
    if (q.type === 'works') { const f = $('input[name=format]:checked', box); A.extras = $$('input[name=extras]:checked', box).map(i => i.value); if (!f) return fail('Выберите формат ремонта'); A.format = f.value; }
    if (q.type === 'contacts') { const n = $('#cn'), p = $('#cp'), c = $('input[name=consent]', box); A.name = n.value.trim(); A.phone = p.value; A.consent = c.checked;
      n.closest('.f').classList.toggle('bad', !validName(A.name)); p.closest('.f').classList.toggle('bad', !validPhone(A.phone)); c.closest('.chk').classList.toggle('bad', !A.consent);
      if (!validName(A.name) || !validPhone(A.phone) || !A.consent) return fail('Проверьте контактные данные и подтвердите согласие'); }
    return true;
  }
  const fmt = n => Math.round(n).toLocaleString('ru-RU');
  function summary() {
    return [['Тип жилья', A.housing], ['Площадь', A.area + ' м²'], ['Состояние', A.condition], ['Формат', A.format === 'unknown' ? 'Пока не определён' : typeName(A.format)], ['Доп. работы', A.extras.join(', ') || '—'], ['Дизайн-проект', A.design], ['Начало ремонта', A.start], ['Контакт', A.name + ', ' + A.phone]];
  }
  function result() {
    const rate = S.tariffs[A.format];
    box.innerHTML = `${prog(Q.length)}<span class="cap" style="color:var(--mute)">Ваши параметры</span>
      ${rate ? `<div class="est">≈ ${fmt(rate * A.area)} ₽</div><p class="txt" style="margin-bottom:22px">Предварительная оценка по базовому тарифу. Точная стоимость — в смете после замера.</p>`
             : `<h3 class="h" style="font-size:clamp(26px,2.6vw,36px);margin:10px 0 14px">Индивидуальный расчёт</h3><p class="txt" style="margin-bottom:22px">Стоимость зависит от множества факторов, поэтому мы готовим расчёт индивидуально. Отправьте параметры — специалист свяжется с вами.</p>`}
      <dl class="sum">${summary().map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
      <div class="calc-nav"><button class="link" data-a="edit">← Изменить ответы</button><button class="btn" data-a="send">Запросить расчёт <span>→</span></button></div><p class="fmsg" role="status" style="margin-top:20px"></p>`;
  }
  box.addEventListener('click', async e => {
    const a = e.target.closest('[data-a]'); if (!a) return; const act = a.dataset.a;
    if (act === 'next' && save()) { st++; draw(); }
    if (act === 'back') { if (Q[st].type === 'works') { const f = $('input[name=format]:checked', box); if (f) A.format = f.value; A.extras = $$('input[name=extras]:checked', box).map(i => i.value); } st--; draw(); }
    if (act === 'edit') { st = 0; draw(); }
    if (act === 'send') await send({ form: 'calculator', name: A.name, phone: A.phone, params: Object.fromEntries(summary()) }, $('.fmsg', box), a);
    if (act !== 'send') box.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  });
  draw();
}
})();
