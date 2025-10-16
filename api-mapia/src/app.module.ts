import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    // Configuración de TypeORM
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5433,
      username: 'bokiron',
      password: '1234',
      database: 'mydatabase',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],//direccion para buscar las entidades
      synchronize: true, // ⚠️ Solo en desarrollo! Crea tablas automáticamente
      logging: true, // Ver las queries SQL en consola
    }),
    UsersModule,
  ],
})
export class AppModule {}