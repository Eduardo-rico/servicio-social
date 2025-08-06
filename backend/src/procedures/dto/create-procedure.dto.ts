import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsEnum, IsOptional, IsDateString, IsNumber } from 'class-validator';
import { ProcedureStatus, Priority, ProcedureType } from '@prisma/client';

export class CreateProcedureDto {
  @ApiProperty({ example: 'Solicitud de permiso de descarga' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ example: 'Solicitud de permiso para descarga de aguas residuales', required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ enum: ProcedureStatus, example: ProcedureStatus.PENDING })
  @IsEnum(ProcedureStatus)
  @IsOptional()
  status?: ProcedureStatus;

  @ApiProperty({ enum: Priority, example: Priority.MEDIUM })
  @IsEnum(Priority)
  @IsOptional()
  priority?: Priority;

  @ApiProperty({ enum: ProcedureType, example: ProcedureType.WATER_PERMIT })
  @IsEnum(ProcedureType)
  type: ProcedureType;

  @ApiProperty({ example: '2024-12-31T23:59:59.000Z', required: false })
  @IsDateString()
  @IsOptional()
  dueDate?: string;

  @ApiProperty({ example: 'Notas adicionales sobre el procedimiento', required: false })
  @IsString()
  @IsOptional()
  notes?: string;

  @ApiProperty({ example: 1 })
  @IsNumber()
  clientId: number;
} 