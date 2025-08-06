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

- Docker y Docker Compose
- Node.js 18+ (para desarrollo local)
- npm o yarn

## 🚀 Instalación y Configuración

### 1. Clonar el repositorio
```bash
git clone <repository-url>
cd crm-conagua
```

### 2. Configurar variables de entorno
```bash
# Crear archivo .env en el directorio raíz
cp .env.example .env
```

### 3. Ejecutar con Docker Compose
```bash
# Construir y ejecutar todos los servicios
docker-compose up --build

# O ejecutar en segundo plano
docker-compose up -d --build
```

### 4. Inicializar la base de datos
```bash
# Ejecutar migraciones
docker-compose exec backend npm run prisma:migrate

# Generar cliente Prisma
docker-compose exec backend npm run prisma:generate

# Poblar datos de ejemplo
docker-compose exec backend npm run db:seed
```

## 🌐 Acceso a la Aplicación

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **Documentación API**: http://localhost:3001/api
- **Prisma Studio**: http://localhost:5555 (opcional)

## 👤 Credenciales de Prueba

### Usuario Administrador
- **Usuario**: admin
- **Contraseña**: admin123
- **Email**: admin@conagua.gob.mx

### Usuario Regular
- **Usuario**: usuario
- **Contraseña**: user123
- **Email**: usuario@conagua.gob.mx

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

