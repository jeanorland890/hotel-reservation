import {
  BadRequestException,
  Injectable,
  NotFoundException,
  OnModuleInit,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Reservation } from './entities/reservation.entity.js';
import { Chambre } from '../chambres/entities/chambre.entity.js';
import { Client } from '../clients/entities/client.entity.js';
import { Paiement } from '../paiements/entities/paiement.entity.js';
import {
  ModePaiement,
  StatutChambre,
  StatutClient,
  StatutPaiement,
  StatutReservation,
} from '../common/enums.js';
import {
  assertChambreDisponible,
  expirePendingReservations,
  parseDateRange,
  syncChambreStatut,
} from '../common/reservation-logic.js';

@Injectable()
export class ReservationsService implements OnModuleInit {
  constructor(
    @InjectRepository(Reservation)
    private readonly reservationRepo: Repository<Reservation>,
    @InjectRepository(Chambre)
    private readonly chambreRepo: Repository<Chambre>,
    @InjectRepository(Client)
    private readonly clientRepo: Repository<Client>,
    @InjectRepository(Paiement)
    private readonly paiementRepo: Repository<Paiement>,
  ) {}

  onModuleInit() {
    const timer = setInterval(() => {
      void expirePendingReservations(
        this.reservationRepo,
        this.chambreRepo,
        this.paiementRepo,
      );
    }, 5 * 60 * 1000);
    timer.unref();
  }

  async findAll() {
    await expirePendingReservations(
      this.reservationRepo,
      this.chambreRepo,
      this.paiementRepo,
    );
    return this.reservationRepo.find({
      relations: {
        client: true,
        chambre: true,
        paiements: true,
      },
      order: { id_reservation: 'DESC' },
    });
  }

  async findOne(id: number) {
    await expirePendingReservations(
      this.reservationRepo,
      this.chambreRepo,
      this.paiementRepo,
    );
    const reservation = await this.reservationRepo.findOne({
      where: { id_reservation: id } as any,
      relations: {
        client: true,
        chambre: true,
        paiements: true,
      },
    });
    if (!reservation) {
      throw new NotFoundException(`Réservation #${id} introuvable`);
    }
    return reservation;
  }

  private computeReservationAmount(
    nights: number,
    montantNuit: number,
    clientStatut?: StatutClient | string,
  ): number {
    const baseAmount = nights * Number(montantNuit);
    if (String(clientStatut) === StatutClient.VIP) {
      return Math.round(baseAmount * 0.9);
    }
    return baseAmount;
  }

  async create(
    dto: Partial<Reservation> & {
      id_client?: number;
      id_chambre?: number;
      mode_paiement?: string;
      reference_paiement?: string;
    },
  ) {
    await expirePendingReservations(
      this.reservationRepo,
      this.chambreRepo,
      this.paiementRepo,
    );
    const client = await this.clientRepo.findOne({
      where: { id_client: Number(dto.id_client) } as any,
    });
    if (!client) {
      throw new NotFoundException(`Client #${dto.id_client} introuvable`);
    }

    const chambre = await this.chambreRepo.findOne({
      where: { id_chambre: Number(dto.id_chambre) } as any,
    });
    if (!chambre) {
      throw new NotFoundException(`Chambre #${dto.id_chambre} introuvable`);
    }

    if (
      String(chambre.statut) === StatutChambre.OCCUPEE ||
      String(chambre.statut) === StatutChambre.EN_NETTOYAGE
    ) {
      throw new BadRequestException(
        `Impossible de réserver : la chambre ${chambre.numero_chambre} est actuellement ${
          String(chambre.statut) === StatutChambre.OCCUPEE
            ? 'occupée'
            : 'en nettoyage'
        }`,
      );
    }

    const { startStr, endStr, nights } = parseDateRange(
      dto.date_arrivee,
      dto.date_depart,
    );

    await assertChambreDisponible(
      this.reservationRepo,
      chambre.id_chambre,
      startStr,
      endStr,
    );

    const computedAmount = this.computeReservationAmount(
      nights,
      chambre.montant_nuit,
      client.statut,
    );

    const reservation = this.reservationRepo.create({
      id_client: client.id_client,
      id_chambre: chambre.id_chambre,
      date_arrivee: startStr,
      date_depart: endStr,
      montant: computedAmount,
      statut: StatutReservation.EN_ATTENTE,
    } as any);

    const savedReservation = (await this.reservationRepo.save(
      reservation,
    )) as unknown as Reservation;

    const paiement = this.paiementRepo.create({
      id_reservation: savedReservation.id_reservation,
      montant: computedAmount,
      mode: (dto.mode_paiement as ModePaiement) || ModePaiement.MOBILE_MONEY,
      statut: StatutPaiement.EN_ATTENTE,
      reference:
        dto.reference_paiement ||
        `PAY-${savedReservation.id_reservation}-${Date.now()}`,
    } as any);
    await this.paiementRepo.save(paiement);

    const clientReservations = await this.reservationRepo.find({
      where: { id_client: client.id_client } as any,
    });
    const activeCount = clientReservations.filter(
      (r) => String(r.statut) !== StatutReservation.ANNULEE,
    ).length;

    if (activeCount >= 5 && String(client.statut) !== StatutClient.VIP) {
      client.statut = StatutClient.VIP;
      await this.clientRepo.save(client);
    }

    await syncChambreStatut(
      this.chambreRepo,
      this.reservationRepo,
      chambre.id_chambre,
    );

    return this.findOne(savedReservation.id_reservation);
  }

