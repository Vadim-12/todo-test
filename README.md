# Todo List (Test Task)

Простое Todo-приложение на **React** с управлением состоянием через **Redux Toolkit**,
поддержкой **Drag & Drop**, фильтрацией и сохранением данных.

---

## Функциональность

- Добавление, удаление и выполнение задач
- Редактирование задачи (double click)
- Фильтрация: все / активные / выполненные
- Drag & Drop для изменения порядка задач
- Сохранение состояния в `localStorage`
- Адаптивный интерфейс

---

## Стек

- **React 19**
- **TypeScript**
- **Redux Toolkit**
- **React Redux**
- **@dnd-kit** (Drag & Drop)
- **Tailwind CSS**
- **Vite**

---

## Архитектура

- Feature-based структура (`features/todos`)
- Один Redux slice для задач
- Typed hooks (`useAppDispatch`, `useAppSelector`)
- Memoized selectors
- Строгая типизация, без `any`

---

## UX

- Единый UI-стиль на Tailwind
- Анимации при drag & drop
- Карточки задач автоматически увеличиваются при длинном тексте

---

## Запуск

```bash
yarn install
yarn dev
```
