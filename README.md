# 💳 PayMatch — React + NestJS + Sqlite3 + Docker + Nginx

Система для автоматической сверки платежей с банковской выпиской.

Проект реализует backend + frontend для обработки выписок и сопоставления транзакций со счетами.

---

## 🚀 Стек

- Frontend: React
- Backend: NestJS
- База данных: SQLite3
- Инфраструктура: Docker + Docker Compose + Nginx

---

## Установка и запуск проекта

1. Установите [Docker](https://www.docker.com/get-started) и [Docker Compose](https://docs.docker.com/compose/install/).
2. Склонируйте репозиторий:

```bash
git clone https://github.com/kantaevsherhan/pay-match-server
cd pay-match-server
```

3. Поднимите контейнеры:

```bash
docker compose -p pm-server up --build
```

#### Доступ к приложениям

- **Сайт**: `http://localhost`

#### Остановка контейнеров

```bash
docker compose down
```

---

## 🧠 Допущения

- Совпадение по:
  - sender_iin/bin
  - сумме
- Один платеж может покрывать несколько счетов
- Возможна переплата → аванс

---

## ⚖️ Trade-offs

- Использован простой алгоритм матчей
  - → быстрее реализовать, проще дебажить
- Sqlite3 вместо in-memory
  - → лучше для транзакций и идемпотентности
- CSV парсинг на backend
  - → фронт остается "тонким"

---

## ❌ Что не сделано

- Ничего

---

## ➕ Если бы было +8 часов

- Улучшить алгоритм:
  - fuzzy matching (Levenshtein)
  - поиск по нескольким счетам
- Добавить:
  - unit + e2e тесты
  - визуализацию истории
