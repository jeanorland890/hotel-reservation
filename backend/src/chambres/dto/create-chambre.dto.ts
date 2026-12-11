import { Type } from 'class-transformer';
import { IsEnum, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { StatutChambre, TypeChambre } from '../../common/enums.js';

export class CreateChambreDto {
  @IsString()
  numero_chambre: string;

  @IsOptional()
  @IsEnum(TypeChambre)
  type?: TypeChambre;

  @Type(() => Number)
  @IsNumber()
  @Min(1)
  capacite: number;

  @Type(() => Number)
  @IsNumber()
  @Min(0)
  montant_nuit: number;

  @IsOptional()
  @IsEnum(StatutChambre)
  statut?: StatutChambre;
}