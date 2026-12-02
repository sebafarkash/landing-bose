# landing-bose

Адаптивний лендінг Bose за макетом Figma. Фінальний проєкт з теми «CSS-методології та робочий процес верстки».

- **Варіант:** 3. BEM + `@layer`
- **Макет Figma:** <https://www.figma.com/design/xIVUXiPZ3hdpEFiIC0qbTL/BOSE-New-Version?node-id=6703-88&p=f&t=tAUceb5DWq1YiU9g-0>
- **Демо (GitHub Pages):** <https://sebafarkash.github.io/landing-bose/>

Стек: Vite, Pug, SCSS, PostCSS (Autoprefixer + Browserslist), Stylelint, Prettier,
husky + lint-staged. Сторінка працює без JavaScript.

## Команди

| Команда           | Що робить                                         |
| ----------------- | ------------------------------------------------- |
| `npm install`     | встановлює залежності                             |
| `npm run dev`     | dev-сервер Vite                                   |
| `npm run build`   | production-збірка в `dist/`                       |
| `npm run preview` | локальний перегляд зібраної версії                |
| `npm run lint`    | Stylelint + `prettier --check`                    |
| `npm run format`  | форматування Prettier                             |
| `npm run images`  | AVIF / WebP / JPG із `raw-images/` у `src/assets` |

## Декомпозиція сторінки на BEM-блоки

Однакові за виглядом елементи реалізовані одним блоком із модифікаторами:
кнопки «View all» і «Send» — це `button`, заголовки всіх секцій — `section-title`.

```text
page
├── header                      шапка
├── menu                        оверлей меню
│   └── nav                     пункти навігації
├── main
│   ├── hero                    головний екран
│   │   └── soundwave           іконка «звукова хвиля»
│   ├── recommended             секція «Recommended»
│   │   ├── section-title
│   │   └── product-card ×3
│   ├── categories              секція «Browse Bose products by category»
│   │   ├── section-title
│   │   ├── category-card ×3
│   │   └── button
│   ├── benefits                секція «Why buy direct from Bose»
│   │   └── section-title
│   └── contact-section         секція «Contact us»
│       ├── section-title
│       ├── contact-form
│       │   ├── field ×3        name, email, message
│       │   └── button
│       └── contacts            телефон, email, адреса
└── footer                      нижній банер
```

| Блок              | Елементи                                                                                                | Модифікатори                               |
| ----------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `page`            | `header`, `footer` (лише міксові класи для батьківського позиціонування)                                | —                                          |
| `header`          | `inner`, `logo`, `logo-icon`, `actions`, `phone`, `phone-number`, `phone-icon`, `burger`, `burger-line` | `burger-line--top`, `--middle`, `--bottom` |
| `menu`            | `inner`, `top`, `logo`, `logo-icon`, `close`, `close-icon`, `nav`, `contacts`, `phone`, `cta`           | —                                          |
| `nav`             | `list`, `item`, `link`                                                                                  | —                                          |
| `hero`            | `media`, `img`, `container`, `content`, `soundwave`, `title`                                            | —                                          |
| `soundwave`       | `icon`                                                                                                  | —                                          |
| `recommended`     | `title`, `item`                                                                                         | —                                          |
| `product-card`    | `media`, `img`, `title`, `category`, `price`                                                            | —                                          |
| `categories`      | `title`, `item`, `action`, `button`                                                                     | —                                          |
| `category-card`   | `media`, `img`, `title`                                                                                 | `media--wide`, `media--narrow`             |
| `benefits`        | `title`, `body`, `list`, `item`, `text`                                                                 | —                                          |
| `contact-section` | `title`, `form`, `info`                                                                                 | —                                          |
| `contact-form`    | `field`, `submit`                                                                                       | —                                          |
| `field`           | `input`                                                                                                 | `input--textarea`                          |
| `contacts`        | `item`, `label`, `value`, `link`                                                                        | —                                          |
| `button`          | —                                                                                                       | —                                          |
| `section-title`   | —                                                                                                       | `section-title--align-left`                |
| `footer`          | `media`, `img`                                                                                          | —                                          |

Зовнішні відступи й позиціонування блок не задає сам: це робить батьківський
блок через мікс, наприклад `product-card recommended__item`,
`button contact-form__submit`, `header page__header`, `footer page__footer`.

## Архітектура стилів

Іменування класів — **BEM**, організація файлів і порядок каскаду — **CSS Cascade Layers (`@layer`)**.

### Структура

```text
src/styles/
├── abstracts/    # змінні, map-и, міксини (mq, typography, visually-hidden) — CSS не генерують
├── reset/        # → @layer reset       box-sizing, обнулення відступів, списків, зображень
├── base/         # → @layer base        CSS custom properties (:root), body, типографіка
├── layout/       # → @layer layout      .l-container, .l-grid (+ .l-grid--debug)
├── components/   # → @layer components  BEM-блоки: один блок — один partial
├── utilities/    # → @layer utilities   .visually-hidden, .is-hidden
└── main.scss
```

`main.scss` підключає шари у потрібному порядку:

```scss
@use 'reset' as *;
@use 'base' as *;
@use 'layout' as *;
@use 'components' as *;
@use 'utilities' as *;
```

Кожен partial обгортає свої правила у відповідний `@layer`. Стилів поза шарами немає.

### Правила іменування

