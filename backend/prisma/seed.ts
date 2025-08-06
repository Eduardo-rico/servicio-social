import { PrismaClient, UserRole } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed de la base de datos...');

  // Crear usuario administrador
  const adminPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@conagua.gob.mx' },
    update: {},
    create: {
      email: 'admin@conagua.gob.mx',
      username: 'admin',
      password: adminPassword,
      firstName: 'Administrador',
      lastName: 'CONAGUA',
      role: UserRole.ADMIN,
    },
  });

  // Crear usuario de ejemplo
  const userPassword = await bcrypt.hash('user123', 10);
  const user = await prisma.user.upsert({
    where: { email: 'usuario@conagua.gob.mx' },
    update: {},
    create: {
      email: 'usuario@conagua.gob.mx',
      username: 'usuario',
      password: userPassword,
      firstName: 'Usuario',
      lastName: 'Ejemplo',
      role: UserRole.USER,
    },
  });

  // Crear cliente de ejemplo
  const client = await prisma.client.upsert({
    where: { rfc: 'XAXX010101000' },
    update: {},
    create: {
      rfc: 'XAXX010101000',
      businessName: 'Empresa Ejemplo S.A. de C.V.',
      contactName: 'Juan Pérez',
      email: 'contacto@empresa.com',
      phone: '555-123-4567',
      address: 'Av. Reforma 123',
      city: 'Ciudad de México',
      state: 'CDMX',
      zipCode: '06000',
      userId: user.id,
    },
  });

  // Crear procedimientos de ejemplo
  await prisma.procedure.createMany({
    data: [
      {
        title: 'Solicitud de permiso de descarga',
        description: 'Solicitud de permiso para descarga de aguas residuales',
        status: 'PENDING',
        priority: 'MEDIUM',
        type: 'WATER_PERMIT',
        dueDate: new Date('2024-12-31'),
        notes: 'Documentación pendiente de revisión',
        userId: user.id,
        clientId: client.id,
      },
      {
        title: 'Inspección de instalaciones',
        description: 'Inspección programada de las instalaciones de tratamiento',
        status: 'IN_PROGRESS',
        priority: 'HIGH',
        type: 'INSPECTION',
        dueDate: new Date('2024-11-15'),
        notes: 'Agendar visita técnica',
        userId: user.id,
        clientId: client.id,
      },
      {
        title: 'Evaluación de impacto ambiental',
        description: 'Evaluación de impacto ambiental del proyecto',
        status: 'COMPLETED',
        priority: 'URGENT',
        type: 'ENVIRONMENTAL_IMPACT',
        completedAt: new Date('2024-10-01'),
        notes: 'Evaluación aprobada con condiciones',
        userId: user.id,
        clientId: client.id,
      },
    ],
    skipDuplicates: true,
  });

  console.log('✅ Seed completado exitosamente!');
  console.log('👤 Usuario admin creado: admin@conagua.gob.mx / admin123');
  console.log('👤 Usuario de ejemplo creado: usuario@conagua.gob.mx / user123');
}

main()
  .catch((e) => {
    console.error('❌ Error durante el seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  }); 