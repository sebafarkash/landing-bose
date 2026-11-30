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
