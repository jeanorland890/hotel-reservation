import { useState } from "react";
import Card from "../components/Card";
import Text from "../components/Text";
import Input from "../components/Input";
import { Hotel, MapPin } from "lucide-react";
import Button from "../components/Button";
import Password from "../components/Password";

export default function ParametrePage() {
  const [hotelForm, setHotelForm] = useState({
    nom: "",
    adresse: "",
  });

  const [passwordForm, setPasswordForm] = useState({
    ancienMotDePasse: "",
    nouveauMotDePasse: "",
    confirmerMotDePasse: "",
  });

  const handleHotelSubmit = (e) => {
    e.preventDefault();
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <>
      {/* Section du titre et sous titre */}
      <div className="mb-6">
        <Text variant="h2">Paramètres</Text>
        <Text variant="muted">
          Configuration générale de l&apos;Hôtel, de votre compte et des préférences
        </Text>
      </div>

      <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-start gap-5">
        <Card
          title={<Text variant="h3">Informations de l&apos;hôtel</Text>}
          className="w-full lg:w-1/2"
        >
          <form onSubmit={handleHotelSubmit} className="space-y-3">
            <Input
              label="Nom complet"
              placeholder="Nom de l'Hôtel"
              icon={<Hotel className="w-4 h-4" />}
              value={hotelForm.nom}
              onChange={(val) =>
                setHotelForm((prev) => ({ ...prev, nom: val }))
              }
            />
            <Input
              label="Adresse"
              placeholder="Adresse"
              icon={<MapPin className="w-4 h-4" />}
              value={hotelForm.adresse}
              onChange={(val) =>
                setHotelForm((prev) => ({ ...prev, adresse: val }))
              }
            />
            <Button type="submit" size="md" className="w-full">
              Sauvegarder
            </Button>
          </form>
        </Card>

        <Card
          title={<Text variant="h3">Profil &amp; Sécurité</Text>}
          className="w-full lg:w-1/2"
        >
          <form onSubmit={handlePasswordSubmit} className="space-y-3">
            <Password
              label="Ancien mot de passe"
              placeholder="••••••••"
              value={passwordForm.ancienMotDePasse}
              onChange={(val) =>
                setPasswordForm((prev) => ({ ...prev, ancienMotDePasse: val }))
              }
            />
            <Password
              label="Nouveau mot de passe"
              placeholder="••••••••"
              value={passwordForm.nouveauMotDePasse}
              onChange={(val) =>
                setPasswordForm((prev) => ({ ...prev, nouveauMotDePasse: val }))
              }
            />
            <Password
              label="Confirmer le mot de passe"
              placeholder="••••••••"
              value={passwordForm.confirmerMotDePasse}
              onChange={(val) =>
                setPasswordForm((prev) => ({
                  ...prev,
                  confirmerMotDePasse: val,
                }))
              }
            />
            <Button type="submit" size="md" className="w-full">
              Sauvegarder
            </Button>
          </form>
        </Card>
      </div>
    </>
  );
}