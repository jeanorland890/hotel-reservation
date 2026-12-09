import Card from "../../components/Card";
import Text from "../../components/Text";
import EmailInput from "../../components/EmailInput";
import Password from "../../components/Password";
import { Link } from "react-router-dom";
import Button from "../../components/Button";
import Checkbox from "../../components/Checkbox";

export default function Login() {
  return (
    <Card
      className="min-w-100 space-y-3 py-2"
      title={
        <div>
          <Text variant="h1">Connexion</Text>
          <Text variant="muted">
            Accéder à votre espace de gestion hôtelière
          </Text>
        </div>
      }
    >
      <div className="space-y-3">
        <EmailInput label="Adresse e-mail" />
        <Password label="Mot de passe" placeholder="●●●●●●●●" />
        <div className="flex items-center justify-between">
          <Checkbox name="disabledOption" label="Se souvenir de moi" />
          <Link className="text-bleu" to="/auth/reset-password">
            Mot de passe oublié?
          </Link>
        </div>
        <Button size="md" className="w-full mt-3">
          Se connecter
        </Button>
        <Text className="text-center">
          Pas encore de compte ?{" "}
          <Link className="text-bleu" to="/auth/register">
            S'inscrire
          </Link>
        </Text>
      </div>
    </Card>
  );
}