| Що             | Формат                  | Приклад                                  |
| -------------- | ----------------------- | ---------------------------------------- |
| Блок           | `block`                 | `.product-card`                          |
| Елемент        | `block__element`        | `.product-card__title`                   |
| Модифікатор    | `block--modifier`       | `.section-title--align-left`             |
| Мікс           | блок + елемент батька   | `class="product-card recommended__item"` |
| Layout         | префікс `l-`            | `.l-container`, `.l-grid`                |
| Стан / утиліта | `is-`, утилітарна назва | `.is-hidden`, `.visually-hidden`         |

Додатково:

- один BEM-блок — один SCSS-partial;
- без `id` у селекторах, без селекторів за тегами всередині блоків, без `!important`;
- вкладеність не більше 3 рівнів;
- блок не задає власних зовнішніх відступів і позиціонування — це робить батьківський блок через мікс;
- breakpoints — тільки через міксин `mq()` (mobile first).

Правила перевіряє Stylelint (`selector-class-pattern` під BEM, `selector-max-id: 0`,
`declaration-no-important`, `max-nesting-depth: 3`).

### Порядок каскаду

Порядок шарів оголошується один раз, першим рядком у `reset/_reset.scss`:

```scss
@layer reset, base, layout, components, utilities;
```

Оголошення лежить не в `main.scss`, бо Sass вимагає, щоб усі `@use` стояли на початку
файлу, перед будь-якими іншими правилами. `reset` підключається першим, тому
оголошення потрапляє першим рядком у зібраний CSS.

Пріоритет задається **порядком шарів, а не специфічністю**: пізніший шар
перемагає попередній навіть при нижчій специфічності.

```text
reset  <  base  <  layout  <  components  <  utilities
(найнижчий пріоритет)                (найвищий пріоритет)
```

Наприклад, `.is-hidden` (специфічність 0,1,0) з шару `utilities` перемагає
будь-яке правило з `components`, навіть складніше, на кшталт `.menu .menu__nav`
(0,2,0). Так утиліти не потребують `!important`.

Browserslist проєкту (`last 2 Chrome / Firefox / Edge / Safari / iOS versions`)
підтримує `@layer`; перевірка: `npx browserslist`.

## Дизайн-токени

Усі токени лежать у `src/styles/abstracts/_variables.scss` як SCSS-map-и
(`$colors`, `$spacing`, `$typography`, `$radii`, `$shadows`, `$breakpoints`, `$grids`)
і виводяться в `:root` як CSS custom properties (`--color-*`, `--space-*`, `--type-*`,
`--grid-*`) у `base/_root.scss`.

## Модульна сітка

Сітка реалізована блоком `.l-grid` на CSS Grid разом із `.l-container`
(поля й максимальна ширина). Параметри беруться з токенів `$grids`
і потрапляють у змінні `--layout-columns`, `--layout-gutter`, `--layout-margin`,
які перемикаються брейкпоінтами через міксин `mq()` (mobile first).

| Ширина макета | Колонки | Колонка | Gutter | Margin | Контент |
| ------------- | ------- | ------- | ------ | ------ | ------- |
| 320           | 2       | 130px   | 20px   | 20px   | 280px   |
| 744           | 6       | 80px    | 24px   | 72px   | 600px   |
| 1260          | 12      | 63px    | 24px   | 120px  | 1020px  |

Брейкпоінти: `tablet` — від 744px, `desktop` — від 1260px. Понад 1260px контент
центрується, hero й нижній банер тягнуться на всю ширину.

Елементи розміщені по колонках через `grid-column`: наприклад, картки
«Recommended» на 744 займають колонки `2 / 6`, на 1260 — по `span 4`; галерея
категорій чергує широкі й вузькі зображення (8 + 4 / 4 + 8 колонок на десктопі).
Для звірки з макетом додайте модифікатор `l-grid--debug` до `.l-grid`.

## Реалізація без JavaScript

- **Меню:** відкривається через `:target` (`a[href="#site-menu"]` і `a[href="#menu-closed"]`),
  іконки-кнопки мають `aria-label`, скрол сторінки блокується через `body:has(.menu:target)`.
- **Hero та нижній банер:** `<picture>` з AVIF / WebP / JPG, `object-fit: cover` і
  `object-position` за правилами Image logic; hero має `fetchpriority="high"`,
  решта зображень — `loading="lazy"`.
- **Стани:** hover телефону (з'являється номер) і бургера, кнопка default / hover / `:active`,
  поля default / hover / `:focus-visible` / заповнене, `:focus-visible` для всіх інтерактивних елементів.
- **Форма:** семантичні `label`, `type`, `name`, `autocomplete`, `required`, валідація через `:user-invalid`.

## Скриншоти

### Pixel perfect (PerfectPixel)

| 320                               | 744                               | 1260                                |
| --------------------------------- | --------------------------------- | ----------------------------------- |
| ![320](docs/screenshots/320.png/) | ![744](docs/screenshots/744.png/) | ![1260](docs/screenshots/1260.png/) |

### W3C Markup Validator

![W3C Validator](docs/screenshots/W3C%20Validator.png)

### PageSpeed Insights

| Mobile                                 | Desktop                             |
| -------------------------------------- | ----------------------------------- |
| ![Mobile](docs/screenshots/mobile.png) | ![Desktop](docs/screenshots/pc.png) |
