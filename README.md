# Backend - NXT Abogados

API REST para gestión de casos legales con autenticación JWT y validación de datos.

## Tech Stack

- **Express 5** + TypeScript 5
- **Prisma 6** + PostgreSQL (Supabase)
- **JWT** (jsonwebtoken 9.0.2) - Autenticación con tokens
- **bcryptjs 2.4.3** - Hash de contraseñas

## Quick Start

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar variables de entorno
# Copiar .env.example a .env y configurar
cp .env.example .env

# Editar .env con tus valores:
# - DATABASE_URL: Tu connection string de Supabase
# - JWT_SECRET: Clave secreta para JWT (mín. 32 caracteres)
# - JWT_EXPIRES_IN: Tiempo de expiración del token (ej: 24h)
# - PORT: Puerto del servidor (default: 4000)
# - FRONTEND_URL: URL del frontend para CORS (default: http://localhost:3000)

# 3. Generar Prisma Client
npm run prisma:generate

# 4. Ejecutar migraciones
npm run prisma:migrate

# 5. Ejecutar en desarrollo
npm run dev  # Servidor en http://localhost:4000
```

## Estructura

```
src/
├── routes/
│   ├── auth.ts    # Login/Register
│   └── casos.ts   # CRUD casos
├── middleware/
│   └── auth.ts    # JWT middleware
├── db.ts          # Prisma client
└── index.ts       # Express server
```

## Endpoints

### Auth
```
POST /api/auth/login
POST /api/auth/register
Body: { email, password, full_name? }
Response: { token, user }
```

### Casos (requiere JWT)
```
GET    /api/casos
GET    /api/casos/:id
POST   /api/casos
PUT    /api/casos/:id
DELETE /api/casos/:id

Header: Authorization: Bearer <token>
Body: { title, description, status }
```

## Modelo de Datos

**users**: id (UUID), email (unique), password_hash, full_name, is_active, created_at

**casos**: id (UUID), title, description, status (A/P/C/S), user_id (FK), created_at, updated_at

## Seguridad

- **Contraseñas**: Bcrypt con 10 rounds para hash seguro
- **JWT**: Tokens con expiración configurable (default: 24h)
- **CORS**: Configurado para permitir solo el frontend autorizado
- **Validación**: Verificación de usuario en todas las operaciones de casos
- **UUIDs**: Identificadores únicos para prevenir enumeración
- **Variables de entorno**: Configuración sensible separada del código
- **Headers**: Autenticación mediante Bearer tokens en header Authorization

## Variables de Entorno

Todas las variables requeridas están documentadas en `.env.example`:

- `DATABASE_URL`: Connection string de PostgreSQL (Supabase)
- `JWT_SECRET`: Clave secreta para firmar tokens JWT (mín. 32 caracteres)
- `JWT_EXPIRES_IN`: Tiempo de expiración de tokens (ej: 24h, 7d, 30d)
- `PORT`: Puerto del servidor Express (default: 4000)
- `FRONTEND_URL`: URL del frontend para configuración CORS

## Scripts

```bash
npm run dev              # Desarrollo con hot reload
npm run build            # Build para producción
npm start                # Ejecutar producción
npm run prisma:generate  # Generar Prisma Client
npm run prisma:migrate   # Ejecutar migraciones
```

## Usuario de Prueba

```
Email: adminanxt@nxtabogados.com
Password: Admin123.
```

## Estados de Casos

- **A**: Activo
- **P**: En Proceso
- **C**: Cerrado
- **S**: Suspendido

## 👨‍💻 Autor

Prueba Técnica para **NXT Abogados** - Parte 03

Autor: Andrés Arthuro Pineda Paredes
Fecha: Noviembre 2025

```
