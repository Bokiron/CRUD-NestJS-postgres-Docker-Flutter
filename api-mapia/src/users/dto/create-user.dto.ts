import {
  IsString,
  IsEmail,
  IsInt,
  IsBoolean,
  IsOptional,
  MinLength,
  Min,
  Max,
} from 'class-validator';//class validator, valida los datos automaticamente

export class CreateUserDto {
  @IsString()
  @MinLength(3, { message: 'El nombre debe tener al menos 3 caracteres' })
  name: string;

  @IsEmail({}, { message: 'Debe ser un email válido' })
  email: string;

  @IsInt({ message: 'La edad debe ser un número entero' })
  @Min(1, { message: 'La edad debe ser mayor a 0' })
  @Max(120, { message: 'La edad debe ser menor a 120' })
  age: number;

  @IsBoolean()
  @IsOptional() // Este campo es opcional
  isActive?: boolean;
}