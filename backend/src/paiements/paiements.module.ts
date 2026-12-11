import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PaiementsService } from './paiements.service.js';
import { PaiementsController } from './paiements.controller.js';
import { Paiement } from './entities/paiement.entity.js';
import { Reservation } from '../reservations/entities/reservation.entity.js';
import { Chambre } from '../chambres/entities/chambre.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Paiement, Reservation, Chambre])],
  controllers: [PaiementsController],
  providers: [PaiementsService],
  exports: [TypeOrmModule],
})
export class PaiementsModule {}