.PHONY: install dev build docker-up docker-down migrate seed test clean

# Development
install:
	cd backend && npm install
	cd frontend && npm install

dev:
	docker-compose up -d postgres redis
	@echo "Waiting for PostgreSQL..."
	@sleep 5
	cd backend && npm run prisma:migrate && npm run prisma:generate && npm run start:dev &
	cd frontend && npm run dev

# Docker
docker-up:
	docker-compose up -d

docker-down:
	docker-compose down

docker-build:
	docker-compose up -d --build

# Database
migrate:
	cd backend && npx prisma migrate dev

migrate-deploy:
	cd backend && npx prisma migrate deploy

seed:
	cd backend && npx prisma db seed

generate:
	cd backend && npx prisma generate

studio:
	cd backend && npx prisma studio

# Testing
test:
	cd backend && npm test

# Cleanup
clean:
	docker-compose down -v
	docker system prune -f

# Production
prod:
	docker-compose -f docker-compose.yml up -d
