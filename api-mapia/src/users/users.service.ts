import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';//Inyecta el repositorio de TypeORM para la entidad User
import { Repository } from 'typeorm';//Proporciona métodos como find(), save(), delete(), etc.
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  // CREATE - Crear un nuevo usuario
  async create(createUserDto: CreateUserDto): Promise<User> {
    try {
      // Crear instancia de usuario
      const user = this.userRepository.create(createUserDto);
      // Guardar en la BD
      return await this.userRepository.save(user);
    } catch (error) {
      // Si el email ya existe (error de unique constraint)
      if (error.code === '23505') {
        throw new BadRequestException('El email ya está registrado');
      }
      throw error;
    }
  }

  // READ - Obtener todos los usuarios
  async findAll(): Promise<User[]> {
    return await this.userRepository.find({
      order: { createdAt: 'DESC' }, // Ordenar por fecha de creación
    });
  }

  // READ - Obtener un usuario por ID
  async findOne(id: string): Promise<User> {
    const user = await this.userRepository.findOne({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException(`Usuario con ID ${id} no encontrado`);
    }

    return user;
  }

  // UPDATE - Actualizar un usuario
  async update(id: string, updateUserDto: UpdateUserDto): Promise<User> {
    // Verificar que el usuario existe
    const user = await this.findOne(id);

    try {
      // Combinar datos existentes con los nuevos
      Object.assign(user, updateUserDto);
      // Guardar cambios
      return await this.userRepository.save(user);
    } catch (error) {
      if (error.code === '23505') {
        throw new BadRequestException('El email ya está registrado');
      }
      throw error;
    }
  }

  // DELETE - Eliminar un usuario
  async remove(id: string): Promise<void> {
    // Verificar que existe
    await this.findOne(id);
    // Eliminar
    await this.userRepository.delete(id);
  }

  // EXTRA - Buscar usuarios activos
  async findActive(): Promise<User[]> {
    return await this.userRepository.find({
      where: { isActive: true },
    });
  }
}
