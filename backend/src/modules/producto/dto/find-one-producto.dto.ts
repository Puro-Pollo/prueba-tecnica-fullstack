import { IsNumber, IsPositive } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * DTO para obtener un producto por ID
 * Define la validación para la búsqueda de un producto específico
 */
export class FindOneProductoDto {
  @ApiProperty({
    description: 'ID del producto a buscar',
    example: 1,
    minimum: 1
  })
  @IsNumber({}, { message: 'El ID debe ser un número' })
  @IsPositive({ message: 'El ID debe ser un número positivo' })
  id: number;
}