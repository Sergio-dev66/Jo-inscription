import { CheckCircle, Home, Mail, Phone } from "lucide-react";
import { Anchor } from "lucide-react";

interface Props {
  onHome: () => void;
}

export default function SuccessCard({ onHome }: Props) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-blue-950 to-slate-900 text-white flex flex-col">
      <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-slate-900 to-blue-950 border-b border-white/10 shadow-lg">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center gap-3">
          <div className="flex items-center justify-center w-9 h-9 rounded-full bg-blue-600/20 border border-blue-400/30">
            <Anchor className="w-4 h-4 text-blue-300" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-white uppercase tracking-widest">Port Autonome d'Abidjan</h1>
            <p className="text-xs text-blue-300/70">Direction des Ressources Humaines</p>
          </div>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center pt-16 px-4 py-16">
        <div className="max-w-md w-full text-center animate-fade-in-up">
          <div className="w-24 h-24 rounded-full bg-emerald-500/20 border-2 border-emerald-400/40 flex items-center justify-center mx-auto mb-6 shadow-xl shadow-emerald-500/10">
            <CheckCircle className="w-12 h-12 text-emerald-400" />
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Dossier soumis avec succès !
          </h2>

          <p className="text-blue-200/70 text-base leading-relaxed mb-6">
            Votre candidature a bien été enregistrée.
            Vous serez contacté(e) par la Direction des Ressources Humaines
            dans les plus brefs délais.
          </p>

          <div className="rounded-2xl bg-white/5 border border-white/10 p-5 mb-8 text-sm space-y-3">
            <p className="text-white/50 text-xs uppercase tracking-wider font-semibold mb-2">Nos coordonnées</p>
            <div className="flex items-center justify-center gap-2 text-blue-200/70">
              <Mail className="w-4 h-4 text-blue-400" />
              <span>supportrecrut@gmail.com</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-blue-200/70">
              <Phone className="w-4 h-4 text-blue-400" />
              <span>WhatsApp / Wave : 2250767554748</span>
            </div>
          </div>

          <button
            onClick={onHome}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-semibold text-base shadow-lg shadow-blue-500/25 transition-all hover:-translate-y-0.5 hover:shadow-blue-500/40"
          >
            <Home className="w-5 h-5" />
            Retour à l'accueil
          </button>
        </div>
      </main>

      <footer className="border-t border-white/10 bg-slate-900/80">
        <div className="max-w-3xl mx-auto px-4 py-4 text-center text-blue-300/40 text-xs">
          Port Autonome d'Abidjan &mdash; République de Côte d'Ivoire
        </div>
      </footer>
    </div>
  );
}
