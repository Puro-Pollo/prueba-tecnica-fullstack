import { IsString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * DTO para eliminar un producto
 * Define la validación para la eliminación de un producto por ID
 */
export class DeleteProductoDto {
  @ApiProperty({
    description: 'ID del producto a eliminar',
    example: '1'
  })
  @IsString({ message: 'El ID debe ser una cadena de texto' })
  @IsNotEmpty({ message: 'El ID no puede estar vacío' })
  id: string;
}