import { Type } from 'class-transformer';
import { IsEnum, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { ModePaiement, StatutReservation } from '../../common/enums.js';

export class CreateReservationDto {
  @Type(() => Number)
  @IsNumber()
  id_client: number;

  @Type(() => Number)
  @IsNumber()
  id_chambre: number;

  @IsString()
  date_arrivee: string;

  @IsString()
  date_depart: string;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  montant?: number;

  @IsOptional()
  @IsEnum(StatutReservation)
  statut?: StatutReservation;

  @IsOptional()
  @IsEnum(ModePaiement)
  mode_paiement?: ModePaiement;

  @IsOptional()
  @IsString()
  reference_paiement?: string;
}
