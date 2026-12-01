# landing-bose

Адаптивний лендінг Bose за макетом Figma. Варіант 3: BEM + `@layer`.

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
| `header`          | `inner`, `logo`, `logo-icon`, `actions`, `phone`, `phone-number`, `phone-icon`, `burger`, `burger-line` | `burger-line--top`, `--middle`, `--bottom` |
| `menu`            | `inner`, `top`, `logo`, `logo-icon`, `close`, `close-icon`, `nav`, `contacts`, `phone`, `cta`           | —                                          |
| `nav`             | `list`, `item`, `link`                                                                                  | —                                          |
| `hero`            | `media`, `img`, `container`, `content`, `soundwave`, `title`                                            | —                                          |
| `soundwave`       | `icon`                                                                                                  | —                                          |
| `recommended`     | `title`, `item`                                                                                         | —                                          |
| `product-card`    | `media`, `title`, `category`, `price`                                                                   | —                                          |
| `categories`      | `title`, `item`, `action`, `button`                                                                     | —                                          |
| `category-card`   | `media`, `title`                                                                                        | `media--wide`, `media--narrow`             |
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
`button contact-form__submit`.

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

`main.scss` лише підключає шари у потрібному порядку:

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
`declaration-no-important`, `max-nesting-depth: 3`) та `scripts/check-architecture.mjs`.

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
