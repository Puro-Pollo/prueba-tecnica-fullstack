import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductoModule } from '../modules/producto/producto.module';
import { ProductoEntity } from '../database/entities/producto.entity';

@Module({
  imports: [
    // CONFIGURACIÓN DE LA BASE DE DATOS SQLite
    TypeOrmModule.forRoot({
      type: 'sqlite',           // Tipo de base de datos
      database: 'database.sqlite', // Archivo de la base de datos
      entities: [ProductoEntity],  // Entidades registradas
      synchronize: true,        // Sincronizar esquema automáticamente (solo desarrollo)
    }),
    // MÓDULO DE PRODUCTOS
    ProductoModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}