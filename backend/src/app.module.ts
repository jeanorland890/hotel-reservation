import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ClientsModule } from './clients/clients.module.js';
import { ChambresModule } from './chambres/chambres.module.js';
import { ReservationsModule } from './reservations/reservations.module.js';
import { PaiementsModule } from './paiements/paiements.module.js';
import { Client } from './clients/entities/client.entity.js';
import { Chambre } from './chambres/entities/chambre.entity.js';
import { Reservation } from './reservations/entities/reservation.entity.js';
import { Paiement } from './paiements/entities/paiement.entity.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'better-sqlite3',
      database: process.env.DB_PATH || 'hotel.sqlite',
      entities: [Client, Chambre, Reservation, Paiement],
      synchronize: true,
    }),
    ClientsModule,
    ChambresModule,
    ReservationsModule,
    PaiementsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
