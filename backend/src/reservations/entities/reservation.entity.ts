import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import type { Relation } from 'typeorm';
import { StatutReservation } from '../../common/enums.js';
import type { Client } from '../../clients/entities/client.entity.js';
import type { Chambre } from '../../chambres/entities/chambre.entity.js';
import type { Paiement } from '../../paiements/entities/paiement.entity.js';

@Entity('reservations')
export class Reservation {
  @PrimaryGeneratedColumn()
  id_reservation: number;

  @Column()
  id_client: number;

  @Column()
  id_chambre: number;

  @Column({ type: 'text' })
  date_arrivee: string;

  @Column({ type: 'text' })
  date_depart: string;

  @Column({ type: 'real' })
  montant: number;

  @Column({
    type: 'text',
    default: StatutReservation.EN_ATTENTE,
  })
  statut: StatutReservation;

  @CreateDateColumn()
  created_at: Date;

  @ManyToOne('Client', 'reservations', {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'id_client' })
  client: Relation<Client>;

  @ManyToOne('Chambre', 'reservations', {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'id_chambre' })
  chambre: Relation<Chambre>;

  @OneToMany('Paiement', 'reservation')
  paiements: Relation<Paiement>[];
}