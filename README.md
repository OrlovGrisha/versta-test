# Приём заказов на доставку

Backend: ASP.NET 9 + Entity Framework + PostgreSQL. Frontend: React.Js (Vite).

## Запуск через Docker Compose

Понадобится Docker Desktop.

1. Скопируйте файл с переменными окружения (можно оставить значения по умолчанию) в корне проекта:

   ```
   cp .env.example .env
   ```

2. Соберите и запустите все сервисы:

   ```
   docker compose up --build -d
   ```

3. Откройте:
   - Фронтенд — http://localhost:5173
   - API — http://localhost:5232 (Scalar — http://localhost:5232/scalar/v1)

При первом запуске backend сам применит миграции БД, отдельных действий не требуется.

Остановить: `docker compose down`. Остановить и удалить данные БД: `docker compose down -v`.
