import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Atleta } from './entities/atleta.entity';
import { CreateAtletaDto } from './dto/create-atleta.dto';
import { UpdateAtletaDto } from './dto/update-atleta.dto';
import { Ciudad } from '../ciudad/entities/ciudad.entity';

@Injectable()
export class AtletaService {
  constructor(
    @InjectRepository(Atleta)
    private readonly atletaRepository: Repository<Atleta>,

    @InjectRepository(Ciudad)
    private readonly ciudadRepository: Repository<Ciudad>,
  ) {}

  async create(createAtletaDto: CreateAtletaDto): Promise<Atleta> {
    const existing = await this.atletaRepository.findOne({ where: { dni: createAtletaDto.dni } });
    if (existing) {
      throw new BadRequestException('Ya existe un atleta con ese DNI');
    }

    const ciudad = await this.ciudadRepository.findOne({ where: { id: createAtletaDto.ciudadId } });
    if (!ciudad) {
      throw new NotFoundException('Ciudad no encontrada');
    }

    const atleta = this.atletaRepository.create({
      ...createAtletaDto,
      ciudad,
    });

    return this.atletaRepository.save(atleta);
  }

  async findAll(): Promise<any[]> {
    const atletas = await this.atletaRepository.find({ relations: ['ciudad'] });
    return atletas.map((a) => ({
      id: a.id,
      nombre: a.nombre,
      dni: a.dni,
      tiempo: a.tiempo,
      posicion: a.posicion,
      ciudad: a.ciudad.nombre,
    }));
  }

  async findOne(id: number): Promise<Atleta> {
    const atleta = await this.atletaRepository.findOne({ where: { id }, relations: ['ciudad'] });
    if (!atleta) {
      throw new NotFoundException(`Atleta con ID ${id} no encontrado`);
    }
    return atleta;
  }

  async update(id: number, updateAtletaDto: UpdateAtletaDto): Promise<Atleta> {
    const atleta = await this.atletaRepository.findOne({ where: { id } });
    if (!atleta) {
      throw new NotFoundException(`Atleta con ID ${id} no encontrado`);
    }

    if (updateAtletaDto.ciudadId) {
      const ciudad = await this.ciudadRepository.findOne({ where: { id: updateAtletaDto.ciudadId } });
      if (!ciudad) {
        throw new NotFoundException('Ciudad no encontrada');
      }
      atleta.ciudad = ciudad;
    }

    Object.assign(atleta, updateAtletaDto);
    return this.atletaRepository.save(atleta);
  }

  async remove(id: number): Promise<void> {
    const result = await this.atletaRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Atleta con ID ${id} no encontrado`);
    }
  }
}