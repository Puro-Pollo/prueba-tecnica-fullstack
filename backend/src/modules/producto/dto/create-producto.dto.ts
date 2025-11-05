import { IsString, IsNumber, Min, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * DTO para la creación de productos
 * Define la estructura y validación de datos para crear un producto
 */
export class CreateProductoDto {
  @ApiProperty({
    description: 'Nombre del producto',
    example: 'Laptop Gaming',
    minLength: 1,
    maxLength: 100
  })
  @IsString()
  @Length(1, 100, { message: 'El nombre debe tener entre 1 y 100 caracteres' })
  nombre: string;

  @ApiProperty({
    description: 'Descripción del producto',
    example: 'Laptop para gaming con tarjeta gráfica dedicada',
    minLength: 1,
    maxLength: 255
  })
  @IsString()
  @Length(1, 255, { message: 'La descripción debe tener entre 1 y 255 caracteres' })
  descripcion: string;

  @ApiProperty({
    description: 'Precio del producto',
    example: 1299.99,
    minimum: 0
  })
  @IsNumber()
  @Min(0, { message: 'El precio debe ser mayor o igual a 0' })
  precio: number;
}