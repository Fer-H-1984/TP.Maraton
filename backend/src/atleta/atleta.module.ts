import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AtletaService } from './atleta.service';
import { AtletaController } from './atleta.controller';
import { Atleta } from './entities/atleta.entity';
import { Ciudad } from '../ciudad/entities/ciudad.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Atleta, Ciudad])],
  controllers: [AtletaController],
  providers: [AtletaService],
})
export class AtletaModule {}