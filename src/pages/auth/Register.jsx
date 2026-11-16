import Card from "../../components/Card";
import Text from "../../components/Text";
import EmailInput from "../../components/EmailInput";
import Password from "../../components/Password";
import { Link } from "react-router-dom";
import Button from "../../components/Button";
import Checkbox from "../../components/Checkbox";
import Input from "../../components/Input";
import { User } from "lucide-react";

export default function Register() {
  return (
    <Card
      className="min-w-100 space-y-3 py-2"
      title={
        <div>
          <Text variant="h1">Créer un compte</Text>
          <Text variant="muted">Gérer votre établissement</Text>
        </div>
      }
    >
      <div className="space-y-3">
        <Input
          label="Nom complet"
          placeholder="Votre nom complet"
          icon={<User className="w-4 h-4" />}
        />
        <EmailInput label="Adresse e-mail" />
        <Password label="Mot de passe" placeholder="••••••••" />
        <Password label="Confirmer le mot de passe" placeholder="••••••••" />
        <Button size="md" className="w-full my-3">
          S'inscrire
        </Button>
        <Text className="text-center">
          Déjà un compte ?{" "}
          <Link className="text-bleu" to="/auth/login">
            Se connecter
          </Link>
        </Text>
      </div>
    </Card>
  );
}
