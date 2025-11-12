# Million – Monorepo (Frontend + Backend)

Este repositorio contiene dos proyectos:

- `million-backend`: API REST de propiedades construida con NestJS + MongoDB.
- `million-frontend`: Aplicación web (Next.js + React Query + Tailwind) que consume la API.

A continuación encontrarás una guía rápida para levantar ambos servicios en local, variables de entorno y flujos de desarrollo comunes. Para más detalle, revisa los README específicos dentro de cada carpeta.

## Requisitos

- Node.js 18+
- npm o yarn
- Docker y Docker Compose (para la base de datos del backend)

## Estructura

```
.
├── million-backend/   # API NestJS + MongoDB
└── million-frontend/  # Next.js + React Query + Tailwind
```

## Puertos por defecto

- Backend (API): `http://localhost:4000`
- Frontend (Web): `http://localhost:3000`

## Variables de entorno

- Backend (`million-backend/.env`):
  - `MONGO_URI=mongodb://root:root@localhost:27017/million?authSource=admin`
  - `PORT=4000`
  - `SWAGGER_PATH=/docs`

- Frontend (`million-frontend/.env.local`):
  - `NEXT_PUBLIC_API_URL=http://localhost:4000`

Ejemplos de archivos de entorno disponibles:

- Backend: `million-backend/env.example`
- Frontend: `million-frontend/env.example`

## Levantar el entorno local

1) Backend (API)

- Moverse a la carpeta del backend e instalar dependencias:
  ```bash
  cd million-backend
  npm install
  ```

- Copiar variables de entorno y levantar MongoDB con Docker Compose:
  ```bash
  cp env.example .env
  docker compose up -d
  ```

- Iniciar el servidor en modo desarrollo y (opcional) ejecutar el seed:
  ```bash
  npm run start:dev
  # en otra terminal
  npm run seed
  ```

- Documentación interactiva (Swagger):
  - `http://localhost:4000/docs`

2) Frontend (Web)

- En una nueva terminal, moverse a la carpeta del frontend e instalar dependencias:
  ```bash
  cd million-frontend
  npm install
  ```

- Copiar variables de entorno y configurar la URL del backend si es necesario:
  ```bash
  cp env.example .env.local
  # Asegúrate de que NEXT_PUBLIC_API_URL apunte al backend
  ```

- Iniciar el servidor de desarrollo:
  ```bash
  npm run dev
  ```

- Abrir la app en el navegador:
  - `http://localhost:3000`

## Scripts útiles

- Backend (desde `million-backend/`):
  - `npm run start:dev` – Desarrollo con watch
  - `npm run seed` – Cargar datos de ejemplo
  - `npm run test` / `test:cov` / `test:e2e` – Pruebas
  - `npm run lint` / `format` – Calidad de código

- Frontend (desde `million-frontend/`):
  - `npm run dev` / `build` / `start` – Desarrollo/producción
  - `npm run test` / `test:watch` / `test:coverage` – Pruebas (Vitest)
  - `npm run lint` / `format` – Calidad de código

## Flujo recomendado de desarrollo

1. Levanta MongoDB con Docker y el backend en `:4000`.
2. Verifica Swagger en `:4000/docs` para conocer los endpoints.
3. Levanta el frontend en `:3000` y valida que `NEXT_PUBLIC_API_URL` apunte al backend.

## Documentación detallada

- Backend: revisa `million-backend/README.md` para ver arquitectura, endpoints, testing y más.
- Frontend: revisa `million-frontend/README.md` para detalles de UI, hooks, testing y configuración.
