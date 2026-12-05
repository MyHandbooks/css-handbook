# AGENTS.md — css-handbook

## Обзор
Интерактивный справочник и сборник гайдов по CSS (`Angular 21`, `TypeScript ~5.9`, `SCSS`, `Vitest`).

## Структура
- `src/app/configs/` — реестры тем и навигации (`css-properties.ts`, `navigation.ts`).
- `src/app/pages/` — страницы с гайдами и интерактивными примерами.
- `src/app/components/`, `src/app/layouts/` — переиспользуемые UI-компоненты и раскладки.
- `src/styles/` — общие стили (`_variables.scss`, `_typography.scss`, `_shared.scss`, `_reset.scss`).

## Команды проверки
- Дев-сервер: `npm start`
- Сборка: `npm run build`
- Тесты: `npm test` (Vitest)

## Правила разработки
- **Бюджеты стилей**: не раздувать локальные `.scss` компоненты сверх лимитов `angular.json`; общие паттерны выносить в `src/styles/_shared.scss`.
- **Навигация и реестры**: при добавлении или переработке гайдов синхронизировать `src/app/configs/navigation.ts`, `css-properties.ts` и `src/app/app.routes.ts`.
- **Язык и Zero-Emoji Policy**: тексты гайдов и коммиты — на русском языке без эмодзи (совершенный обезличенный глагол: `добавлен...`, `обновлен...`, `исправлено...`); код и идентификаторы — на английском.

## Инструменты и MCP
- **CLI-first**: проверять правки через `npm run build` и `npm test`.
- **Проактивное предложение MCP**: для актуальных CSS-спецификаций и `Angular 21` API использовать `Context7` (или проактивно предложить его подключить); для живой проверки интерактивных CSS-демо, адаптива и консоли проактивно предлагать Playwright / Chrome DevTools MCP (или built-in browser agent) вместо слепой правки стилей.
