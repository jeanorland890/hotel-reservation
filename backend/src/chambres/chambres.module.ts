import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ChambresService } from './chambres.service.js';
import { ChambresController } from './chambres.controller.js';
import { Chambre } from './entities/chambre.entity.js';
import { Reservation } from '../reservations/entities/reservation.entity.js';
import { Paiement } from '../paiements/entities/paiement.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Chambre, Reservation, Paiement])],
  controllers: [ChambresController],
  providers: [ChambresService],
  exports: [TypeOrmModule],
})
export class ChambresModule {}