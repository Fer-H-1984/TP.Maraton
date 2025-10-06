import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Atleta } from '../../atleta/entities/atleta.entity';

@Entity()
export class Ciudad {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  nombre: string;

  @OneToMany(() => Atleta, (atleta) => atleta.ciudad)
  atletas: Atleta[];
}
