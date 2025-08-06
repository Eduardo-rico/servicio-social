# CRM CONAGUA - Sistema de Gestión de Trámites

Sistema CRM completo para la gestión de trámites de CONAGUA, desarrollado con NestJS (backend), NextJS (frontend) y SQLite con Prisma.

## 🚀 Características

- **Autenticación JWT**: Sistema seguro de autenticación por usuario y contraseña
- **Gestión de Usuarios**: Roles de administrador, usuario y manager
- **Gestión de Clientes**: CRUD completo de clientes con información detallada
- **Gestión de Procedimientos**: Sistema completo de trámites con estados, prioridades y tipos
- **Dashboard Interactivo**: Estadísticas en tiempo real y vista general
- **Filtros Avanzados**: Búsqueda y filtrado por múltiples criterios
- **Interfaz Moderna**: Diseño responsive con Tailwind CSS
- **API Documentada**: Swagger/OpenAPI para documentación automática

## 🏗️ Arquitectura

```
├── backend/                 # API NestJS
│   ├── src/
│   │   ├── auth/           # Autenticación y autorización
│   │   ├── users/          # Gestión de usuarios
│   │   ├── clients/        # Gestión de clientes
│   │   ├── procedures/     # Gestión de procedimientos
│   │   └── prisma/         # Configuración de base de datos
│   └── prisma/
│       └── schema.prisma   # Esquema de base de datos
├── frontend/               # Aplicación NextJS
│   ├── app/               # Páginas y rutas
│   ├── components/        # Componentes reutilizables
│   └── contexts/          # Contextos de React
└── database/              # Base de datos SQLite
```

## 🛠️ Tecnologías Utilizadas

### Backend
- **NestJS**: Framework de Node.js para aplicaciones escalables
- **Prisma**: ORM moderno para TypeScript y Node.js
- **SQLite**: Base de datos ligera y local
- **JWT**: Autenticación basada en tokens
- **bcryptjs**: Encriptación de contraseñas
- **Swagger**: Documentación automática de API

### Frontend
- **Next.js 14**: Framework de React con App Router
- **TypeScript**: Tipado estático para mayor seguridad
- **Tailwind CSS**: Framework de CSS utilitario
- **React Hook Form**: Manejo de formularios
- **Axios**: Cliente HTTP
- **React Hot Toast**: Notificaciones
- **Heroicons**: Iconografía

## 📋 Requisitos Previos

