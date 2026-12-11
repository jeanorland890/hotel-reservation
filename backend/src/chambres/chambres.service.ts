import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Chambre } from './entities/chambre.entity.js';
import { Reservation } from '../reservations/entities/reservation.entity.js';
import { Paiement } from '../paiements/entities/paiement.entity.js';
import { StatutChambre, StatutReservation } from '../common/enums.js';
import { expirePendingReservations } from '../common/reservation-logic.js';
import { CreateChambreDto } from './dto/create-chambre.dto.js';
import { UpdateChambreDto } from './dto/update-chambre.dto.js';

@Injectable()
export class ChambresService {
  constructor(
    @InjectRepository(Chambre)
    private readonly chambreRepo: Repository<Chambre>,
    @InjectRepository(Reservation)
    private readonly reservationRepo: Repository<Reservation>,
    @InjectRepository(Paiement)
    private readonly paiementRepo: Repository<Paiement>,
  ) {}

  async create(dto: CreateChambreDto) {
    if (dto.statut === StatutChambre.OCCUPEE) {
      throw new BadRequestException(
        'Une chambre ne peut pas être marquée manuellement comme occupée',
      );
    }

    const existing = await this.chambreRepo.findOne({
      where: { numero_chambre: dto.numero_chambre },
    });
    if (existing) {
      throw new BadRequestException(
        `Le numéro de chambre ${dto.numero_chambre} existe déjà`,
      );
    }
    const chambre = this.chambreRepo.create(dto);
    return this.chambreRepo.save(chambre);
  }

  async findAll() {
    await expirePendingReservations(
      this.reservationRepo,
      this.chambreRepo,
      this.paiementRepo,
    );
    return this.chambreRepo.find({
      order: { numero_chambre: 'ASC' },
    });
  }

  async findOne(id: number) {
    await expirePendingReservations(
      this.reservationRepo,
      this.chambreRepo,
      this.paiementRepo,
    );
    const chambre = await this.chambreRepo.findOne({
      where: { id_chambre: id },
    });
    if (!chambre) {
      throw new NotFoundException(`Chambre #${id} introuvable`);
    }
    return chambre;
  }

  async update(id: number, dto: UpdateChambreDto) {
    const chambre = await this.findOne(id);

    if (
      dto.statut === StatutChambre.OCCUPEE &&
      String(chambre.statut) !== StatutChambre.OCCUPEE
    ) {
      throw new BadRequestException(
        'Une chambre ne peut pas être marquée manuellement comme occupée',
      );
    }

    if (
      dto.numero_chambre &&
      dto.numero_chambre !== chambre.numero_chambre
    ) {
      const duplicate = await this.chambreRepo.findOne({
        where: { numero_chambre: dto.numero_chambre },
      });
      if (duplicate) {
        throw new BadRequestException(
          `Le numéro de chambre ${dto.numero_chambre} existe déjà`,
        );
      }
    }

    if (dto.statut === StatutChambre.DISPONIBLE) {
      const reservations = await this.reservationRepo.find({
        where: { id_chambre: id } as any,
      });
      const hasActive = reservations.some(
        (r) => String(r.statut) !== StatutReservation.ANNULEE,
      );
      if (hasActive) {
        throw new BadRequestException(
          'Impossible de marquer la chambre disponible : une réservation active (en attente ou confirmée) existe sur cette chambre',
        );
      }
    }

    Object.assign(chambre, dto);
    return this.chambreRepo.save(chambre);
  }

  async remove(id: number) {
    const chambre = await this.findOne(id);
    const reservations = await this.reservationRepo.find({
      where: { id_chambre: id } as any,
    });
    const hasActive = reservations.some(
      (r) => String(r.statut) !== StatutReservation.ANNULEE,
    );
    if (hasActive) {
      throw new BadRequestException(
        'Impossible de supprimer une chambre ayant des réservations actives',
      );
    }
    return this.chambreRepo.remove(chambre);
  }
}
