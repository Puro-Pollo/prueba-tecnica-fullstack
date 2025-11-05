import { IsString, IsNumber, IsOptional, Min, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * DTO para la actualización de productos
 * Todos los campos son opcionales para actualizaciones parciales
 */
export class UpdateProductoDto {
  @ApiProperty({
    description: 'Nombre del producto',
    example: 'Laptop Gaming Pro',
    required: false,
    minLength: 1,
    maxLength: 100
  })
  @IsOptional()
  @IsString()
  @Length(1, 100, { message: 'El nombre debe tener entre 1 y 100 caracteres' })
  nombre?: string;

  @ApiProperty({
    description: 'Descripción del producto',
    example: 'Laptop para gaming profesional con RTX 4080',
    required: false,
    minLength: 1,
    maxLength: 255
  })
  @IsOptional()
  @IsString()
  @Length(1, 255, { message: 'La descripción debe tener entre 1 y 255 caracteres' })
  descripcion?: string;

  @ApiProperty({
    description: 'Precio del producto',
    example: 1599.99,
    required: false,
    minimum: 0
  })
  @IsOptional()
  @IsNumber()
  @Min(0, { message: 'El precio debe ser mayor o igual a 0' })
  precio?: number;

  // NOTA: El id se remueve porque viene en la URL, no en el body
}