import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import type { Relation } from 'typeorm';
import { ModePaiement, StatutPaiement } from '../../common/enums.js';
import type { Reservation } from '../../reservations/entities/reservation.entity.js';

@Entity('paiements')
export class Paiement {
  @PrimaryGeneratedColumn()
  id_paiement: number;

  @Column()
  id_reservation: number;

  @Column({ type: 'real' })
  montant: number;

  @Column({
    type: 'text',
    default: ModePaiement.MOBILE_MONEY,
  })
  mode: ModePaiement;

  @Column({ nullable: true })
  reference: string;

  @Column({
    type: 'text',
    default: StatutPaiement.EN_ATTENTE,
  })
  statut: StatutPaiement;

  @CreateDateColumn()
  created_at: Date;

  @ManyToOne('Reservation', 'paiements', {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'id_reservation' })
  reservation: Relation<Reservation>;
}