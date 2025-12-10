# 🎭 Chiquito API

Una API REST que sirve chistes y frases célebres del mítico humorista español Chiquito de la Calzada. ¡Fistro pecador!

> Creada con el patrón SDD para la Guía para aprender SDD con Agentes de IA, Kiro o Spec-kit https://premium.danielprimo.io/podcast/premium/guia-sdd

## 📋 Descripción

Esta API proporciona acceso a una colección de chistes y frases hechas auténticas de Chiquito de la Calzada, organizadas en endpoints RESTful con validación de datos y manejo robusto de errores.

## ✨ Características

- 🎪 **Chistes aleatorios**: Obtén chistes divertidos al azar
- 🗣️ **Frases célebres**: Accede a las famosas muletillas y expresiones
- 🔍 **Búsqueda**: Busca contenido por palabras clave
- 📝 **Contenido completo**: Lista todo el contenido disponible
- 🎯 **Acceso por ID**: Obtén contenido específico por identificador
- ✅ **Validación robusta**: Validación de parámetros con Zod
- 🛡️ **Manejo de errores**: Respuestas consistentes y manejo de errores
- 🧪 **Testing completo**: Suite de tests con Jest y Supertest

## 🚀 Instalación

### Prerrequisitos

- Node.js (versión 18 o superior)
- npm o yarn

### Pasos de instalación

1. **Clona el repositorio**
   ```bash
   git clone <url-del-repositorio>
   cd chiquito-kiro-api
   ```

2. **Instala las dependencias**
   ```bash
   npm install
   ```

3. **Compila el proyecto**
   ```bash
   npm run build
   ```

## 🏃‍♂️ Uso

### Desarrollo

Para ejecutar el servidor en modo desarrollo con recarga automática:

```bash
npm run dev
```

### Producción

Para ejecutar el servidor en modo producción:

```bash
npm start
```

El servidor se iniciará en el puerto 3000 por defecto (o el puerto especificado en la variable de entorno `PORT`). Si el puerto está ocupado, intentará automáticamente con puertos consecutivos hasta el 3005.

## 🔗 Endpoints de la API

### Base URL
```
http://localhost:3000/api
```

### Endpoints disponibles

#### 1. Obtener chiste aleatorio
```http
GET /api/jokes/random
```

**Respuesta exitosa (200):**
```json
{
  "success": true,
  "data": {
    "id": "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
    "type": "joke",
    "text": "Una vez fui al médico y me dijo: \"Chiquito, tienes que dejar de beber\"..."
  }
}
```

#### 2. Obtener frase célebre aleatoria
```http
GET /api/catchphrases/random
```

**Respuesta exitosa (200):**
```json
{
  "success": true,
  "data": {
    "id": "a3b4c5d6-e7f8-4a9b-8c1d-2e3f4a5b6c7d",
    "type": "catchphrase",
    "text": "¡Fistro pecador!"
  }
}
```

#### 3. Obtener todo el contenido
```http
GET /api/content
```

**Respuesta exitosa (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
      "type": "joke",
      "text": "Una vez fui al médico..."
    },
    // ... más elementos
  ]
}
```

#### 4. Buscar contenido
```http
GET /api/content/search?q=médico
```

**Parámetros de consulta:**
- `q` (opcional): Término de búsqueda

**Respuesta exitosa (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
      "type": "joke",
      "text": "Una vez fui al médico..."
    }
  ]
}
```

#### 5. Obtener contenido por ID
```http
GET /api/content/:id
```

**Parámetros de ruta:**
- `id`: UUID del contenido

**Respuesta exitosa (200):**
```json
{
  "success": true,
  "data": {
    "id": "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
    "type": "joke",
    "text": "Una vez fui al médico..."
  }
}
```

### Respuestas de error

**404 - No encontrado:**
```json
{
  "success": false,
  "error": "Content not found"
}
```

**400 - Solicitud inválida:**
```json
{
  "success": false,
  "error": "Invalid UUID format"
}
```

**405 - Método no permitido:**
```json
{
  "success": false,
  "error": "Method not allowed"
}
```

**500 - Error interno del servidor:**
```json
{
  "success": false,
  "error": "Internal server error"
}
```

## 🧪 Testing

### Ejecutar todos los tests
```bash
npm test
```

### Ejecutar tests en modo watch
```bash
npm run test:watch
```

### Generar reporte de cobertura
```bash
npm run test:coverage
```

