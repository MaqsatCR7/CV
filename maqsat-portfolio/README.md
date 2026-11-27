# Nauanuly Maksat — Portfolio

## Ашу
ZIP-ті толық **распаковать ет**, сосын `index.html` файлын браузерде аш.
Сервер де, npm де, интернет те керек емес.

## Файлдар
| Файл | Не үшін |
|---|---|
| `js/data.js` | **Барлық мәтін, проекттер, скиллдер, сілтемелер.** Көбіне тек осыны өзгертесің |
| `css/style.css` | Түстер мен дизайн (түстер файлдың ең басында, `:root`) |
| `js/world.js` | Пиксель фон, жел, шөп, құстар, кейіпкер |
| `js/app.js` | Беттерді `data.js`-тен құрастырады |
| `index.html` | Home |
| `about.html` | About + My Goals |
| `skills.html` | Skills |
| `projects.html` | Projects |
| `contact.html` | Contact |
| `assets/img/` | Өз суреттеріңді осында сал |

## Жаңа проект қосу
`js/data.js` ішіндегі `projects: [ ... ]` тізіміне мына блокты қос:

```js
{
  title: "Жаңа проект", category: "Web App", art: "market", image: "", badge: "",
  text: "Қысқаша сипаттама.",
  tags: ["HTML", "CSS"],
  link: "https://...", code: "https://github.com/..."
},
```

- Тізімдегі **алғашқы 4** проект басты бетте шығады.
- `category` бойынша фильтр батырмалары автоматты жасалады.
- `art`: `market`, `japan`, `home`, `nails`, `sort`, `airport`. Бос болса, пейзаж салынады.
- `link` → View site батырмасы, `code` → GitHub батырмасы. `"#"` — әзірге бос, `""` — жасырылады.

## Байланыс пен мақсаттар
- `telegram`, `whatsapp`, `email`, `github` — `data.js`-тің Байланыс бөлімінде.
- `goals`, `learnNext` — About бетіндегі My Goals карточкасы.

## Сурет қосу
1. Суретті `assets/img/` ішіне сал, мысалы `campusswap.png`.
2. `data.js`-те: `image: "assets/img/campusswap.png"`.
3. Өз фотоң: `photo: "assets/img/me.jpg"`.

Файл атында бас/кіші әріп дәл сәйкес болсын (хостингте маңызды).

## Анимацияны баптау (`data.js` → `world`)
- `wind: 1` — жел күші (`0` тоқтатады, `2` қатты)
- `birds`, `butterflies`, `leaves`, `hero` — `true` / `false`
- `heroSays` — кейіпкерді басқанда айтатын сөздері
- `heroColors` — киім, шаш түсі

Сайттағы ⏸ батырмасы анимацияны тоқтатады.
Компьютерде «анимацияны азайту» қосулы болса, сайт тоқтап тұрады — ▶ бас.

## Байланыс формасы
Қазір ол пошта қосымшасын ашады. Хабарлама тікелей поштаңа келсін десең,
formspree.io сайтында форма ашып, адресін `formEndpoint`-ке қой.

## Интернетке шығару (тегін)
- **Netlify:** app.netlify.com/drop бетіне папканы сүйреп апар.
- **GitHub Pages:** репозиторийге жүкте → Settings → Pages → `main` branch.

## Ештеңе шықпай қалса
`data.js`-те үтір не тырнақша қалып кеткен болуы мүмкін.
F12 → Console қате жолын көрсетеді.

Қаріптер: Inter және Montserrat (SIL Open Font License).
