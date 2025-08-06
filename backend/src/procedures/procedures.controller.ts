import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { ProceduresService } from './procedures.service';
import { CreateProcedureDto } from './dto/create-procedure.dto';
import { UpdateProcedureDto } from './dto/update-procedure.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('procedures')
@Controller('procedures')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class ProceduresController {
  constructor(private readonly proceduresService: ProceduresService) {}

  @Post()
  @ApiOperation({ summary: 'Crear nuevo procedimiento' })
  @ApiResponse({ status: 201, description: 'Procedimiento creado exitosamente' })
  create(@Body() createProcedureDto: CreateProcedureDto, @Request() req) {
    return this.proceduresService.create(createProcedureDto, req.user.id);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todos los procedimientos del usuario' })
  @ApiResponse({ status: 200, description: 'Lista de procedimientos' })
  @ApiQuery({ name: 'status', required: false, enum: ['PENDING', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED', 'ON_HOLD'] })
  @ApiQuery({ name: 'priority', required: false, enum: ['LOW', 'MEDIUM', 'HIGH', 'URGENT'] })
  @ApiQuery({ name: 'type', required: false, enum: ['WATER_PERMIT', 'SEWAGE_PERMIT', 'CONSTRUCTION_PERMIT', 'ENVIRONMENTAL_IMPACT', 'WATER_QUALITY', 'INSPECTION', 'COMPLIANCE', 'OTHER'] })
  @ApiQuery({ name: 'clientId', required: false, type: Number })
  findAll(@Request() req, @Query() query: any) {
    return this.proceduresService.findAll(req.user.id, query);
  }

  @Get('dashboard')
  @ApiOperation({ summary: 'Obtener estadísticas del dashboard' })
  @ApiResponse({ status: 200, description: 'Estadísticas del dashboard' })
  getDashboardStats(@Request() req) {
    return this.proceduresService.getDashboardStats(req.user.id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener procedimiento por ID' })
  @ApiResponse({ status: 200, description: 'Procedimiento encontrado' })
  @ApiResponse({ status: 404, description: 'Procedimiento no encontrado' })
  findOne(@Param('id') id: string, @Request() req) {
    return this.proceduresService.findOne(+id, req.user.id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar procedimiento' })
  @ApiResponse({ status: 200, description: 'Procedimiento actualizado' })
  update(@Param('id') id: string, @Body() updateProcedureDto: UpdateProcedureDto, @Request() req) {
    return this.proceduresService.update(+id, updateProcedureDto, req.user.id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar procedimiento' })
  @ApiResponse({ status: 200, description: 'Procedimiento eliminado' })
  remove(@Param('id') id: string, @Request() req) {
    return this.proceduresService.remove(+id, req.user.id);
  }
} 