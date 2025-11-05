import { IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * DTO para obtener todos los productos con filtro opcional
 * Define los parámetros para la búsqueda de productos
 */
export class FindAllProductoDto {
  @ApiProperty({
    description: 'Término de búsqueda para filtrar productos por nombre o descripción',
    example: 'laptop',
    required: false
  })
  @IsOptional()
  @IsString({ message: 'El término de búsqueda debe ser una cadena de texto' })
  search?: string;
}