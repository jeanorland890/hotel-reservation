import { Type } from 'class-transformer';
import { IsEnum, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { ModePaiement, StatutPaiement } from '../../common/enums.js';

export class CreatePaiementDto {
  @Type(() => Number)
  @IsNumber()
  id_reservation: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  montant?: number;

  @IsOptional()
  @IsEnum(ModePaiement)
  mode?: ModePaiement;

  @IsOptional()
  @IsString()
  reference?: string;

  @IsOptional()
  @IsEnum(StatutPaiement)
  statut?: StatutPaiement;
}
