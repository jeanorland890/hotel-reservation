import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import Text from "../components/Text";

export default function NotFound() {
  return (
    <main className="min-h-screen w-full bg-slate-50 flex items-center justify-center px-6">
      <div className="max-w-md w-full text-center flex flex-col items-center">
        {/* 1. Code d'erreur '404' */}
        <Text
          variant="h1"
          className="text-7xl sm:text-8xl font-extrabold tracking-tight text-indigo-600 select-none"
        >
          404
        </Text>

        {/* 2. Titre principal clair */}
        <Text
          variant="h1"
          className="mt-4 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
        >
          Page introuvable
        </Text>

        {/* 3. Court message explicatif */}
        <Text
          variant="body"
          className="mt-3 text-base text-slate-600 leading-relaxed"
        >
          Désolé, la page que vous recherchez n'existe pas ou a été déplacée.
        </Text>

        {/* 4. Bouton d'action simple */}
        <Link
          to="/"
          className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Retour à l'accueil</span>
        </Link>
      </div>
    </main>
  );
}
