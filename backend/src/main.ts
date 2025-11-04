import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app/app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Habilitar CORS para el frontend
  app.enableCors({
    origin: 'http://localhost:3000', // Puerto de Next.js
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  // Habilitar validación global para todos los DTOs
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true, // Remueve propiedades no definidas en los DTOs
    forbidNonWhitelisted: true, // Lanza error si hay propiedades no definidas
    transform: true, // Transforma los datos a los tipos especificados en los DTOs
  }));
  
  // Configurar Swagger para documentación automática de la API
  const config = new DocumentBuilder()
    .setTitle('API de Gestión de Productos')
    .setDescription('Sistema completo para administrar productos - Prueba Técnica')
    .setVersion('1.0')
    .addTag('productos', 'Operaciones CRUD para productos')
    .build();
  
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document); // Documentación en http://localhost:3001/api
  
  await app.listen(3001);
  console.log('🚀 Backend ejecutándose en http://localhost:3001');
  console.log('📚 Documentación de la API en http://localhost:3001/api');
}

bootstrap();