# Million Frontend

Frontend de la aplicación de propiedades inmobiliarias construido con Next.js 15, TypeScript, shadcn/ui y React Query.

## 🚀 Características

- **Next.js 15** con App Router
- **TypeScript** estricto
- **shadcn/ui** para componentes UI
- **React Query** (@tanstack/react-query) para gestión de estado del servidor
- **Tailwind CSS** para estilos
- **Wrappers fetch personalizados** para peticiones HTTP
- **Tests** con Vitest y React Testing Library
- **Responsive design** con diseño mobile-first

## 📋 Requisitos Previos

- Node.js >= 18.x
- Backend de Million corriendo en `http://localhost:4000`

## 🛠️ Instalación

1. **Copiar el archivo de entorno:**
   ```bash
   cp env.example .env.local
   ```

2. **Configurar la variable de entorno:**
   Asegúrate de que `.env.local` contenga:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:4000
   ```

3. **Instalar dependencias:**
   ```bash
   npm install
   ```

4. **Iniciar el servidor de desarrollo:**
   ```bash
   npm run dev
   ```

5. **Abrir en el navegador:**
   ```
   http://localhost:3000
   ```

## 📁 Estructura del Proyecto

```
src/
├── app/                    # Páginas de Next.js (App Router)
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Home (redirige a /properties)
│   ├── globals.css        # Estilos globales
│   └── properties/
│       ├── page.tsx       # Listado de propiedades
│       └── [id]/
│           └── page.tsx   # Detalle de propiedad
├── components/
│   ├── ui/                # Componentes shadcn/ui
│   └── properties/        # Componentes específicos de propiedades
│       ├── Filters.tsx
│       ├── PropertyCard.tsx
│       └── Pagination.tsx
├── lib/
│   ├── http/              # Wrappers fetch
│   │   ├── fetch.interface.ts
│   │   ├── fetch.generic.ts
│   │   └── apiClient.ts
│   ├── api/               # Clientes API
│   │   └── properties.api.ts
│   ├── hooks/             # Hooks de React Query
│   │   ├── useProperties.ts
│   │   └── useProperty.ts
│   ├── types.ts           # Tipos TypeScript
│   ├── utils.ts           # Utilidades
│   └── queryClient.ts     # Configuración de React Query
└── providers/
    └── ReactQueryProvider.tsx
```

## 🎯 Funcionalidades

### Listado de Propiedades (`/properties`)

- **Filtros:**
  - Por nombre (búsqueda de texto)
  - Por dirección (búsqueda de texto)
  - Por rango de precio (mínimo y máximo)
  
- **Paginación:**
  - Navegación entre páginas
  - Configuración de resultados por página (10, 20, 50)
  
- **Ordenamiento:**
  - Más recientes / Más antiguos
  - Mayor precio / Menor precio
  - Nombre A-Z / Z-A

- **Estados:**
  - Loading skeletons mientras carga
  - Mensajes de error si falla la carga
  - Estado vacío cuando no hay resultados

### Detalle de Propiedad (`/properties/[id]`)

- Muestra información completa de la propiedad
- Imagen grande
- Precio formateado
- Botón para volver al listado

## 🧪 Tests

Ejecutar tests:

```bash
# Ejecutar todos los tests
npm run test

# Ejecutar tests en modo watch
npm run test:watch

# Ejecutar tests con coverage
npm run test:coverage

# Ejecutar tests con UI
npm run test:ui
```

## 📝 Scripts Disponibles

```bash
# Desarrollo
npm run dev          # Iniciar servidor de desarrollo
npm run build        # Construir para producción
npm run start        # Iniciar servidor de producción

# Calidad de código
npm run lint         # Ejecutar ESLint
npm run format       # Formatear código con Prettier

# Tests
npm run test         # Ejecutar tests
npm run test:ui      # Ejecutar tests con UI
npm run test:coverage # Ejecutar tests con coverage
```

## 🔧 Configuración

### Variables de Entorno

- `NEXT_PUBLIC_API_URL`: URL del backend API (default: `http://localhost:4000`)

### Tailwind CSS

El proyecto usa Tailwind CSS con configuración personalizada para shadcn/ui. Los colores y estilos están definidos en `tailwind.config.ts` y `globals.css`.

### React Query

React Query está configurado con:
- Cache de 5 minutos por defecto
- Sin refetch automático al enfocar la ventana
- 1 reintento en caso de error

## 🎨 Componentes UI

El proyecto usa componentes de shadcn/ui:

- `Button` - Botones con variantes
- `Card` - Tarjetas para contenido
- `Input` - Campos de entrada
- `Label` - Etiquetas para formularios
- `Select` - Selectores desplegables
- `Skeleton` - Placeholders de carga
- `Separator` - Separadores visuales

## 🔌 Integración con Backend

El frontend consume la API del backend mediante:

1. **Wrappers fetch** (`lib/http/`) - Cliente HTTP personalizado con:
   - Manejo de timeouts
   - Abort controllers
   - Parseo de errores
   - Query string builder

2. **API Client** (`lib/api/properties.api.ts`) - Funciones específicas para propiedades

3. **React Query Hooks** (`lib/hooks/`) - Hooks que usan React Query:
   - `useProperties` - Listado con filtros y debounce
   - `useProperty` - Detalle de una propiedad

## 📱 Responsive Design

El diseño es completamente responsive:

- **Mobile**: 1 columna
- **Tablet**: 2 columnas
- **Desktop**: 3 columnas

## 🐛 Troubleshooting

### El backend no responde

Asegúrate de que:
1. El backend esté corriendo en `http://localhost:4000`
2. La variable `NEXT_PUBLIC_API_URL` esté configurada correctamente
3. No haya problemas de CORS (el backend debe permitir requests desde `http://localhost:3000`)

### Las imágenes no cargan

Las imágenes deben ser URLs válidas accesibles públicamente. Si usas imágenes locales, configúralas en `next.config.js`.

## 📄 Licencia

MIT

## 👨‍💻 Autor

Desarrollado con Next.js 15 y TypeScript

