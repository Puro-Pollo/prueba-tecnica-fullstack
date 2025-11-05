import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { ProductoEntity } from '../../database/entities/producto.entity';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { FindAllProductoDto } from './dto/find-all-producto.dto';

@Injectable()
export class ProductoService {
  constructor(
    @InjectRepository(ProductoEntity)
    private readonly productoRepository: Repository<ProductoEntity>,
  ) {}

  /**
   * CREAR PRODUCTO
   * Crea un nuevo producto en la base de datos
   */
  create(createProductoDto: CreateProductoDto): Promise<ProductoEntity> {
    const producto = this.productoRepository.create(createProductoDto);
    return this.productoRepository.save(producto);
  }

  /**
   * OBTENER TODOS LOS PRODUCTOS
   * Retorna lista de productos con filtro opcional de búsqueda
   */
  findAll(findAllProductoDto?: FindAllProductoDto): Promise<ProductoEntity[]> {
    if (findAllProductoDto?.search) {
      return this.productoRepository.find({
        where: [
          { nombre: Like(`%${findAllProductoDto.search}%`) },
          { descripcion: Like(`%${findAllProductoDto.search}%`) }
        ]
      });
    }
    return this.productoRepository.find();
  }

  /**
   * BUSCAR PRODUCTO POR ID
   * Encuentra un producto específico por su identificador único
   */
  async findOne(id: number): Promise<ProductoEntity> {
    const producto = await this.productoRepository.findOne({ where: { id } });
    
    if (!producto) {
      throw new NotFoundException(`Producto con ID ${id} no encontrado`);
    }
    
    return producto;
  }

  /**
   * ACTUALIZAR PRODUCTO
   * Actualiza parcial o totalmente un producto existente
   */
  async update(id: number, updateProductoDto: UpdateProductoDto): Promise<ProductoEntity> {
    const producto = await this.findOne(id);
    const productoActualizado = this.productoRepository.merge(producto, updateProductoDto);
    return this.productoRepository.save(productoActualizado);
  }

  /**
   * ELIMINAR PRODUCTO
   * Elimina permanentemente un producto de la base de datos
   */
  async remove(id: number): Promise<void> {
    const producto = await this.findOne(id);
    await this.productoRepository.remove(producto);
  }
}