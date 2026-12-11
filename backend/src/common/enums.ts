export enum StatutClient {
  EN_SEJOUR = 'en_sejour',
  VIP = 'vip',
}

export enum TypeChambre {
  SIMPLE = 'simple',
  DOUBLE = 'double',
  FAMILIALE = 'familiale',
  SUITE = 'suite',
}

export enum StatutChambre {
  DISPONIBLE = 'disponible',
  OCCUPEE = 'occupee',
  EN_NETTOYAGE = 'en_nettoyage',
}

export enum StatutReservation {
  EN_ATTENTE = 'en_attente',
  CONFIRMEE = 'confirmee',
  ANNULEE = 'annulee',
}

export enum ModePaiement {
  MOBILE_MONEY = 'mobile_money',
  CARTE_BANCAIRE = 'carte_bancaire',
  ESPECE = 'espece',
}

export enum StatutPaiement {
  PAYE = 'paye',
  EN_ATTENTE = 'en_attente',
  ECHOUE = 'echoue',
}