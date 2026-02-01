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

## Тестирование

В проекте реализованы базовые **unit** и **integration** тесты с использованием
**Vitest** и **Testing Library**.

### Покрытие

- **Unit-тесты**
  - Redux slice (`todo-slice`)
  - Селекторы (`selectors`)
- **Integration-тесты**
  - Компоненты с реальным Redux store (`TodoInput`)

Тесты проверяют бизнес-логику, работу reducers, селекторов и пользовательские сценарии
(ввод текста, отправка формы, обновление состояния).

### Запуск тестов

```bash
yarn test        # watch-режим
yarn test:run    # однократный прогон (CI / локально)
yarn test:ui     # интерактивный UI Vitest
```
