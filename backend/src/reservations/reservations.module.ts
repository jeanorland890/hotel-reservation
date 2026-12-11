import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReservationsService } from './reservations.service.js';
import { ReservationsController } from './reservations.controller.js';
import { Reservation } from './entities/reservation.entity.js';
import { Chambre } from '../chambres/entities/chambre.entity.js';
import { Client } from '../clients/entities/client.entity.js';
import { Paiement } from '../paiements/entities/paiement.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Reservation, Chambre, Client, Paiement])],
  controllers: [ReservationsController],
  providers: [ReservationsService],
  exports: [TypeOrmModule],
})
export class ReservationsModule {}