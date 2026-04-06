import { useLocation } from "wouter";
import { Anchor, Ship, CheckCircle, Briefcase, Clock, Shield, PenLine } from "lucide-react";

export default function Index() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-blue-950 to-slate-900 text-white">
      <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-slate-900 to-blue-950 border-b border-white/10 shadow-lg">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-600/20 border border-blue-400/30">
            <Anchor className="w-5 h-5 text-blue-300" />
          </div>
          <div className="flex-1">
            <h1 className="text-sm font-bold tracking-widest text-white uppercase leading-tight">
              Port Autonome d'Abidjan
            </h1>
            <p className="text-xs text-blue-300/80">Direction des Ressources Humaines · République de Côte d'Ivoire</p>
          </div>
          <span className="hidden sm:inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-400/30">
            Recrutement 2026
          </span>
        </div>
      </header>

      <main className="pt-16 pb-16">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex flex-col items-center justify-center min-h-[80vh] py-12">
            <div className="animate-fade-in-up text-center mb-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/15 border border-amber-400/25 text-amber-300 text-sm font-medium mb-8">
                <Ship className="w-4 h-4" />
                Campagne de recrutement 2026
              </div>

              <div className="w-20 h-20 rounded-full bg-emerald-500/20 border-2 border-emerald-400/40 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-500/10">
                <CheckCircle className="w-10 h-10 text-emerald-400" />
              </div>

              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 leading-tight">
                Félicitations, vous êtes<br />
                <span className="text-emerald-400">présélectionné(e) !</span>
              </h2>

              <p className="text-blue-200/80 text-lg max-w-xl mx-auto leading-relaxed mb-8">
                Vous avez été retenu(e) pour poursuivre le processus de recrutement au{" "}
                <span className="text-white font-semibold">Port Autonome d'Abidjan</span>.
                Veuillez compléter votre dossier en remplissant le formulaire ci-dessous.
              </p>

              <button
                onClick={() => navigate("/formulaire")}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white font-semibold text-lg shadow-lg shadow-blue-500/25 transition-all duration-200 hover:shadow-blue-500/40 hover:-translate-y-0.5"
              >
                <PenLine className="w-5 h-5" />
                Accéder au formulaire
              </button>
            </div>

            <div className="animate-fade-in-up-delay-2 grid grid-cols-1 sm:grid-cols-3 gap-4 mt-16 w-full max-w-3xl">
              <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 text-center hover:bg-white/8 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-blue-600/20 flex items-center justify-center mx-auto mb-4">
                  <Briefcase className="w-6 h-6 text-blue-400" />
                </div>
                <h3 className="font-semibold text-white mb-1">Stage professionnel</h3>
                <p className="text-blue-300/70 text-sm">Durée de 3 à 6 mois</p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 text-center hover:bg-white/8 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-emerald-600/20 flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-6 h-6 text-emerald-400" />
                </div>
                <h3 className="font-semibold text-white mb-1">Inscription rapide</h3>
                <p className="text-blue-300/70 text-sm">Formulaire en 4 étapes</p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 text-center hover:bg-white/8 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-purple-600/20 flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="font-semibold text-white mb-1">Données sécurisées</h3>
                <p className="text-blue-300/70 text-sm">Informations strictement confidentielles</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-white/10 bg-slate-900/80">
        <div className="max-w-5xl mx-auto px-4 py-6 text-center text-blue-300/50 text-xs">
          <p>Port Autonome d'Abidjan &mdash; Direction des Ressources Humaines</p>
          <p className="mt-1">
            Contact : supportrecrut@gmail.com &nbsp;·&nbsp; WhatsApp / Wave : 2250767554748
          </p>
        </div>
      </footer>
    </div>
  );
}
