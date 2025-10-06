import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Ciudad } from './entities/ciudad.entity';
import { CreateCiudadDto } from './dto/create-ciudad.dto';
import { UpdateCiudadDto } from './dto/update-ciudad.dto';

@Injectable()
export class CiudadService {
  constructor(
    @InjectRepository(Ciudad)
    private readonly ciudadRepository: Repository<Ciudad>,
  ) {}

  async create(createCiudadDto: CreateCiudadDto): Promise<Ciudad> {
    const ciudad = this.ciudadRepository.create(createCiudadDto);
    return await this.ciudadRepository.save(ciudad);
  }

  async findAll(): Promise<Ciudad[]> {
    return await this.ciudadRepository.find();
  }

  async findOne(id: number): Promise<Ciudad | null> {
    return await this.ciudadRepository.findOneBy({ id });
  }

  async update(id: number, updateCiudadDto: UpdateCiudadDto): Promise<Ciudad | null> {
    await this.ciudadRepository.update(id, updateCiudadDto);
    return await this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.ciudadRepository.delete(id);
    return;
  }
}
