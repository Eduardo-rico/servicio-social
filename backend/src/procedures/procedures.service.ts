import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProcedureDto } from './dto/create-procedure.dto';
import { UpdateProcedureDto } from './dto/update-procedure.dto';

@Injectable()
export class ProceduresService {
  constructor(private prisma: PrismaService) {}

  async create(createProcedureDto: CreateProcedureDto, userId: number) {
    // Verificar que el cliente pertenece al usuario
    const client = await this.prisma.client.findFirst({
      where: { id: createProcedureDto.clientId, userId },
    });

    if (!client) {
      throw new NotFoundException('Cliente no encontrado');
    }

    return this.prisma.procedure.create({
      data: {
        ...createProcedureDto,
        userId,
      },
      include: {
        client: {
          select: {
            id: true,
            businessName: true,
            rfc: true,
          },
        },
      },
    });
  }

  async findAll(userId: number, filters?: any) {
    const where: any = { userId };

    if (filters?.status) {
      where.status = filters.status;
    }

    if (filters?.priority) {
      where.priority = filters.priority;
    }

    if (filters?.type) {
      where.type = filters.type;
    }

    if (filters?.clientId) {
      where.clientId = filters.clientId;
    }

    return this.prisma.procedure.findMany({
      where,
      include: {
        client: {
          select: {
            id: true,
            businessName: true,
            rfc: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: number, userId: number) {
    const procedure = await this.prisma.procedure.findFirst({
      where: { id, userId },
      include: {
        client: {
          select: {
            id: true,
            businessName: true,
            rfc: true,
            contactName: true,
            email: true,
            phone: true,
          },
        },
      },
    });

    if (!procedure) {
      throw new NotFoundException('Procedimiento no encontrado');
    }

    return procedure;
  }

  async update(id: number, updateProcedureDto: UpdateProcedureDto, userId: number) {
    await this.findOne(id, userId);

    const data: any = { ...updateProcedureDto };

    // Si se marca como completado, agregar fecha de completado
    if (updateProcedureDto.status === 'COMPLETED' && !data.completedAt) {
      data.completedAt = new Date();
    }

    return this.prisma.procedure.update({
      where: { id },
      data,
      include: {
        client: {
          select: {
            id: true,
            businessName: true,
            rfc: true,
          },
        },
      },
    });
  }

  async remove(id: number, userId: number) {
    await this.findOne(id, userId);
    return this.prisma.procedure.delete({
      where: { id },
    });
  }

  async getDashboardStats(userId: number) {
    const totalProcedures = await this.prisma.procedure.count({
      where: { userId },
    });

    const pendingProcedures = await this.prisma.procedure.count({
      where: { userId, status: 'PENDING' },
    });

    const inProgressProcedures = await this.prisma.procedure.count({
      where: { userId, status: 'IN_PROGRESS' },
    });

    const completedProcedures = await this.prisma.procedure.count({
      where: { userId, status: 'COMPLETED' },
    });

    const urgentProcedures = await this.prisma.procedure.count({
      where: { userId, priority: 'URGENT' },
    });

    const totalClients = await this.prisma.client.count({
      where: { userId },
    });

    return {
      totalProcedures,
      pendingProcedures,
      inProgressProcedures,
      completedProcedures,
      urgentProcedures,
      totalClients,
    };
  }
} 