### Software Necesario
- **Docker Desktop**: [Descargar aquí](https://www.docker.com/products/docker-desktop/)
- **Git**: [Descargar aquí](https://git-scm.com/downloads)
- **Editor de código**: VS Code recomendado

### Verificar Instalación
```bash
# Verificar Docker
docker --version
docker-compose --version

# Verificar Git
git --version
```

## 🚀 Instalación Completa desde Cero

### Paso 1: Clonar el Repositorio
```bash
# Clonar el proyecto
git clone <URL_DEL_REPOSITORIO>
cd crm-conagua

# Verificar que estás en el directorio correcto
ls -la
# Deberías ver: backend/, frontend/, docker-compose.yml, README.md
```

### Paso 2: Verificar Estructura del Proyecto
```bash
# Verificar que todos los archivos estén presentes
tree -L 2
# O en Windows:
# dir /s

# Deberías ver algo como:
# .
# ├── backend/
# ├── frontend/
# ├── docker-compose.yml
# ├── README.md
# └── .gitignore
```

### Paso 3: Iniciar Docker Desktop
1. Abrir Docker Desktop
2. Esperar a que el ícono de Docker esté verde (Docker está ejecutándose)
3. Verificar en terminal:
```bash
docker info
```

### Paso 4: Construir y Ejecutar el Proyecto
```bash
# Construir todas las imágenes y ejecutar servicios
docker-compose up --build

# Si quieres ejecutar en segundo plano (recomendado):
docker-compose up -d --build
```

### Paso 5: Verificar que los Servicios Estén Ejecutándose
```bash
# Ver el estado de los contenedores
docker-compose ps

# Ver logs en tiempo real
docker-compose logs -f

# Deberías ver algo como:
# Name                    Command               State           Ports
# crm-conagua-backend-1   npm run start:dev     Up      0.0.0.0:3001->3001/tcp
# crm-conagua-frontend-1  npm run dev           Up      0.0.0.0:3000->3000/tcp
# crm-conagua-database-1  sh -c mkdir -p /data  Up
```

### Paso 6: Inicializar la Base de Datos
```bash
# Ejecutar migraciones de Prisma
docker-compose exec backend npm run prisma:migrate

# Generar el cliente de Prisma
docker-compose exec backend npm run prisma:generate

# Poblar la base de datos con datos de ejemplo
docker-compose exec backend npm run db:seed
```

### Paso 7: Verificar que Todo Funcione
1. **Frontend**: Abrir http://localhost:3000 en tu navegador
2. **Backend API**: Abrir http://localhost:3001 en tu navegador
3. **Documentación API**: Abrir http://localhost:3001/api en tu navegador

## 🔐 Credenciales de Acceso

### 👤 Usuario Administrador
- **Usuario**: `admin`
- **Contraseña**: `admin123`
- **Email**: `admin@conagua.gob.mx`
- **Rol**: ADMIN (acceso completo al sistema)

### 👤 Usuario Regular
- **Usuario**: `usuario`
- **Contraseña**: `user123`
- **Email**: `usuario@conagua.gob.mx`
- **Rol**: USER (gestión de sus propios clientes y procedimientos)

## 🌐 URLs de Acceso

- **🎨 Aplicación Web**: http://localhost:3000
- **🔧 API Backend**: http://localhost:3001
- **📚 Documentación API**: http://localhost:3001/api
- **🗄️ Prisma Studio** (opcional): http://localhost:5555

## 🚨 Solución de Problemas Comunes

### Error: "Port already in use"
```bash
# Verificar qué está usando el puerto
lsof -i :3000
lsof -i :3001

# Detener servicios que usen esos puertos
docker-compose down
```

### Error: "Docker daemon not running"
1. Abrir Docker Desktop
2. Esperar a que inicie completamente
3. Verificar: `docker info`

### Error: "Permission denied"
```bash
# En Linux/Mac, dar permisos de ejecución
chmod +x docker-compose.yml
```

### Error: "Database connection failed"
```bash
# Reiniciar solo la base de datos
docker-compose restart database

# O reiniciar todo
docker-compose down
docker-compose up -d
```

### Error: "Node modules not found"
```bash
# Reconstruir las imágenes
docker-compose down
docker-compose build --no-cache
docker-compose up -d
```

## 🛠️ Comandos Útiles

### Gestión de Contenedores
```bash
# Ver logs en tiempo real
docker-compose logs -f

# Ver logs de un servicio específico
docker-compose logs -f backend
docker-compose logs -f frontend

# Detener todos los servicios
docker-compose down

# Detener y eliminar volúmenes (cuidado: borra la base de datos)
docker-compose down -v

# Reiniciar servicios
docker-compose restart
```

### Base de Datos
```bash
# Ejecutar migraciones
docker-compose exec backend npm run prisma:migrate

# Resetear base de datos
docker-compose exec backend npm run prisma:migrate:reset

# Abrir Prisma Studio
docker-compose exec backend npm run prisma:studio

# Ver datos de ejemplo
docker-compose exec backend npm run db:seed
```

### Desarrollo
```bash
# Entrar al contenedor del backend
docker-compose exec backend sh

# Entrar al contenedor del frontend
docker-compose exec frontend sh

# Ver archivos de logs
docker-compose exec backend cat /app/logs/app.log
```

## 📱 Primeros Pasos en la Aplicación

1. **Abrir la aplicación**: http://localhost:3000
2. **Iniciar sesión** con las credenciales proporcionadas
3. **Explorar el dashboard** para ver las estadísticas
4. **Crear un cliente** desde la sección "Clientes"
5. **Crear un procedimiento** desde la sección "Procedimientos"
6. **Explorar la documentación API**: http://localhost:3001/api

## 🔄 Actualizar el Proyecto

```bash
# Detener servicios
docker-compose down

# Obtener cambios del repositorio
git pull origin main

# Reconstruir y ejecutar
docker-compose up --build -d

# Actualizar base de datos si hay cambios
docker-compose exec backend npm run prisma:migrate
```

## 📊 Estructura de la Base de Datos

### Tablas Principales

#### Users
- Gestión de usuarios del sistema
- Roles: ADMIN, USER, MANAGER
- Autenticación con contraseñas encriptadas

#### Clients
- Información completa de clientes
- RFC único por cliente
- Relación con usuarios (cada usuario gestiona sus clientes)

#### Procedures
- Trámites y procedimientos
- Estados: PENDING, IN_PROGRESS, COMPLETED, CANCELLED, ON_HOLD
- Prioridades: LOW, MEDIUM, HIGH, URGENT
- Tipos específicos de CONAGUA

## 🔧 Comandos Útiles

### Desarrollo Local
```bash
# Backend
cd backend
npm install
npm run start:dev

# Frontend
cd frontend
npm install
npm run dev
```

### Docker
```bash
# Ver logs
docker-compose logs -f

# Reiniciar servicios
docker-compose restart

# Detener servicios
docker-compose down

# Limpiar volúmenes
docker-compose down -v
```

### Base de Datos
```bash
# Migraciones
docker-compose exec backend npm run prisma:migrate

# Reset de base de datos
docker-compose exec backend npm run prisma:migrate:reset

# Abrir Prisma Studio
docker-compose exec backend npm run prisma:studio
```

## 📝 API Endpoints

### Autenticación
- `POST /auth/login` - Iniciar sesión
- `GET /auth/profile` - Obtener perfil del usuario

### Usuarios
- `GET /users` - Listar usuarios
- `POST /users` - Crear usuario
- `GET /users/:id` - Obtener usuario
- `PATCH /users/:id` - Actualizar usuario
- `DELETE /users/:id` - Eliminar usuario

### Clientes
- `GET /clients` - Listar clientes del usuario
- `POST /clients` - Crear cliente
- `GET /clients/:id` - Obtener cliente
- `PATCH /clients/:id` - Actualizar cliente
- `DELETE /clients/:id` - Eliminar cliente

### Procedimientos
- `GET /procedures` - Listar procedimientos
- `POST /procedures` - Crear procedimiento
- `GET /procedures/:id` - Obtener procedimiento
- `PATCH /procedures/:id` - Actualizar procedimiento
- `DELETE /procedures/:id` - Eliminar procedimiento
- `GET /procedures/dashboard` - Estadísticas del dashboard

## 🎨 Características de la UI

- **Diseño Responsive**: Adaptable a móviles, tablets y desktop
- **Tema CONAGUA**: Colores corporativos y branding
- **Componentes Reutilizables**: Sistema de componentes modular
- **Navegación Intuitiva**: Sidebar con navegación clara
- **Feedback Visual**: Notificaciones y estados de carga
- **Accesibilidad**: Cumple estándares de accesibilidad web

## 🔒 Seguridad

- **Autenticación JWT**: Tokens seguros con expiración
- **Encriptación de Contraseñas**: bcrypt con salt
- **Validación de Datos**: Validación tanto en frontend como backend
- **CORS Configurado**: Restricciones de origen
- **Sanitización de Inputs**: Prevención de inyecciones

## 🚀 Despliegue

### Producción
```bash
# Construir imágenes de producción
docker-compose -f docker-compose.prod.yml up --build

# Configurar variables de entorno de producción
# - Cambiar JWT_SECRET
# - Configurar DATABASE_URL
# - Configurar CORS origins
```

### Variables de Entorno Importantes
```env
# Backend
DATABASE_URL=file:/app/database/crm_conagua.db
JWT_SECRET=your-super-secret-jwt-key-change-in-production
NODE_ENV=production

# Frontend
NEXT_PUBLIC_API_URL=http://localhost:3001
```

## 🤝 Contribución

1. Fork el proyecto
2. Crear una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 📞 Soporte

Para soporte técnico o preguntas sobre el proyecto, contactar al equipo de desarrollo.

---

**Desarrollado para CONAGUA** 🌊

