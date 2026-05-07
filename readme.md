# SENATI Store API
API REST para la gestión de una tienda virtual (Productos, Categorías y Usuarios con Roles).

## Tecnologías
- **Node.js + Express**: Framework para el servidor.
- **MongoDB + Mongoose**: Base de datos NoSQL y modelado de datos.
- **JWT (JSON Web Tokens)**: Seguridad y autenticación.
- **Bcryptjs**: Encriptación de contraseñas.
- **Docker & Docker Compose**: Contenerización del entorno.

## Instalación

```bash
# 1. Instalar dependencias
npm install

# 2. Ejecutar en modo desarrollo
npm run dev
Variables de entorno (.env)Crea un archivo llamado .env en la raíz del proyecto con lo siguiente:

PlaintextPORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/senati_store
JWT_SECRET=senati_super_secret_key_2026
NODE_ENV=development


# 🚀 ENDPOINTS DEL PROYECTO

### 👤 Usuarios y Autenticación (`/api/users`)
| Método | Endpoint | Descripción |
| :--- | :--- | :--- |
| **POST** | `/api/users/register` | Registro de nuevo usuario |
| **POST** | `/api/users/login` | Inicio de sesión (devuelve Token JWT) |
| **GET** | `/api/users` | Listar usuarios (Temporal - Desarrollo) |

### 📦 Productos (`/api/products`)
| Método | Endpoint | Descripción | Acceso |
| :--- | :--- | :--- | :--- |
| **GET** | `/api/products` | Listar productos (con filtros) | Público |
| **GET** | `/api/products/:id` | Obtener detalle por ID | Público |
| **POST** | `/api/products` | Crear nuevo producto | **Admin** |
| **PUT** | `/api/products/:id` | Actualizar producto | **Admin** |
| **DELETE** | `/api/products/:id` | Eliminar producto (Soft Delete) | **Admin** |

> **💡 Filtros (Query Params):** Se puede filtrar por `category`, `minPrice`, `maxPrice` y `search` (nombre).

### 📂 Categorías (`/api/categories`)
| Método | Endpoint | Descripción |
| :--- | :--- | :--- |
| **GET** | `/api/categories` | Listar todas las categorías |

---

## 🎓 INFORMACIÓN ACADÉMICA
* **Institución:** ESCUELA DE TECNOLOGÍA DE INFORMACIÓN (SENATI)
* **Curso:** SEMINARIO DE COMPLEMENTACIÓN II
* **Instructor:** Mg. Ing. Carlos Sánchez Villarreal
* **Perfil:** Estudiante SENATI - Desarrollo Fullstack

---

## 🛠️ CÓMO EJECUTAR EL PROYECTO (Desarrollo Local)

1. **Entrar a la carpeta:** `cd senati-store-api`

2. **Instalar dependencias:** `npm install`

3. **Asegurar que MongoDB está corriendo:** *Windows:* `net start MongoDB`

4. **Ejecutar servidor:** `npm run dev`