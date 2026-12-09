import { useState } from "react";
import { Mail } from "lucide-react";
import Card from "../../components/Card";
import Text from "../../components/Text";
import Input from "../../components/Input";
import Button from "../../components/Button";

export default function ForgotPassword({
  onSubmit,
  onBack,
  loading = false,
}) {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit?.(email);
  };

  return (
    <Card title={<Text variant="h3">Mot de passe oublié</Text>}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Text variant="muted">
          Entrez votre adresse email pour recevoir les instructions de
          réinitialisation.
        </Text>

        <Input
          label="Email"
          type="email"
          placeholder="exemple@email.com"
          icon={<Mail className="w-4 h-4" />}
          value={email}
          onChange={setEmail}
          required
        />

        <Button
          type="submit"
          size="md"
          className="w-full"
          loading={loading}
        >
          Envoyer le lien
        </Button>

        {onBack && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="w-full"
            onClick={onBack}
            disabled={loading}
          >
            Retour à la connexion
          </Button>
        )}
      </form>
    </Card>
  );
}