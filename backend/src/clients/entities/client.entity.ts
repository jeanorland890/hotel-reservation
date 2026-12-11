import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import type { Relation } from 'typeorm';
import { StatutClient } from '../../common/enums.js';
import type { Reservation } from '../../reservations/entities/reservation.entity.js';

@Entity('clients')
export class Client {
  @PrimaryGeneratedColumn()
  id_client: number;

  @Column()
  nom_complet: string;

  @Column({ nullable: true })
  email: string;

  @Column({ nullable: true })
  telephone: string;

  @Column({ nullable: true })
  adresse: string;

  @Column({ nullable: true })
  nationalite: string;

  @Column({
    type: 'text',
    default: StatutClient.EN_SEJOUR,
  })
  statut: StatutClient;

  @CreateDateColumn()
  created_at: Date;

  @OneToMany('Reservation', 'client')
  reservations: Relation<Reservation>[];
}