  async update(
    id: number,
    dto: Partial<Reservation> & { id_client?: number; id_chambre?: number },
  ) {
    const reservation = await this.findOne(id);

    if (String(reservation.statut) === StatutReservation.CONFIRMEE) {
      throw new BadRequestException(
        'Cette réservation est confirmée et ne peut plus être modifiée',
      );
    }

    if (String(dto.statut) === StatutReservation.CONFIRMEE) {
      throw new BadRequestException(
        'Une réservation ne passe en confirmée que lorsque le paiement est payé',
      );
    }

    const nextClientId =
      dto.id_client !== undefined
        ? Number(dto.id_client)
        : reservation.id_client;
    const client = await this.clientRepo.findOne({
      where: { id_client: nextClientId } as any,
    });
    if (!client) {
      throw new NotFoundException(`Client #${nextClientId} introuvable`);
    }
    reservation.id_client = client.id_client;

    const oldChambreId = reservation.id_chambre;
    const nextChambreId = dto.id_chambre
      ? Number(dto.id_chambre)
      : reservation.id_chambre;
    const chambre = await this.chambreRepo.findOne({
      where: { id_chambre: nextChambreId } as any,
    });
    if (!chambre) {
      throw new NotFoundException(`Chambre #${nextChambreId} introuvable`);
    }

    const nextStatut = dto.statut ?? reservation.statut;
    const isChangingRoom = nextChambreId !== oldChambreId;

    if (
      String(nextStatut) !== StatutReservation.ANNULEE &&
      isChangingRoom &&
      (String(chambre.statut) === StatutChambre.OCCUPEE ||
        String(chambre.statut) === StatutChambre.EN_NETTOYAGE)
    ) {
      throw new BadRequestException(
        `Impossible de réserver : la chambre ${chambre.numero_chambre} est actuellement ${
          String(chambre.statut) === StatutChambre.OCCUPEE
            ? 'occupée'
            : 'en nettoyage'
        }`,
      );
    }

    const { startStr, endStr, nights } = parseDateRange(
      dto.date_arrivee ?? reservation.date_arrivee,
      dto.date_depart ?? reservation.date_depart,
    );

    if (String(nextStatut) !== StatutReservation.ANNULEE) {
      await assertChambreDisponible(
        this.reservationRepo,
        chambre.id_chambre,
        startStr,
        endStr,
        reservation.id_reservation,
      );
    }

    const computedAmount = this.computeReservationAmount(
      nights,
      chambre.montant_nuit,
      client.statut,
    );

    reservation.id_chambre = chambre.id_chambre;
    reservation.date_arrivee = startStr;
    reservation.date_depart = endStr;
    reservation.montant = computedAmount;
    reservation.statut = nextStatut;

    await this.reservationRepo.save(reservation);

    const paiements = await this.paiementRepo.find({
      where: { id_reservation: reservation.id_reservation } as any,
    });
    for (const p of paiements) {
      if (String(p.statut) !== StatutPaiement.PAYE) {
        p.montant = computedAmount;
        if (String(reservation.statut) === StatutReservation.ANNULEE) {
          p.statut = StatutPaiement.ECHOUE;
        }
        await this.paiementRepo.save(p);
      }
    }

    await syncChambreStatut(
      this.chambreRepo,
      this.reservationRepo,
      chambre.id_chambre,
    );
    if (oldChambreId !== chambre.id_chambre) {
      await syncChambreStatut(
        this.chambreRepo,
        this.reservationRepo,
        oldChambreId,
      );
    }

    return this.findOne(id);
  }

  async remove(id: number) {
    const reservation = await this.findOne(id);

    if (String(reservation.statut) === StatutReservation.CONFIRMEE) {
      throw new BadRequestException(
        'Une réservation confirmée ne peut pas être supprimée',
      );
    }

    const hasPaidPayment = (reservation.paiements || []).some(
      (p) => String(p.statut) === StatutPaiement.PAYE,
    );
    if (hasPaidPayment) {
      throw new BadRequestException(
        'Une réservation ayant un paiement confirmé ne peut pas être supprimée',
      );
    }

    const chambreId = reservation.id_chambre;
    await this.reservationRepo.remove(reservation);

    await syncChambreStatut(
      this.chambreRepo,
      this.reservationRepo,
      chambreId,
    );

    return { deleted: true, id_reservation: id };
  }
}
