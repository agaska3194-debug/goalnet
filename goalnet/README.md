# GOALNET 🎯

AI-powered платформа для достижения целей с геймификацией и социальными функциями.

## Архитектура

```
┌─────────────────────────────────────────────────────────────┐
│                        Nginx (Reverse Proxy)                 │
│                    SSL, Rate Limiting, Static                 │
└──────────────────────┬──────────────────────────────────────┘
                       │
        ┌──────────────┴──────────────┐
        │                             │
┌───────▼────────┐           ┌────────▼────────┐
│   Next.js 15   │           │   NestJS API    │
│   (Frontend)   │◄─────────►│   (Backend)     │
│                │  REST/WS  │                 │
└────────────────┘           └────────┬────────┘
                                      │
                    ┌─────────────────┼─────────────────┐
                    │                 │                 │
            ┌───────▼──────┐  ┌──────▼──────┐  ┌──────▼──────┐
            │  PostgreSQL  │  │   Redis     │  │   S3        │
            │  (Primary)   │  │  (Cache/WS) │  │  (Storage)  │
            └──────────────┘  └─────────────┘  └─────────────┘
```

## Технологический стек

### Backend
- **NestJS** - фреймворк для Node.js
- **Prisma ORM** - работа с PostgreSQL
- **JWT** - аутентификация с refresh token rotation
- **bcrypt** - хеширование паролей
- **Swagger** - API документация
- **Helmet + CORS** - безопасность
- **Rate Limiting** - защита от DDoS

### Frontend
- **Next.js 15** (App Router) - React фреймворк
- **TypeScript** - типизация
- **Tailwind CSS** - стилизация
- **shadcn/ui** - UI компоненты
- **Zustand** - state management
- **TanStack Query** - серверное состояние
- **Recharts** - графики
- **Framer Motion** - анимации

### Инфраструктура
- **Docker + Docker Compose** - контейнеризация
- **Nginx** - reverse proxy
- **PostgreSQL 16** - база данных
- **Redis 7** - кэш и WebSocket pub/sub

## Быстрый старт

### 1. Клонирование и настройка

```bash
git clone <repository>
cd goalnet
```

### 2. Запуск через Docker Compose

```bash
# Создайте .env файл
cp backend/.env.example backend/.env

# Запустите все сервисы
docker-compose up -d

# Примените миграции Prisma
docker-compose exec backend npx prisma migrate dev --name init

# Заполните базу начальными данными
docker-compose exec backend npx prisma db seed
```

### 3. Ручной запуск (для разработки)

**Backend:**
```bash
cd backend
npm install
cp .env.example .env
# Отредактируйте .env с вашими настройками
npx prisma generate
npx prisma migrate dev
npm run start:dev
```

**Frontend:**
```bash
cd frontend
npm install
cp .env.local .env.local
npm run dev
```

## API Endpoints

### Auth
- `POST /api/v1/auth/register` - Регистрация
- `POST /api/v1/auth/login` - Вход
- `POST /api/v1/auth/refresh` - Обновление токена
- `POST /api/v1/auth/logout` - Выход
- `POST /api/v1/auth/logout-all` - Выход со всех устройств

### Users
- `GET /api/v1/users/me` - Профиль
- `PUT /api/v1/users/me` - Обновление профиля
- `GET /api/v1/users/me/stats` - Статистика

### Goals
- `POST /api/v1/goals` - Создание цели
- `GET /api/v1/goals` - Список целей
- `GET /api/v1/goals/:id` - Детали цели
- `PUT /api/v1/goals/:id` - Обновление
- `DELETE /api/v1/goals/:id` - Удаление
- `POST /api/v1/goals/:id/complete` - Завершение

### AI
- `POST /api/v1/ai/analyze-goal` - Анализ цели
- `POST /api/v1/ai/roadmap` - Генерация roadmap
- `POST /api/v1/ai/daily-tasks` - Генерация задач
- `POST /api/v1/ai/motivation` - Мотивация

### Tasks
- `GET /api/v1/tasks` - Список задач
- `GET /api/v1/tasks/today` - Задачи на сегодня
- `POST /api/v1/tasks/:id/complete` - Завершить
- `POST /api/v1/tasks/:id/skip` - Пропустить

## Безопасность

- ✅ JWT аутентификация с refresh token rotation
- ✅ Rate limiting (10 req/s API, 5 req/min auth)
- ✅ Input validation (class-validator)
- ✅ Password hashing (bcrypt, 12 rounds)
- ✅ Helmet headers
- ✅ CORS protection
- ✅ XSS protection через DOMPurify
- ✅ Audit logging для админов

## MVP Roadmap

### Этап 1 ✅ (Фундамент)
- [x] Docker + Docker Compose
- [x] PostgreSQL + Prisma schema
- [x] NestJS проект + конфигурация
- [x] Next.js проект + Tailwind + shadcn/ui
- [x] Nginx reverse proxy

### Этап 2 ✅ (Авторизация)
- [x] Регистрация / Вход / JWT
- [x] Refresh tokens
- [x] Logout / Logout all

### Этап 3 ✅ (Профиль + Цели)
- [x] CRUD профиля
- [x] Создание целей
- [x] AI анализ целей (mock)
- [x] Roadmap generation
- [x] Базовый дашборд

### Этап 4 (AI Коуч + Задачи)
- [x] AI Conversation модель
- [x] Daily tasks generation
- [x] Tasks completion / skip
- [x] XP system

### Этап 5 (Социальная часть)
- [x] Группы (UI)
- [x] Чаты (UI)
- [ ] WebSocket чат
- [ ] Activity Feed

### Этап 6 (Геймификация)
- [x] XP + Уровни + Стрики (UI)
- [x] Достижения (UI)
- [x] Лидерборд (UI)
- [ ] Backend геймификация

## Лицензия

MIT
