import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Ciudad } from '../../ciudad/entities/ciudad.entity';

@Entity()
export class Atleta {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  dni: number;

  @Column()
  nombre: string;

  @Column()
  tiempo: string; // Ej: "2h 07m 30s"

  @Column()
  posicion: number;

  @ManyToOne(() => Ciudad, { eager: true })
  ciudad: Ciudad;
}
