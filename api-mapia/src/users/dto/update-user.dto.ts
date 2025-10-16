import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';

// PartialType hace que todos los campos del CreateUserDto sean opcionales
export class UpdateUserDto extends PartialType(CreateUserDto) {}