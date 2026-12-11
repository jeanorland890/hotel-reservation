import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { BadRequestException } from '@nestjs/common';
import { vi } from 'vitest';
import { ReservationsService } from './reservations.service.js';
import { Reservation } from './entities/reservation.entity.js';
import { Chambre } from '../chambres/entities/chambre.entity.js';
import { Client } from '../clients/entities/client.entity.js';
import { Paiement } from '../paiements/entities/paiement.entity.js';
import {
  StatutChambre,
  StatutClient,
  StatutPaiement,
  StatutReservation,
} from '../common/enums.js';
import {
  expirePendingReservations,
  PENDING_EXPIRATION_MS,
} from '../common/reservation-logic.js';

const mockRepo = () => ({
  find: vi.fn(),
  findOne: vi.fn(),
  create: vi.fn((dto) => dto),
  save: vi.fn((entity) => Promise.resolve(entity)),
  remove: vi.fn(),
});

describe('ReservationsService', () => {
  let service: ReservationsService;
  let reservationRepo: ReturnType<typeof mockRepo>;
  let chambreRepo: ReturnType<typeof mockRepo>;
  let clientRepo: ReturnType<typeof mockRepo>;
  let paiementRepo: ReturnType<typeof mockRepo>;

  beforeEach(async () => {
    reservationRepo = mockRepo();
    chambreRepo = mockRepo();
    clientRepo = mockRepo();
    paiementRepo = mockRepo();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ReservationsService,
        { provide: getRepositoryToken(Reservation), useValue: reservationRepo },
        { provide: getRepositoryToken(Chambre), useValue: chambreRepo },
        { provide: getRepositoryToken(Client), useValue: clientRepo },
        { provide: getRepositoryToken(Paiement), useValue: paiementRepo },
      ],
    }).compile();

    service = module.get<ReservationsService>(ReservationsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should reject reservation on an occupee room', async () => {
    clientRepo.findOne.mockResolvedValue({
      id_client: 1,
      statut: StatutClient.EN_SEJOUR,
    });
    chambreRepo.findOne.mockResolvedValue({
      id_chambre: 10,
      numero_chambre: '101',
      montant_nuit: 25000,
      statut: StatutChambre.OCCUPEE,
    });

    await expect(
      service.create({
        id_client: 1,
        id_chambre: 10,
        date_arrivee: '2026-12-20',
        date_depart: '2026-12-22',
      }),
    ).rejects.toThrow(BadRequestException);
  });

  it('should reject reservation on an en_nettoyage room', async () => {
    clientRepo.findOne.mockResolvedValue({
      id_client: 1,
      statut: StatutClient.EN_SEJOUR,
    });
    chambreRepo.findOne.mockResolvedValue({
      id_chambre: 10,
      numero_chambre: '101',
      montant_nuit: 25000,
      statut: StatutChambre.EN_NETTOYAGE,
    });

    await expect(
      service.create({
        id_client: 1,
        id_chambre: 10,
        date_arrivee: '2026-12-20',
        date_depart: '2026-12-22',
      }),
    ).rejects.toThrow(BadRequestException);
  });

  it('should reject invalid date range where departure <= arrival', async () => {
    clientRepo.findOne.mockResolvedValue({
      id_client: 1,
      statut: StatutClient.EN_SEJOUR,
    });
    chambreRepo.findOne.mockResolvedValue({
      id_chambre: 10,
      numero_chambre: '101',
      montant_nuit: 25000,
      statut: StatutChambre.DISPONIBLE,
    });

    await expect(
      service.create({
        id_client: 1,
        id_chambre: 10,
        date_arrivee: '2026-12-18',
        date_depart: '2026-12-18',
      }),
    ).rejects.toThrow(BadRequestException);
  });

  it('should mark room as occupee and promote client to VIP on 5th reservation', async () => {
    const client = {
      id_client: 1,
      statut: StatutClient.EN_SEJOUR,
    };
    const chambre = {
      id_chambre: 10,
      numero_chambre: '101',
      montant_nuit: 25000,
      statut: StatutChambre.DISPONIBLE,
    };
    clientRepo.findOne.mockResolvedValue(client);
    chambreRepo.findOne.mockResolvedValue(chambre);
    reservationRepo.find
      .mockResolvedValueOnce([]) // overlap check
      .mockResolvedValueOnce([
        { id_reservation: 1, statut: StatutReservation.CONFIRMEE },
        { id_reservation: 2, statut: StatutReservation.CONFIRMEE },
        { id_reservation: 3, statut: StatutReservation.CONFIRMEE },
        { id_reservation: 4, statut: StatutReservation.CONFIRMEE },
        { id_reservation: 5, statut: StatutReservation.EN_ATTENTE },
      ]) // client 5 reservations check
      .mockResolvedValueOnce([
        {
          id_reservation: 5,
          id_chambre: 10,
          statut: StatutReservation.EN_ATTENTE,
        },
      ]); // syncChambreStatut
    reservationRepo.save.mockResolvedValue({
      id_reservation: 5,
      id_client: 1,
      id_chambre: 10,
      date_arrivee: '2026-12-20',
      date_depart: '2026-12-22',
      montant: 50000,
      statut: StatutReservation.EN_ATTENTE,
    });
    reservationRepo.findOne.mockResolvedValue({
      id_reservation: 5,
      id_client: 1,
      id_chambre: 10,
      statut: StatutReservation.EN_ATTENTE,
    });

    await service.create({
      id_client: 1,
      id_chambre: 10,
      date_arrivee: '2026-12-20',
      date_depart: '2026-12-22',
    });

    expect(clientRepo.save).toHaveBeenCalledWith(
      expect.objectContaining({ statut: StatutClient.VIP }),
    );
    expect(chambreRepo.save).toHaveBeenCalledWith(
      expect.objectContaining({ statut: StatutChambre.OCCUPEE }),
    );
  });

  it('should apply 10% discount for VIP clients', async () => {
    const client = {
      id_client: 2,
      statut: StatutClient.VIP,
    };
    const chambre = {
      id_chambre: 10,
      numero_chambre: '101',
      montant_nuit: 10000,
      statut: StatutChambre.DISPONIBLE,
    };
    clientRepo.findOne.mockResolvedValue(client);
    chambreRepo.findOne.mockResolvedValue(chambre);
    reservationRepo.find
      .mockResolvedValueOnce([])
      .mockResolvedValueOnce([{ id_reservation: 1, statut: StatutReservation.EN_ATTENTE }])
      .mockResolvedValueOnce([{ id_reservation: 1, id_chambre: 10, statut: StatutReservation.EN_ATTENTE }]);
    reservationRepo.save.mockImplementation((entity) =>
      Promise.resolve({ id_reservation: 1, ...entity }),
    );
    reservationRepo.findOne.mockResolvedValue({
      id_reservation: 1,
      montant: 18000,
      statut: StatutReservation.EN_ATTENTE,
    });

    await service.create({
      id_client: 2,
      id_chambre: 10,
      date_arrivee: '2026-12-20',
      date_depart: '2026-12-22',
    });

    expect(reservationRepo.create).toHaveBeenCalledWith(
      expect.objectContaining({ montant: 18000 }),
    );
    expect(paiementRepo.create).toHaveBeenCalledWith(
      expect.objectContaining({ montant: 18000 }),
    );
  });

  it('should cancel pending reservation after 6 hours and make room disponible', async () => {
    const sixHoursAgo = new Date(Date.now() - PENDING_EXPIRATION_MS - 1000);
    const pendingRes = {
      id_reservation: 7,
      id_chambre: 10,
      statut: StatutReservation.EN_ATTENTE,
      created_at: sixHoursAgo,
    };
    const pendingPay = {
      id_paiement: 3,
      id_reservation: 7,
      statut: StatutPaiement.EN_ATTENTE,
    };
    const chambre = {
      id_chambre: 10,
      statut: StatutChambre.OCCUPEE,
    };

    reservationRepo.find
      .mockResolvedValueOnce([pendingRes]) // pending list
      .mockResolvedValueOnce([pendingRes]); // syncChambreStatut
    paiementRepo.find.mockResolvedValueOnce([pendingPay]);
    chambreRepo.findOne.mockResolvedValueOnce(chambre);

    await expirePendingReservations(
      reservationRepo as any,
      chambreRepo as any,
      paiementRepo as any,
    );

    expect(pendingRes.statut).toBe(StatutReservation.ANNULEE);
    expect(pendingPay.statut).toBe(StatutPaiement.ECHOUE);
    expect(chambreRepo.save).toHaveBeenCalledWith(
      expect.objectContaining({ statut: StatutChambre.DISPONIBLE }),
    );
  });
});
