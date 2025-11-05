import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { ProductoService } from './producto.service';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { FindAllProductoDto } from './dto/find-all-producto.dto';
import { ProductoEntity } from '../../database/entities/producto.entity';

@Controller('productos')
export class ProductoController {
  constructor(private readonly productoService: ProductoService) {}

  /**
   * ENDPOINT: CREAR PRODUCTO
   * POST /productos
   * Crea un nuevo producto en el sistema
   */
  @Post()
  create(@Body() createProductoDto: CreateProductoDto): Promise<ProductoEntity> {
    return this.productoService.create(createProductoDto);
  }

  /**
   * ENDPOINT: LISTAR PRODUCTOS
   * GET /productos
   * Obtiene todos los productos con filtro de búsqueda opcional
   */
  @Get()
  findAll(@Query() findAllProductoDto: FindAllProductoDto): Promise<ProductoEntity[]> {
    return this.productoService.findAll(findAllProductoDto);
  }

  /**
   * ENDPOINT: OBTENER PRODUCTO POR ID
   * GET /productos/:id
   * Obtiene un producto específico por su ID
   */
  @Get(':id')
  findOne(@Param('id') id: string): Promise<ProductoEntity> {
    // Convertir el parámetro string a number
    return this.productoService.findOne(parseInt(id, 10));
  }

  /**
   * ENDPOINT: ACTUALIZAR PRODUCTO
   * PATCH /productos/:id
   * Actualiza parcialmente un producto existente
   */
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateProductoDto: UpdateProductoDto,
  ): Promise<ProductoEntity> {
    // Convertir el parámetro string a number
    return this.productoService.update(parseInt(id, 10), updateProductoDto);
  }

  /**
   * ENDPOINT: ELIMINAR PRODUCTO
   * DELETE /productos/:id
   * Elimina permanentemente un producto del sistema
   */
  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    // Convertir el parámetro string a number
    return this.productoService.remove(parseInt(id, 10));
  }
}