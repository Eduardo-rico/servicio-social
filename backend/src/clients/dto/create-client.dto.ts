import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsEmail, IsOptional } from 'class-validator';

export class CreateClientDto {
  @ApiProperty({ example: 'XAXX010101000' })
  @IsString()
  @IsNotEmpty()
  rfc: string;

  @ApiProperty({ example: 'Empresa Ejemplo S.A. de C.V.' })
  @IsString()
  @IsNotEmpty()
  businessName: string;

  @ApiProperty({ example: 'Juan Pérez' })
  @IsString()
  @IsNotEmpty()
  contactName: string;

  @ApiProperty({ example: 'contacto@empresa.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: '555-123-4567' })
  @IsString()
  @IsNotEmpty()
  phone: string;

  @ApiProperty({ example: 'Av. Reforma 123' })
  @IsString()
  @IsNotEmpty()
  address: string;

  @ApiProperty({ example: 'Ciudad de México' })
  @IsString()
  @IsNotEmpty()
  city: string;

  @ApiProperty({ example: 'CDMX' })
  @IsString()
  @IsNotEmpty()
  state: string;

  @ApiProperty({ example: '06000' })
  @IsString()
  @IsNotEmpty()
  zipCode: string;
} 