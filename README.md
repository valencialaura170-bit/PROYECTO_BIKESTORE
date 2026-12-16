# Bike Store – PROELITE BIKE STORE

Proyecto didáctico SENA ADSO · Autora: Laura Valencia Valencia

Tienda en línea de bicicletas y accesorios de ciclismo. Estructura: `backend` (Express + MySQL + bcrypt + JWT), `frontend` (React + Vite) y `sql` (base de datos).

## Funciones principales
- **Inicio:** bienvenida con botón "Revisa nuestro catálogo".
- **Catálogo:** categorías con foto y listado de productos con buscador y orden por precio.
- **Cliente:** registro, inicio de sesión, carrito, pago simulado y "Mis pedidos".
- **Administrador:** gestión de productos y usuarios, y dashboard de ventas.
- **Asesor:** botón de WhatsApp para hablar con un asesor.

## Requisitos
- Node.js (versión 18 o superior)
- MySQL Server y MySQL Workbench

## Pasos para ver la aplicación funcionando

1. **Base de datos.** Abre MySQL Workbench y ejecuta, en este orden y una sola vez cada uno:
   1. `sql/01_esquema.sql`: crea la base `bikestore` con sus 8 tablas vacías.
   2. `sql/02_semilla.sql`: carga las categorías y los primeros productos.
   3. `sql/03_imagenes_y_productos.sql`: asigna las fotos y completa los 24 productos.

   ⚠️ `01_esquema.sql` borra las tablas si ya existen. No lo ejecutes de nuevo si ya tienes datos.
2. **Backend.** En una terminal:
   ```
   cd backend
   npm install
   ```
   Crea el archivo `.env` copiando `.env.example` y cambia `DB_PASSWORD` por la clave de tu MySQL. Luego:
   ```
   npm start
   ```
   Debe decir: `Bike Store API ejecutándose en http://localhost:4000` y crear el administrador. (Para desarrollo con reinicio automático se puede usar `npm run dev`.)
3. **Frontend.** En otra terminal:
   ```
   cd frontend
   npm install
   npm run dev
   ```
   Abre http://localhost:5173

Las fotos del catálogo están en `backend/uploads/catalogo` y las sirve el backend, por eso debe estar encendido para que se vean.

## Usuarios de prueba
- Administrador: `admin@bikestore.com` / `Admin12345` (se crea solo al iniciar el backend; se puede cambiar en `backend/.env`)
- Cliente: crea uno desde "Ingresar → Regístrate".

## Pago simulado
Cualquier número de 8 o más dígitos aprueba el pago. Un número que termine en `0000` simula un pago rechazado.

## Rutas de la API
- Públicas: `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/forgot-password`, `POST /api/auth/reset-password`, `GET /api/productos`, `GET /api/productos/:id`, `GET /api/categorias`
- Cliente: `GET/POST /api/carrito...`, `POST /api/pedidos/checkout`, `GET /api/pedidos/mios`, `GET /api/pedidos/:id`
- Administrador: `/api/productos` (crear, editar, inactivar), `/api/usuarios`, `/api/dashboard`, `/api/dashboard/exportar`
