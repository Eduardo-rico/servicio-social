import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';

@Injectable()
export class ClientsService {
  constructor(private prisma: PrismaService) {}

  async create(createClientDto: CreateClientDto, userId: number) {
    const existingClient = await this.prisma.client.findUnique({
      where: { rfc: createClientDto.rfc },
    });

    if (existingClient) {
      throw new ConflictException('Cliente con este RFC ya existe');
    }

    return this.prisma.client.create({
      data: {
        ...createClientDto,
        userId,
      },
    });
  }

  async findAll(userId: number) {
    return this.prisma.client.findMany({
      where: { userId },
      include: {
        procedures: {
          select: {
            id: true,
            title: true,
            status: true,
            priority: true,
            type: true,
            dueDate: true,
          },
        },
      },
    });
  }

  async findOne(id: number, userId: number) {
    const client = await this.prisma.client.findFirst({
      where: { id, userId },
      include: {
        procedures: {
          select: {
            id: true,
            title: true,
            status: true,
            priority: true,
            type: true,
            dueDate: true,
            createdAt: true,
          },
        },
      },
    });

    if (!client) {
      throw new NotFoundException('Cliente no encontrado');
    }

    return client;
  }

  async update(id: number, updateClientDto: UpdateClientDto, userId: number) {
    await this.findOne(id, userId);

    return this.prisma.client.update({
      where: { id },
      data: updateClientDto,
    });
  }

  async remove(id: number, userId: number) {
    await this.findOne(id, userId);
    return this.prisma.client.delete({
      where: { id },
    });
  }
} 