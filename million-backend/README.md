# Million Properties API

API REST para gestión de propiedades inmobiliarias construida con NestJS, MongoDB y TypeScript.

## 🚀 Características

- **NestJS 10** con TypeScript estricto
- **MongoDB 7** con Mongoose ODM
- **Docker Compose** para MongoDB y mongo-express
- **Swagger** para documentación interactiva
- **Validaciones** con class-validator y class-transformer
- **Tests** con Jest (unit e integration)
- **Arquitectura limpia** con separación de responsabilidades

## 📋 Requisitos Previos

- Node.js >= 18.x
- Docker y Docker Compose
- npm o yarn

## 🛠️ Instalación

1. **Clonar el repositorio** (si aplica)

2. **Iniciar MongoDB con Docker Compose:**
   ```bash
   docker compose up -d
   ```

3. **Copiar el archivo de entorno:**
   ```bash
   cp env.example .env
   ```

4. **Instalar dependencias:**
   ```bash
   npm install
   ```

5. **Iniciar el servidor en modo desarrollo:**
   ```bash
   npm run start:dev
   ```

6. **Ejecutar el seed para cargar datos de ejemplo:**
   ```bash
   npm run seed
   ```

7. **Abrir Swagger en el navegador:**
   ```
   http://localhost:4000/docs
   ```

## 📝 Variables de Entorno

El archivo `.env` debe contener:

```env
MONGO_URI=mongodb://root:root@localhost:27017/million?authSource=admin
PORT=4000
SWAGGER_PATH=/docs
```

## 🎯 Endpoints

### Properties

- `GET /properties` - Listar propiedades con filtros opcionales
  - Query params: `name`, `address`, `priceMin`, `priceMax`, `page`, `limit`, `sort`
- `GET /properties/:id` - Obtener una propiedad por ID
- `POST /properties` - Crear una nueva propiedad
- `PUT /properties/:id` - Actualizar una propiedad
- `DELETE /properties/:id` - Eliminar una propiedad

## 🧪 Scripts Disponibles

```bash
# Desarrollo
npm run start:dev        # Iniciar en modo desarrollo con watch
npm run start            # Iniciar en modo producción
npm run start:debug      # Iniciar en modo debug

# Testing
npm run test             # Ejecutar tests unitarios
npm run test:watch       # Ejecutar tests en modo watch
npm run test:cov         # Ejecutar tests con coverage
npm run test:e2e         # Ejecutar tests end-to-end

# Calidad de código
npm run lint             # Ejecutar ESLint
npm run format           # Formatear código con Prettier

# Base de datos
npm run seed             # Cargar datos de ejemplo
```

## 📁 Estructura del Proyecto

```
src/
├── app.module.ts
├── main.ts
├── config/
│   ├── configuration.ts
│   └── validation.ts
├── common/
│   ├── filters/
│   │   └── http-exception.filter.ts
│   └── pipes/
│       └── validation.pipe.ts
└── modules/
    └── properties/
        ├── properties.module.ts
        ├── properties.controller.ts
        ├── properties.service.ts
        ├── properties.repository.ts
        ├── seed.ts
        ├── dto/
        │   ├── create-property.dto.ts
        │   ├── update-property.dto.ts
        │   ├── query-properties.dto.ts
        │   └── property-response.dto.ts
        └── schemas/
            └── property.schema.ts
test/
└── properties/
    ├── properties.service.spec.ts
    ├── properties.controller.spec.ts
    └── properties.repository.spec.ts
```

## 🗄️ Modelo de Datos

### Property

```typescript
{
  idOwner: string;      // ID del propietario
  name: string;         // Nombre de la propiedad
  address: string;      // Dirección
  price: number;        // Precio (>= 0)
  imageUrl: string;     // URL de la imagen
  createdAt: Date;      // Fecha de creación (automático)
  updatedAt: Date;      // Fecha de actualización (automático)
}
```

## 🔍 Filtros y Búsqueda

### Filtros disponibles:

- **name**: Búsqueda por nombre (case-insensitive)
- **address**: Búsqueda por dirección (case-insensitive)
- **priceMin**: Precio mínimo
- **priceMax**: Precio máximo
- **page**: Número de página (default: 1)
- **limit**: Resultados por página (default: 10, max: 100)
- **sort**: Ordenamiento (default: -createdAt)
  - Opciones: `createdAt`, `-createdAt`, `price`, `-price`, `name`, `-name`

### Ejemplo de uso:

```
GET /properties?name=casa&priceMin=100000&priceMax=500000&page=1&limit=10&sort=-price
```

## 🐳 Docker Compose

El proyecto incluye dos servicios:

- **mongo**: MongoDB 7 en el puerto 27017
- **mongo-express**: Interfaz web para MongoDB en el puerto 8081
  - Usuario: `admin`
  - Contraseña: `admin`

Para detener los servicios:

```bash
docker compose down
```

Para detener y eliminar volúmenes:

```bash
docker compose down -v
```

## 📚 Documentación Swagger

Una vez iniciado el servidor, accede a la documentación interactiva en:

```
http://localhost:4000/docs
```

## ✅ Validaciones

- Todos los campos requeridos son validados
- `price` debe ser un número >= 0
- `imageUrl` debe ser una URL válida
- `priceMin` debe ser <= `priceMax` si ambos están presentes

## 🧪 Tests

Los tests están organizados en:

- **Unit tests**: Servicio, Controlador, Repositorio
- **Integration tests**: Endpoints completos (opcional)

Ejecutar tests:

```bash
npm run test
npm run test:cov
```

## 📄 Licencia

MIT

## 👨‍💻 Autor

Desarrollado con NestJS y MongoDB

