import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import type { Relation } from 'typeorm';
import { StatutChambre, TypeChambre } from '../../common/enums.js';
import type { Reservation } from '../../reservations/entities/reservation.entity.js';

@Entity('chambres')
export class Chambre {
  @PrimaryGeneratedColumn()
  id_chambre: number;

  @Column({ unique: true })
  numero_chambre: string;

  @Column({
    type: 'text',
    default: TypeChambre.SIMPLE,
  })
  type: TypeChambre;

  @Column({ type: 'int' })
  capacite: number;

  @Column({ type: 'real' })
  montant_nuit: number;

  @Column({
    type: 'text',
    default: StatutChambre.DISPONIBLE,
  })
  statut: StatutChambre;

  @OneToMany('Reservation', 'chambre')
  reservations: Relation<Reservation>[];
}