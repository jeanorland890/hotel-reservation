import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { BadRequestException } from '@nestjs/common';
import { vi } from 'vitest';
import { ChambresService } from './chambres.service.js';
import { Chambre } from './entities/chambre.entity.js';
import { Reservation } from '../reservations/entities/reservation.entity.js';
import { Paiement } from '../paiements/entities/paiement.entity.js';
import { StatutChambre, TypeChambre } from '../common/enums.js';

const mockRepo = () => ({
  find: vi.fn(),
  findOne: vi.fn(),
  create: vi.fn((dto) => dto),
  save: vi.fn((e) => Promise.resolve(e)),
  remove: vi.fn(),
});

describe('ChambresService', () => {
  let service: ChambresService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ChambresService,
        { provide: getRepositoryToken(Chambre), useValue: mockRepo() },
        { provide: getRepositoryToken(Reservation), useValue: mockRepo() },
        { provide: getRepositoryToken(Paiement), useValue: mockRepo() },
      ],
    }).compile();

    service = module.get<ChambresService>(ChambresService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should forbid creating a room directly with statut occupee', async () => {
    await expect(
      service.create({
        numero_chambre: '105',
        type: TypeChambre.SIMPLE,
        capacite: 1,
        montant_nuit: 20000,
        statut: StatutChambre.OCCUPEE,
      }),
    ).rejects.toThrow(BadRequestException);
  });
});
