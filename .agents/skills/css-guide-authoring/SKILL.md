---
name: css-guide-authoring
description: Checklist for writing or refactoring interactive CSS guides in css-handbook covering navigation sync, SCSS budgets, modern CSS checks, and build verification.
---

# Разработка и переработка CSS-гайдов

1. **Актуальность CSS**: перед написанием или переработкой гайда сверяться с актуальными спецификациями (через `Context7` / `modern-web-guidance` / MDN), избегая устаревших хаков.
2. **Синхронизация реестров**: при добавлении, удалении или переименовании раздела обновлять `src/app/configs/navigation.ts`, `src/app/configs/css-properties.ts` и `src/app/app.routes.ts`.
3. **Бюджеты стилей**: держать `.scss` файлы страниц компактными; общие классы и демо-обёртки выносить в `src/styles/_shared.scss`.
4. **Живая проверка UI**: при изменении интерактивных песочниц и раскладок проверять рендер в браузере (через Playwright / Chrome DevTools MCP или built-in browser agent).
5. **Финальная проверка**:
   ```bash
   npm run build
   npm test
   ```
