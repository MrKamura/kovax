# kovax-react 1.0 — стабильный API, themeToken и MCP-сервер

> **TL;DR:** на npm вышел **kovax-react 1.0.0**. Если вы остановились на **0.8**, изменились три вещи: цвета компонентов следуют за **ThemeProvider**, появился **MCP-сервер** для ассистентов, публичный контракт — **именованные экспорты** и отдельные entry points. MIT, React 18 или 19.

**Ссылки:**

- npm: [`kovax-react@1.0.0`](https://www.npmjs.com/package/kovax-react)
- Репозиторий: [github.com/MrKamura/kovax-react-ui](https://github.com/MrKamura/kovax-react-ui)
- Playground: [mrkamura.github.io/kovax-react-ui](https://mrkamura.github.io/kovax-react-ui/)
- Storybook: [mrkamura.github.io/kovax-react-ui/storybook](https://mrkamura.github.io/kovax-react-ui/storybook/)
- MCP: [docs/MCP.md](https://github.com/MrKamura/kovax-react-ui/blob/master/docs/MCP.md)

Обложку для поста загрузите файлом `docs/cover.webp` из репозитория. Хабы: React, TypeScript, JavaScript, Open source.

## Что изменилось с 0.8

- **0.9.0.** `kovax-react/mcp` — шесть инструментов: компоненты, токены, примеры.
- **0.9.1.** Стили компонентов переведены на `themeToken`, тёмная тема реально перекрашивает UI. Внутри разложен Input, починен focus ring.
- **1.0.0.** Стабильный именованный API. В каталоге MCP **31** компонент, каждый один раз. Опубликованный вход `kovax-react/mcp` не импортирует `ts-morph`.

```bash
npm install kovax-react@1.0.0
```

Peers: **React 18 или 19**. По желанию: `react-day-picker` (дейтпикеры), `react-hook-form`, `@tanstack/react-form`, Tailwind v4.

Вместе с пакетом ставятся `@modelcontextprotocol/sdk` и `zod`: CLI MCP живёт в том же пакете.

## Тёмная тема через themeToken

До **0.9.1** многие компоненты рисовали статичный hex из светлой палитры (`colors.primary[500]`). **ThemeProvider** менял CSS-переменные, а кнопка оставалась синей.

Теперь стили вызывают **themeToken**. Он возвращает CSS-переменную с hex-фолбэком:

```tsx
import { Button, ThemeProvider } from "kovax-react";

export function App() {
  return (
    <ThemeProvider>
      <Button variant="solid" color="primary">
        Save
      </Button>
    </ThemeProvider>
  );
}
```

Фон кнопки — `var(--kx-color-primary-500, #3b82f6)`. Светлая, тёмная и своя палитра в **ThemeProvider** его перекрашивают. Так же устроены бордеры, текст, алерты, тосты и инпуты.

Свой токен вне компонента:

```tsx
import { themeToken } from "kovax-react";

<div
  style={{
    background: themeToken("primary.500"),
    padding: themeToken("spacing.md"),
    borderRadius: themeToken("borderRadius.md"),
  }}
/>
```

Утилиты Tailwind v4 из **0.8** (`bg-kx-primary-500`, `p-kx-md`) читают те же переменные. Гайд: [TAILWIND.md](https://github.com/MrKamura/kovax-react-ui/blob/master/docs/TAILWIND.md).

## MCP-сервер для ассистентов

В **0.9** появился сервер [Model Context Protocol](https://modelcontextprotocol.io/). В **1.0** его уже можно указывать Cursor и Claude.

Отдельного скачивания MCP нет — сервер внутри npm-пакета `kovax-react`:

```bash
npx -y kovax-react mcp
```

`~/.cursor/mcp.json` (ключ **`kovax-react`**):

```json
{
  "mcpServers": {
    "kovax-react": {
      "command": "npx",
      "args": ["-y", "kovax-react", "mcp"]
    }
  }
}
```

Инструменты:

- `list_components` — каталог, необязательный фильтр `category`
- `get_component` — пропсы, типы, связанные примеры
- `list_tokens` — категории токенов
- `get_token` — один токен, например `colors.primary.500`
- `search_examples` — поиск примеров
- `get_example` — один пример вместе с кодом

Без stdio-сервера:

```ts
import { getAllComponents, extractTokens, getExample } from "kovax-react/mcp";

const forms = getAllComponents("Forms");
const tokens = extractTokens();
const login = getExample("login-form");
```

В каталоге **31** имя: Button, Input, Textarea, Select, Checkbox, Radio, Switch, FormControl, Modal, Dialog, Popover, Tooltip, Toast, Menu, Tabs, Accordion, Collapsible, Pagination, Alert, Table, DataTable, Avatar, Badge, Progress, Skeleton, DatePicker, Box, Stack, Text, Heading, ThemeProvider.

Это не весь публичный API. `HStack`, `Grid`, `IconButton`, `DateRangePicker` и `Link` в библиотеке есть, в каталоге их нет. Индикаторы прогресса в коде называются `LinearProgress` и `CircularProgress`, а запись в каталоге — **Progress**.

`ts-morph` — devDependency для тестов внутри репозитория. Импорт `kovax-react/mcp` его не тянет: сервер читает статический каталог из пакета.

## Мелочи из 0.9.1

**Focus ring.** `useInteractiveState` сбрасывал `isFocused` на `mouseleave`, и кольцо клавиатурного фокуса пропадало, когда курсор уходил. Теперь уход мыши снимает только hover и active.

**Input.** Маска, кнопка очистки, плавающий лейбл, счётчик символов и текст ошибки вынесены в отдельные модули. Пропсы `Input` и `InputGroup` те же.

**Storybook.** Добавлены истории для Tabs, Accordion, Select, Pagination, Table, Menu, оверлеев, Form, Skeleton и Date picker — рядом со Storybook из **0.8**.

## Что значит 1.0

Поддерживаемая поверхность — то, что перечислено в README:

```ts
import { Box, Button, Input, ThemeProvider, themeToken } from "kovax-react";
```

Отдельные входы остаются, если нужен меньший бандл: `kovax-react/layout`, `kovax-react/server` (RSC-примитивы без `"use client"`), `kovax-react/tailwind`, `kovax-react/react-hook-form`, `kovax-react/tanstack-form`, `kovax-react/mcp` и входы по компонентам (`/button`, `/input`, `/table` и остальные).

Контракт — именованные экспорты. Не импортируйте `Box` и `Stack` через `export default`.

## Если вы ещё на 0.8

- Пресет Tailwind v4, FormField, ColorModeScript и Storybook остаются.
- Зашитый светлый hex в компонентах заменён на `themeToken` и CSS-переменные.
- Ассистент может спросить каталог, а не выдумывать пропсы.
- Публичный API — именованные экспорты.

Предыдущая статья: [kovax-react 0.8](https://github.com/MrKamura/kovax-react-ui/blob/master/docs/blog/habr-v0.8.md).

История версий: [CHANGELOG.md](https://github.com/MrKamura/kovax-react-ui/blob/master/CHANGELOG.md).

Баги и идеи — [issues](https://github.com/MrKamura/kovax-react-ui/issues).

## Поддержать

**MIT**. Звезда на [GitHub](https://github.com/MrKamura/kovax-react-ui) или [Boosty](https://boosty.to/mrkamura) / [CloudTips](https://pay.cloudtips.ru/p/d79814b0).
