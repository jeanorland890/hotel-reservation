import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Paiement } from './entities/paiement.entity.js';
import { Reservation } from '../reservations/entities/reservation.entity.js';
import { Chambre } from '../chambres/entities/chambre.entity.js';
import {
  ModePaiement,
  StatutPaiement,
  StatutReservation,
} from '../common/enums.js';
import {
  assertChambreDisponible,
  expirePendingReservations,
  syncChambreStatut,
} from '../common/reservation-logic.js';
import { CreatePaiementDto } from './dto/create-paiement.dto.js';

@Injectable()
export class PaiementsService {
  constructor(
    @InjectRepository(Paiement)
    private readonly paiementRepo: Repository<Paiement>,
    @InjectRepository(Reservation)
    private readonly reservationRepo: Repository<Reservation>,
    @InjectRepository(Chambre)
    private readonly chambreRepo: Repository<Chambre>,
  ) {}

  async findAll() {
    await expirePendingReservations(
      this.reservationRepo,
      this.chambreRepo,
      this.paiementRepo,
    );
    return this.paiementRepo.find({
      relations: {
        reservation: {
          client: true,
          chambre: true,
        },
      },
      order: { id_paiement: 'DESC' },
    });
  }

  async findOne(id: number) {
    await expirePendingReservations(
      this.reservationRepo,
      this.chambreRepo,
      this.paiementRepo,
    );
    const paiement = await this.paiementRepo.findOne({
      where: { id_paiement: id } as any,
      relations: {
        reservation: {
          client: true,
          chambre: true,
        },
      },
    });
    if (!paiement) {
      throw new NotFoundException(`Paiement #${id} introuvable`);
    }
    return paiement;
  }

  async create(dto: CreatePaiementDto) {
    const reservation = await this.reservationRepo.findOne({
      where: { id_reservation: Number(dto.id_reservation) } as any,
      relations: { paiements: true },
    });
    if (!reservation) {
      throw new NotFoundException(
        `Réservation #${dto.id_reservation} introuvable`,
      );
    }

    if (String(reservation.statut) === StatutReservation.ANNULEE) {
      throw new BadRequestException(
        'Impossible de créer un paiement pour une réservation annulée',
      );
    }

    const alreadyPaid = (reservation.paiements || []).some(
      (p) => String(p.statut) === StatutPaiement.PAYE,
    );
    if (alreadyPaid) {
      throw new BadRequestException('Cette réservation est déjà payée');
    }

    const montant =
      dto.montant !== undefined
        ? Number(dto.montant)
        : Number(reservation.montant);

    const statut = dto.statut ?? StatutPaiement.EN_ATTENTE;

    if (String(statut) === StatutPaiement.PAYE) {
      await assertChambreDisponible(
        this.reservationRepo,
        reservation.id_chambre,
        reservation.date_arrivee,
        reservation.date_depart,
        reservation.id_reservation,
      );
    }

    const paiement = this.paiementRepo.create({
      id_reservation: reservation.id_reservation,
      montant,
      mode: dto.mode ?? ModePaiement.MOBILE_MONEY,
      statut,
      reference:
        dto.reference || `PAY-${reservation.id_reservation}-${Date.now()}`,
    } as any);

    const saved = (await this.paiementRepo.save(
      paiement,
    )) as unknown as Paiement;

    if (String(statut) === StatutPaiement.PAYE) {
      reservation.statut = StatutReservation.CONFIRMEE;
      await this.reservationRepo.save(reservation);
      await syncChambreStatut(
        this.chambreRepo,
        this.reservationRepo,
        reservation.id_chambre,
      );
    }

    return this.findOne(saved.id_paiement);
  }

  async update(id: number, dto: Partial<Paiement>) {
    const paiement = await this.findOne(id);

    if (String(paiement.statut) === StatutPaiement.PAYE) {
      throw new BadRequestException(
        'Ce paiement est déjà confirmé et ne peut plus être modifié',
      );
    }

    const reservation = await this.reservationRepo.findOne({
      where: { id_reservation: paiement.id_reservation } as any,
    });
    if (!reservation) {
      throw new NotFoundException(
        `Réservation #${paiement.id_reservation} introuvable`,
      );
    }

    if (
      String(dto.statut) === StatutPaiement.PAYE &&
      String(reservation.statut) === StatutReservation.ANNULEE
    ) {
      throw new BadRequestException(
        "Impossible de valider le paiement d'une réservation annulée",
      );
    }

    if (String(dto.statut) === StatutPaiement.PAYE) {
      await assertChambreDisponible(
        this.reservationRepo,
        reservation.id_chambre,
        reservation.date_arrivee,
        reservation.date_depart,
        reservation.id_reservation,
      );
    }

    if (dto.montant !== undefined) {
      paiement.montant = Number(dto.montant);
    }
    if (dto.mode !== undefined) {
      paiement.mode = dto.mode;
    }
    if (dto.reference !== undefined) {
      paiement.reference = dto.reference;
    }
    if (dto.statut !== undefined) {
      paiement.statut = dto.statut;
    }

    await this.paiementRepo.save(paiement);

    if (String(paiement.statut) === StatutPaiement.PAYE) {
      reservation.statut = StatutReservation.CONFIRMEE;
      await this.reservationRepo.save(reservation);
    } else if (String(reservation.statut) === StatutReservation.CONFIRMEE) {
      reservation.statut = StatutReservation.EN_ATTENTE;
      await this.reservationRepo.save(reservation);
    }

    await syncChambreStatut(
      this.chambreRepo,
      this.reservationRepo,
      reservation.id_chambre,
    );

    return this.findOne(id);
  }

  async remove(id: number) {
    const paiement = await this.findOne(id);

    if (String(paiement.statut) === StatutPaiement.PAYE) {
      throw new BadRequestException(
        'Un paiement confirmé ne peut pas être supprimé',
      );
    }

    await this.paiementRepo.remove(paiement);
    return { deleted: true, id_paiement: id };
  }
}
