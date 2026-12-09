PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS user (
  id_user INTEGER PRIMARY KEY AUTOINCREMENT,
  nom_complet TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  password TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS client (
  id_client INTEGER PRIMARY KEY AUTOINCREMENT,
  nom_complet TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  telephone TEXT NOT NULL,
  adresse TEXT NOT NULL,
  nationalite TEXT NOT NULL,
  statut TEXT NOT NULL DEFAULT 'en_sejour' CHECK (statut IN ('vip', 'en_sejour'))
);

CREATE TABLE IF NOT EXISTS chambre (
  id_chambre INTEGER PRIMARY KEY AUTOINCREMENT,
  numero_chambre TEXT NOT NULL UNIQUE,
  type TEXT NOT NULL CHECK (type IN ('suite', 'familiale', 'simple', 'double')),
  capacite INTEGER NOT NULL CHECK (capacite > 0),
  montant_nuit INTEGER NOT NULL CHECK (montant_nuit >= 0),
  statut TEXT NOT NULL DEFAULT 'disponible' CHECK (statut IN ('disponible', 'occupee', 'en_nettoyage'))
);

CREATE TABLE IF NOT EXISTS reservation (
  id_reservation INTEGER PRIMARY KEY AUTOINCREMENT,
  id_client INTEGER NOT NULL,
  id_chambre INTEGER NOT NULL,
  date_arrivee TEXT NOT NULL,
  date_depart TEXT NOT NULL,
  montant INTEGER NOT NULL CHECK (montant >= 0),
  statut TEXT NOT NULL DEFAULT 'en_attente' CHECK (statut IN ('en_attente', 'confirmee', 'annulee')),
  FOREIGN KEY (id_client) REFERENCES client(id_client) ON DELETE RESTRICT ON UPDATE CASCADE,
  FOREIGN KEY (id_chambre) REFERENCES chambre(id_chambre) ON DELETE RESTRICT ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS paiement (
  id_paiement INTEGER PRIMARY KEY AUTOINCREMENT,
  id_reservation INTEGER NOT NULL,
  mode_paiement TEXT NOT NULL CHECK (mode_paiement IN ('mobile_money', 'carte_bancaire', 'espece')),
  date_paiement TEXT NOT NULL,
  statut TEXT NOT NULL DEFAULT 'en_attente' CHECK (statut IN ('paye', 'en_attente', 'echoue')),
  FOREIGN KEY (id_reservation) REFERENCES reservation(id_reservation) ON DELETE CASCADE ON UPDATE CASCADE
);