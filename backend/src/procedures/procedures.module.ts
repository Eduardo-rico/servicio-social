import { Module } from '@nestjs/common';
import { ProceduresService } from './procedures.service';
import { ProceduresController } from './procedures.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  providers: [ProceduresService],
  controllers: [ProceduresController],
  exports: [ProceduresService],
})
export class ProceduresModule {} 