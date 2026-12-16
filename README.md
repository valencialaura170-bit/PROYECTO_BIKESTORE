# Bike Store – PROELITE BIKE STORE

Proyecto didáctico SENA ADSO · Autora: Laura Valencia Valencia

Estructura: `backend` (Express + MySQL + bcrypt + JWT), `frontend` (React + Vite) y `sql` (base de datos).

## Pasos para ver la aplicación funcionando

1. **Base de datos (fase 1: solo el esquema).** Abre MySQL Workbench, ejecuta `sql/01_esquema.sql`. Se crea la base `bikestore` con sus 8 tablas vacías.
   Más adelante (fase 2) ejecuta `sql/02_semilla.sql` para cargar categorías y productos de ejemplo.
2. **Backend.** En una terminal:
   ```
   cd backend
   npm install
   ```
   Abre el archivo `.env` y cambia `DB_PASSWORD` por la clave de tu MySQL. Luego:
   ```
   npm run dev
   ```
   Debe decir: `Bike Store API ejecutándose en http://localhost:4000` y crear el administrador.
3. **Frontend.** En otra terminal:
   ```
   cd frontend
   npm install
   npm run dev
   ```
   Abre http://localhost:5173

El administrador se crea solo al iniciar el backend (con los datos de `backend/.env`). Con el esquema vacío, el administrador puede crear categorías y productos desde el panel.

## Usuarios de prueba
- Administrador: `admin@bikestore.com` / `Admin12345` (se puede cambiar en `backend/.env`)
- Cliente: crea uno desde "Ingresar → Regístrate".

## Pago simulado
Cualquier número de 8 o más dígitos aprueba el pago. Un número que termine en `0000` simula un pago rechazado.

## Rutas de la API
- Públicas: `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/forgot-password`, `POST /api/auth/reset-password`, `GET /api/productos`, `GET /api/productos/:id`, `GET /api/categorias`
- Cliente: `GET/POST /api/carrito...`, `POST /api/pedidos/checkout`, `GET /api/pedidos/mios`, `GET /api/pedidos/:id`
- Administrador: `/api/productos` (crear, editar, inactivar), `/api/usuarios`, `/api/dashboard`, `/api/dashboard/exportar`
