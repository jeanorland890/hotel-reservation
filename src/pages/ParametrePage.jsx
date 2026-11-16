import Card from "../components/Card";
import Grid from "../components/Grid";
import Text from "../components/Text";
import Input from "../components/Input";
import { Hotel, MapPin } from "lucide-react";
import Button from "../components/Button";
import Password from "../components/Password";

export default function ParametrePage() {
  return (
    <>
      {/* Section du titre et sous titre */}
      <div className="mb-6">
        <Text variant="h2">Paramètres</Text>
        <Text variant="muted">
          Configuration générale de l'Hôtel, de votre compte et des préférences
        </Text>
      </div>
      <div className="flex justify-between items-start gap-5">
        <Card
          title={<Text variant="h3">Informations de l'hôtel</Text>}
          className="w-1/2"
        >
          <div className="space-y-3">
            <Input
              label="Nom complet"
              placeholder="Nom de l'Hôtel"
              icon={<Hotel className="w-4 h-4" />}
              value="Majordom"
              disabled
            />
            <Input
              label="Adresse"
              placeholder="Adresse"
              icon={<MapPin className="w-4 h-4" />}
            />
            <Button size="md" className="w-full">
              Sauvegarder
            </Button>
          </div>
        </Card>
        <Card
          title={<Text variant="h3">Profil & Sécurité</Text>}
          className="w-1/2"
        >
          <div className="space-y-3">
            <Password label="Ancien mot de passe" placeholder="••••••••" />
            <Password label="Nouveau mot de passe" placeholder="••••••••" />
            <Password
              label="Confirmer le mot de passe"
              placeholder="••••••••"
            />
            <Button size="md" className="w-full">
              Sauvegarder
            </Button>
          </div>
        </Card>
      </div>
    </>
  );
}
