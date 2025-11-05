import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('producto')
export class ProductoEntity {
  /**
   * ID ÚNICO DEL PRODUCTO
   * Llave primaria autogenerada como NÚMERO
   */
  @PrimaryGeneratedColumn()
  id: number;

  /**
   * NOMBRE DEL PRODUCTO
   * Campo requerido con longitud máxima de 100 caracteres
   */
  @Column('varchar', {
    length: 100,
  })
  nombre: string;

  /**
   * DESCRIPCIÓN DEL PRODUCTO
   * Campo requerido con longitud máxima de 255 caracteres
   */
  @Column('varchar', {
    length: 255,
  })
  descripcion: string;

  /**
   * PRECIO DEL PRODUCTO
   * Valor decimal con precisión de 10 dígitos y 2 decimales
   * Formato: 99999999.99
   */
  @Column('decimal', {
    precision: 10,  // 10 dígitos en total
    scale: 2,       // 2 decimales
  })
  precio: number;
}