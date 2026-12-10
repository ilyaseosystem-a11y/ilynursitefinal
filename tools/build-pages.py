#!/usr/bin/env python3
"""Создаёт HTML-страницы сайта (оболочки с SEO-метаданными).
Запуск из корня проекта:  python3 tools/build-pages.py
Нужен после добавления нового проекта в js/data.js."""
import re, os, html
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
data = open(os.path.join(ROOT, 'js/data.js'), encoding='utf-8').read()
name = re.search(r'name:\s*"([^"]+)"', data).group(1)
DOMAIN = ''  # например "https://remont-kzn.pages.dev" — для canonical и og:url

def shell(path, page, title, desc, slug='', img='/images/hero-main.jpg'):
    url = '/' + path.strip('/') + ('/' if path.strip('/') else '')
    e = html.escape
    out = f'''<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
{f'<link rel="canonical" href="{DOMAIN}{url}">' if DOMAIN else ''}
<meta property="og:type" content="website">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:image" content="{DOMAIN}{img}">
<meta property="og:locale" content="ru_RU">
<meta name="theme-color" content="#0e0e0e">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Oswald:wght@500;600;700&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/site.css">
</head>
<body data-page="{page}" data-slug="{slug}">
<main id="app"><noscript><div style="padding:120px 24px;font-family:sans-serif"><h1>{e(title)}</h1><p>{e(desc)}</p><p>Для работы сайта включите JavaScript.</p></div></noscript></main>
<script src="/js/data.js"></script>
<script src="/js/stages.js"></script>
<script src="/js/site.js"></script>
</body>
</html>
'''
    fp = os.path.join(ROOT, path, 'index.html') if not path.endswith('.html') else os.path.join(ROOT, path)
    os.makedirs(os.path.dirname(fp), exist_ok=True)
    open(fp, 'w', encoding='utf-8').write(out)
    return url

urls = []
urls.append(shell('', 'home', f'Ремонт квартир под ключ в Казани — {name}', 'Косметический, капитальный ремонт и ремонт квартир под ключ в Казани. Прозрачная смета, работа по договору, контроль качества. Рассчитайте стоимость онлайн.'))
urls.append(shell('uslugi', 'services', f'Услуги по ремонту квартир в Казани — {name}', 'Косметический ремонт, капитальный ремонт и ремонт под ключ: состав работ, стоимость, этапы и ответы на вопросы.'))
svc = re.findall(r'slug:\s*"([^"]+)",\s*key:\s*"\w+",\s*title:\s*"([^"]+)"[\s\S]*?img:\s*"([^"]+)"[\s\S]*?lead:\s*"([^"]+)"', data)
for slug, title, img, lead in svc:
    urls.append(shell(f'uslugi/{slug}', 'service', f'{title} квартир в Казани — {name}', lead, slug, img))
urls.append(shell('proekty', 'projects', f'Проекты и портфолио ремонта квартир — {name}', 'Реализованные проекты ремонта квартир в Казани: фото интерьеров, площадь, сроки и вид ремонта.'))
for slug, title, cover in re.findall(r'\{\s*slug:\s*"([^"]+)",\s*title:\s*"([^"]+)"[\s\S]*?cover:\s*"([^"]+)"', data):
    urls.append(shell(f'proekty/{slug}', 'project', f'{title} — проект ремонта | {name}', f'{title}: фото, площадь, сроки и описание выполненных работ. Ремонт квартир в Казани.', slug, cover))
urls.append(shell('o-kompanii', 'about', f'О компании {name} — ремонт квартир в Казани', 'Подход к работе, команда, принципы и гарантии компании по ремонту квартир в Казани.'))
urls.append(shell('blog', 'blog', f'Блог о ремонте квартир — {name}', 'Статьи о ремонте квартир, материалах и дизайне интерьера.'))
urls.append(shell('kontakty', 'contacts', f'Контакты — {name}', 'Телефон, адрес, режим работы и форма заявки на замер и расчёт ремонта квартиры в Казани.'))
urls.append(shell('politika', 'privacy', f'Политика обработки персональных данных — {name}', 'Политика обработки персональных данных пользователей сайта.'))
shell('404.html', 'notfound', f'Страница не найдена — {name}', 'Страница не найдена.')
sm = ''.join(f'  <url><loc>{DOMAIN}{u}</loc></url>\n' for u in urls)
open(os.path.join(ROOT, 'sitemap.xml'), 'w').write(f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n{sm}</urlset>\n')
open(os.path.join(ROOT, 'robots.txt'), 'w').write('User-agent: *\nAllow: /\n' + (f'Sitemap: {DOMAIN}/sitemap.xml\n' if DOMAIN else ''))
print('Готово, страниц:', len(urls) + 1)
