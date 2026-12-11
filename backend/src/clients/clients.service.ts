import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Client } from './entities/client.entity.js';
import { Reservation } from '../reservations/entities/reservation.entity.js';
import { StatutReservation } from '../common/enums.js';
import { CreateClientDto } from './dto/create-client.dto.js';
import { UpdateClientDto } from './dto/update-client.dto.js';

@Injectable()
export class ClientsService {
  constructor(
    @InjectRepository(Client)
    private readonly clientRepo: Repository<Client>,
    @InjectRepository(Reservation)
    private readonly reservationRepo: Repository<Reservation>,
  ) {}

  create(dto: CreateClientDto) {
    const client = this.clientRepo.create(dto);
    return this.clientRepo.save(client);
  }

  findAll() {
    return this.clientRepo.find({
      order: { id_client: 'DESC' },
    });
  }

  async findOne(id: number) {
    const client = await this.clientRepo.findOne({
      where: { id_client: id },
    });
    if (!client) {
      throw new NotFoundException(`Client #${id} introuvable`);
    }
    return client;
  }

  async update(id: number, dto: UpdateClientDto) {
    const client = await this.findOne(id);
    Object.assign(client, dto);
    return this.clientRepo.save(client);
  }

  async remove(id: number) {
    const client = await this.findOne(id);
    const reservations = await this.reservationRepo.find({
      where: { id_client: id } as any,
    });
    const hasActive = reservations.some(
      (r) => String(r.statut) !== StatutReservation.ANNULEE,
    );
    if (hasActive) {
      throw new BadRequestException(
        'Impossible de supprimer un client ayant des réservations actives',
      );
    }
    return this.clientRepo.remove(client);
  }
}
