# Test API Nest – NestJS + MongoDB

Este proyecto es una **API RESTful** desarrollada con **NestJS** y **MongoDB**.  
El objetivo es gestionar **usuarios, camiones, ubicaciones y órdenes**, con autenticación segura mediante **JWT** y validaciones de datos.  

---

## Objetivos
- **NestJS** con estructura modular por dominio (`users`, `auth`, `trucks`, `locations`, `orders`).
- **MongoDB + Mongoose** como base de datos NoSQL.
- **Autenticación JWT** con guard global `JwtAuthGuard`.
- **Google Places API** para obtener dirección y coordenadas a partir de un `place_id`.
- **CRUD completo** para cada dominio:
  - Users → registro, login, perfil.
  - Trucks → gestión de camiones.
  - Locations → creación por `place_id` y actualización flexible.
  - Orders → creación y gestión de estatus.

---

## Instalación y ejecución

### 1. Clonar repositorio
```bash
git clone https://github.com/Brayan256/test-api-nest.git
cd test-api-nest
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Variables de entorno
Usar el archivo `.env` :

```env
MONGO_URI=mongodb://127.0.0.1:27017/test_api
JWT_SECRET=dev_super_secret
JWT_EXPIRES_IN=7d
GOOGLE_MAPS_API_KEY=google_api_key
PORT=3000
```

### 4. Ejecutar MongoDB
```powershell
mkdir C:\data\db
& "C:\Program Files\MongoDB\Server\8.2\bin\mongod.exe" --dbpath C:\data\db
```

### 5. Correr la API
```bash
npm run start:dev
```

La API quedará disponible en:  
`http://localhost:3000`

---

## Endpoints

La API está organizada en **5 dominios principales**:

### Auth
- `POST /api/auth/register` → Registro de usuario.  
- `POST /api/auth/login` → Login con JWT.  

### Users
- `GET /api/users/me` → Información del usuario autenticado.  

### Trucks
- `POST /api/trucks` → Crear camión.  
- `GET /api/trucks` → Listar camiones del usuario.  
- `PATCH /api/trucks/:id` → Actualizar camión.  
- `DELETE /api/trucks/:id` → Eliminar camión.  

### Locations
- `POST /api/locations` → Crear ubicación con `place_id`.  
- `GET /api/locations` → Listar ubicaciones del usuario.  
- `PATCH /api/locations/:id` → Actualizar ubicación con `place_id`.  
- `DELETE /api/locations/:id` → Eliminar ubicación.  

### Orders
- `POST /api/orders` → Crear orden vinculada (`truckId`, `pickupId`, `dropoffId`).  
- `GET /api/orders` → Listar órdenes con `populate` de `truck`, `pickup`, `dropoff`.  
- `PATCH /api/orders/:id/status` → Cambiar estatus (`created`, `in transit`, `completed`).  

---

## Pruebas con Postman

En el repositorio se incluye la colección:  
`test_api_nest.postman_collection.json`

### Flujo recomendado:
1. **Auth - Register** (crear usuario).  
2. **Auth - Login** (guardar token en variable `TOKEN`).  
3. **Users - Me** (validar token).  
4. **Locations - Create** (pickup/dropoff con `place_id`).  
5. **Trucks - Create** (registrar camión).  
6. **Orders - Create** (usar `TRUCK_ID`, `PICKUP_ID`, `DROPOFF_ID`).  
7. **Orders - Update Status** (cambiar de `created` → `in transit` → `completed`).  

### Variables en Postman:
- `TOKEN` → token JWT obtenido en login.  
- `TRUCK_ID`, `LOCATION_ID`, `PICKUP_ID`, `DROPOFF_ID`, `ORDER_ID` → se llenan con las IDs devueltas en las respuestas.  

---

## Tecnologías utilizadas
- [NestJS]
- [TypeScript]
- [MongoDB] + [Mongoose]
- [JWT]  
- [Google Places API]

---

## Conclusiones
- La API está estructurada de forma modular y escalable.  
- Se aplicó un flujo de trabajo basado en ramas (`feature/users`, `feature/trucks`, etc.) con merge a `main`.  
- Los endpoints están protegidos con JWT y devuelven mensajes consistentes (`ConflictException`, `NotFoundException`).  
- La colección de Postman permite validar fácilmente todo el flujo end-to-end.  
