import { IsEnum, IsOptional, IsString } from 'class-validator';
import { StatutClient } from '../../common/enums.js';

export class CreateClientDto {
  @IsString()
  nom_complet: string;

  @IsOptional()
  @IsString()
  email?: string;

  @IsOptional()
  @IsString()
  telephone?: string;

  @IsOptional()
  @IsString()
  adresse?: string;

  @IsOptional()
  @IsString()
  nationalite?: string;

  @IsOptional()
  @IsEnum(StatutClient)
  statut?: StatutClient;
}