import { BadRequestException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Chambre } from '../chambres/entities/chambre.entity.js';
import { Paiement } from '../paiements/entities/paiement.entity.js';
import { Reservation } from '../reservations/entities/reservation.entity.js';
import {
  StatutChambre,
  StatutPaiement,
  StatutReservation,
} from './enums.js';

export const PENDING_EXPIRATION_MS = 6 * 60 * 60 * 1000;

export function formatDateOnly(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function parseDateRange(
  dateArrivee?: string,
  dateDepart?: string,
): { startStr: string; endStr: string; nights: number } {
  if (!dateArrivee || !dateDepart) {
    throw new BadRequestException(
      "Les dates d'arrivée et de départ sont obligatoires",
    );
  }

  const startStr = String(dateArrivee).slice(0, 10);
  const endStr = String(dateDepart).slice(0, 10);

  const start = new Date(`${startStr}T00:00:00Z`);
  const end = new Date(`${endStr}T00:00:00Z`);

  if (
    Number.isNaN(start.getTime()) ||
    Number.isNaN(end.getTime()) ||
    end <= start
  ) {
    throw new BadRequestException(
      "La date de départ doit être postérieure à la date d'arrivée",
    );
  }

  const nights = Math.round(
    (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24),
  );

  if (nights <= 0) {
    throw new BadRequestException(
      'La durée du séjour doit être au moins d’une nuit',
    );
  }

  return { startStr, endStr, nights };
}

export async function assertChambreDisponible(
  reservationRepo: Repository<Reservation>,
  chambreId: number,
  startStr: string,
  endStr: string,
  excludeReservationId?: number,
): Promise<void> {
  const existing = await reservationRepo.find({
    where: { id_chambre: chambreId } as any,
  });

  const conflict = existing.find((r) => {
    if (excludeReservationId && r.id_reservation === excludeReservationId) {
      return false;
    }
    if (String(r.statut) === StatutReservation.ANNULEE) {
      return false;
    }
    const rStart = String(r.date_arrivee).slice(0, 10);
    const rEnd = String(r.date_depart).slice(0, 10);
    return rStart < endStr && rEnd > startStr;
  });

  if (conflict) {
    throw new BadRequestException(
      `Cette chambre est déjà réservée du ${conflict.date_arrivee} au ${conflict.date_depart}`,
    );
  }
}

export async function syncChambreStatut(
  chambreRepo: Repository<Chambre>,
  reservationRepo: Repository<Reservation>,
  chambreId: number,
): Promise<void> {
  const chambre = await chambreRepo.findOne({
    where: { id_chambre: chambreId } as any,
  });
  if (!chambre) return;

  if (String(chambre.statut) === StatutChambre.EN_NETTOYAGE) {
    return;
  }

  const reservations = await reservationRepo.find({
    where: { id_chambre: chambreId } as any,
  });

  const hasActiveReservation = reservations.some(
    (r) => String(r.statut) !== StatutReservation.ANNULEE,
  );

  const nextStatut = hasActiveReservation
    ? StatutChambre.OCCUPEE
    : StatutChambre.DISPONIBLE;

  if (chambre.statut !== nextStatut) {
    chambre.statut = nextStatut;
    await chambreRepo.save(chambre);
  }
}

export async function expirePendingReservations(
  reservationRepo: Repository<Reservation>,
  chambreRepo: Repository<Chambre>,
  paiementRepo: Repository<Paiement>,
  nowMs: number = Date.now(),
): Promise<void> {
  const pending = await reservationRepo.find({
    where: { statut: StatutReservation.EN_ATTENTE } as any,
  });
  if (!Array.isArray(pending) || pending.length === 0) return;

  const affectedChambreIds = new Set<number>();

  for (const r of pending) {
    if (!r.created_at) continue;
    const createdMs = new Date(r.created_at).getTime();
    if (Number.isNaN(createdMs)) continue;
    if (nowMs - createdMs < PENDING_EXPIRATION_MS) continue;

    r.statut = StatutReservation.ANNULEE;
    await reservationRepo.save(r);

    const paiements = await paiementRepo.find({
      where: { id_reservation: r.id_reservation } as any,
    });
    if (Array.isArray(paiements)) {
      for (const p of paiements) {
        if (String(p.statut) === StatutPaiement.EN_ATTENTE) {
          p.statut = StatutPaiement.ECHOUE;
          await paiementRepo.save(p);
        }
      }
    }

    affectedChambreIds.add(Number(r.id_chambre));
  }

  for (const chambreId of affectedChambreIds) {
    await syncChambreStatut(chambreRepo, reservationRepo, chambreId);
  }
}