Los tests incluyen:
- ✅ Tests unitarios para servicios y middleware
- ✅ Tests de integración para endpoints
- ✅ Tests de validación de datos
- ✅ Tests de manejo de errores
- ✅ Property-based testing con fast-check

## 🏗️ Arquitectura del Proyecto

### Estructura de directorios

```
src/
├── app.ts                 # Configuración principal de Express
├── server.ts             # Punto de entrada del servidor
├── data/
│   ├── contentStore.ts   # Almacén de datos en memoria
│   └── contentStore.test.ts
├── middleware/
│   ├── validation.ts     # Middleware de validación
│   └── validation.test.ts
├── models/
│   ├── schemas.ts        # Esquemas Zod y tipos TypeScript
│   └── schemas.test.ts
├── routes/
│   ├── contentRoutes.ts  # Definición de rutas
│   └── contentRoutes.test.ts
└── services/
    ├── contentService.ts # Lógica de negocio
    └── contentService.test.ts
```

### Capas de la aplicación

#### 1. **Capa de Presentación** (`routes/`)
- **Responsabilidad**: Manejo de peticiones HTTP y respuestas
- **Componentes**: 
  - `contentRoutes.ts`: Define todos los endpoints de la API
- **Características**:
  - Validación de entrada usando middleware
  - Manejo consistente de respuestas JSON
  - Códigos de estado HTTP apropiados
  - Manejo de errores específicos por endpoint

#### 2. **Capa de Lógica de Negocio** (`services/`)
- **Responsabilidad**: Implementación de la lógica de la aplicación
- **Componentes**:
  - `ContentService`: Operaciones sobre el contenido (búsqueda, filtrado, selección aleatoria)
- **Características**:
  - Métodos para obtener chistes y frases aleatorias
  - Funcionalidad de búsqueda por texto
  - Acceso a contenido por ID
  - Lógica independiente de la capa de presentación

#### 3. **Capa de Datos** (`data/`)
- **Responsabilidad**: Almacenamiento y acceso a datos
- **Componentes**:
  - `contentStore.ts`: Almacén en memoria con contenido auténtico
- **Características**:
  - Datos estructurados con IDs UUID
  - Contenido categorizado (chistes vs frases)
  - Fácil extensión para futuras fuentes de datos

#### 4. **Capa de Modelos** (`models/`)
- **Responsabilidad**: Definición de tipos y validación de datos
- **Componentes**:
  - `schemas.ts`: Esquemas Zod y tipos TypeScript
- **Características**:
  - Validación en tiempo de ejecución con Zod
  - Tipos TypeScript inferidos automáticamente
  - Esquemas reutilizables para validación

#### 5. **Middleware** (`middleware/`)
- **Responsabilidad**: Procesamiento intermedio de peticiones
- **Componentes**:
  - `validation.ts`: Validadores para parámetros y queries
- **Características**:
  - Validación de UUIDs
  - Validación de parámetros de consulta
  - Respuestas de error consistentes

### Patrones de diseño utilizados

- **Dependency Injection**: El `ContentService` recibe datos como dependencia
- **Repository Pattern**: Separación clara entre lógica de negocio y acceso a datos
- **Middleware Pattern**: Validación y procesamiento de peticiones
- **Factory Pattern**: Creación de respuestas API consistentes

### Tecnologías principales

- **Express.js**: Framework web para Node.js
- **TypeScript**: Tipado estático para JavaScript
- **Zod**: Validación de esquemas y parsing
- **Jest**: Framework de testing
- **Supertest**: Testing de APIs HTTP
- **fast-check**: Property-based testing

## 🛠️ Scripts disponibles

- `npm run build`: Compila TypeScript a JavaScript
- `npm start`: Ejecuta el servidor en producción
- `npm run dev`: Ejecuta el servidor en modo desarrollo
- `npm test`: Ejecuta todos los tests
- `npm run test:watch`: Ejecuta tests en modo watch
- `npm run test:coverage`: Genera reporte de cobertura de tests

## 📦 Dependencias principales

### Producción
- **express**: Framework web
- **zod**: Validación de esquemas
- **uuid**: Generación de identificadores únicos

### Desarrollo
- **typescript**: Compilador TypeScript
- **jest**: Framework de testing
- **supertest**: Testing de APIs
- **fast-check**: Property-based testing
- **ts-node**: Ejecución directa de TypeScript

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -am 'Añade nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia ISC.

---

*"¡Fistro pecador! ¡Hasta luego Lucas!"* 🎭
