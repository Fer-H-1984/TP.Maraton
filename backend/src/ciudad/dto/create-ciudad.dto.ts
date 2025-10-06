import { IsString, IsNotEmpty, Length } from 'class-validator';

export class CreateCiudadDto {
  @IsString()
  @IsNotEmpty()
  @Length(2, 100)
  nombre: string;
}