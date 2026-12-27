# Toshiba ESTIA R32 · Сервизна страница (React)

## Старт
```
npm install
npm run dev
```

## Структура
- `public/images` – 4 снимки на изгледите; `public/manual` – 70 страници от ръководството (PNG)
- `src/data` – JSON данни (views, parts, manualOnly, faults, dn, checklist) + типизиран `index.ts`
- `src/types` – типове
- `src/app` – App и layout
- `src/components` – общи компоненти (Header, Sidebar)
- `src/features/*` – по един модул на раздел
- `src/styles` – токени и глобални стилове
- `reference/script_clean.js` – логиката на оригинала (само за справка)

## Състояние
Стъпка 3 готова: рамка, навигация, стилове, данни. Следва стъпка 4–8 по плана.
