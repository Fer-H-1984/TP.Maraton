import { IsInt, IsNotEmpty, IsString, Min } from 'class-validator';

export class CreateAtletaDto {
  @IsInt()
  @Min(1)
  dni: number;

  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsString()
  @IsNotEmpty()
  tiempo: string; // Ej: "2h 07m 30s"

  @IsInt()
  @Min(1)
  posicion: number;

  @IsInt()
  ciudadId: number;
}