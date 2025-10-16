import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('users') // Nombre de la tabla en la BD
export class User {
  @PrimaryGeneratedColumn('uuid') // ID autogenerado tipo UUID
  id: string;

  @Column({ type: 'varchar', length: 100 })
  name: string;

  @Column({ type: 'varchar', length: 100, unique: true })
  email: string;

  @Column({ type: 'int' })
  age: number;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @CreateDateColumn({ type: 'timestamp' }) // Se crea automáticamente
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' }) // Se actualiza automáticamente
  updatedAt: Date;
}