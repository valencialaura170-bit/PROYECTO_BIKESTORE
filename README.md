# Bike Store – PROELITE BIKE STORE

Proyecto didáctico SENA ADSO · Autora: Laura Valencia Valencia

Tienda en línea de bicicletas y accesorios de ciclismo. Es un **monorepo**: un solo repositorio con tres carpetas.

| Carpeta | Contenido |
|---|---|
| `backend` | API en Express + MySQL, con bcrypt y JWT |
| `frontend` | Aplicación en React + Vite |
| `sql` | Scripts de la base de datos |

## Funciones principales
- **Inicio:** bienvenida con botón "Revisa nuestro catálogo".
- **Catálogo:** categorías con foto y listado de productos con buscador y orden por precio.
- **Cliente:** registro, inicio de sesión, carrito, pago simulado y "Mis pedidos".
- **Administrador:** gestión de productos y usuarios, y dashboard de ventas.
- **Asesor:** botón de WhatsApp para hablar con un asesor.

## Estructura del código

**Backend** (`backend/src`), con separación de responsabilidades:
- `routes`: define los endpoints de la API.
- `controllers`: recibe la petición y responde.
- `services`: lógica de negocio y consultas a la base de datos.
- `middlewares`: autenticación y roles (`auth.js`), subida de imágenes (`upload.js`) y manejo de errores (`error.js`).
- `utils`: validaciones y clase de errores (`AppError.js`).
- `config`: conexión a la base de datos y variables de entorno.
- `startup`: creación automática del administrador.

**Frontend** (`frontend/src`):
- `pages`: pantallas (inicio, catálogo, productos, carrito, pago, administrador).
- `components`: encabezado, pie de página, tarjeta de producto y rutas protegidas.
- `context` y `hooks`: sesión del usuario y carrito.
- `config` y `utils`: cliente de la API y formato de precios.

**Seguridad:** las contraseñas se guardan encriptadas con bcrypt, la sesión usa tokens JWT, y las rutas se protegen por rol (cliente o administrador).

## Requisitos
- Node.js (versión 18 o superior)
- MySQL Server y MySQL Workbench

## Instalación y ejecución

### 1. Instalar dependencias y encender el backend
```
cd backend
npm install
```
Crea el archivo `.env` copiando `.env.example` y cambia `DB_PASSWORD` por la clave de tu MySQL. Luego:
```
npm start
```
Debe decir: `Bike Store API ejecutándose en http://localhost:4000`.

### 2. Instalar dependencias y encender el frontend
En otra terminal:
```
cd frontend
npm install
npm run dev
```
Abre http://localhost:5173

## Despliegue local por fases

### Fase 1: solo el esquema
En MySQL Workbench ejecuta `sql/01_esquema.sql`. Crea la base `bikestore` con sus 8 tablas **vacías**.

Reinicia el backend (`npm start`): al iniciar crea el **administrador** automáticamente, con los datos de `backend/.env`.

En esta fase todos los módulos funcionan pero están vacíos: la tienda no muestra productos, y el administrador puede crear categorías y productos desde su panel.

### Fase 2: datos de ejemplo
Ejecuta `sql/02_semilla.sql`. Carga las categorías y los productos de ejemplo.

Opcional: `sql/03_imagenes_y_productos.sql` asigna las fotos y completa el catálogo a 24 productos. Las fotos están en `backend/uploads/catalogo` y las sirve el backend.

⚠️ `01_esquema.sql` borra las tablas si ya existen. No lo ejecutes de nuevo si ya tienes datos.

## Usuarios de prueba
- Administrador: `admin@bikestore.com` / `Admin12345` (se crea solo al iniciar el backend; se puede cambiar en `backend/.env`)
- Cliente: crea uno desde "Ingresar → Regístrate".

## Pago simulado
Cualquier número de 8 o más dígitos aprueba el pago. Un número que termine en `0000` simula un pago rechazado.

## Rutas de la API
- Públicas: `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/forgot-password`, `POST /api/auth/reset-password`, `GET /api/productos`, `GET /api/productos/:id`, `GET /api/categorias`
- Cliente: `GET/POST /api/carrito...`, `POST /api/pedidos/checkout`, `GET /api/pedidos/mios`, `GET /api/pedidos/:id`
- Administrador: `/api/productos` (crear, editar, inactivar), `/api/usuarios`, `/api/dashboard`, `/api/dashboard/exportar`
