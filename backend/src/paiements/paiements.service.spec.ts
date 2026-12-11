import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { BadRequestException } from '@nestjs/common';
import { vi } from 'vitest';
import { PaiementsService } from './paiements.service.js';
import { Paiement } from './entities/paiement.entity.js';
import { Reservation } from '../reservations/entities/reservation.entity.js';
import { Chambre } from '../chambres/entities/chambre.entity.js';
import { StatutPaiement, StatutReservation } from '../common/enums.js';

const mockRepo = () => ({
  find: vi.fn(),
  findOne: vi.fn(),
  create: vi.fn((dto) => dto),
  save: vi.fn((entity) => Promise.resolve(entity)),
  remove: vi.fn(),
});

describe('PaiementsService', () => {
  let service: PaiementsService;
  let paiementRepo: ReturnType<typeof mockRepo>;
  let reservationRepo: ReturnType<typeof mockRepo>;
  let chambreRepo: ReturnType<typeof mockRepo>;

  beforeEach(async () => {
    paiementRepo = mockRepo();
    reservationRepo = mockRepo();
    chambreRepo = mockRepo();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PaiementsService,
        { provide: getRepositoryToken(Paiement), useValue: paiementRepo },
        { provide: getRepositoryToken(Reservation), useValue: reservationRepo },
        { provide: getRepositoryToken(Chambre), useValue: chambreRepo },
      ],
    }).compile();

    service = module.get<PaiementsService>(PaiementsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should forbid confirming payment for a cancelled reservation', async () => {
    paiementRepo.findOne.mockResolvedValue({
      id_paiement: 1,
      id_reservation: 2,
      statut: StatutPaiement.EN_ATTENTE,
    });
    reservationRepo.findOne.mockResolvedValue({
      id_reservation: 2,
      id_chambre: 3,
      statut: StatutReservation.ANNULEE,
    });

    await expect(
      service.update(1, { statut: StatutPaiement.PAYE }),
    ).rejects.toThrow(BadRequestException);
  });
});
