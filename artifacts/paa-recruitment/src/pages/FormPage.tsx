import { useState } from "react";
import { useLocation } from "wouter";
import { Anchor, User, Calendar, CreditCard, CheckSquare, ChevronLeft, ChevronRight } from "lucide-react";
import StepIdentity from "@/components/steps/StepIdentity";
import StepAvailability from "@/components/steps/StepAvailability";
import StepCNPS from "@/components/steps/StepCNPS";
import StepEngagement from "@/components/steps/StepEngagement";
import SuccessCard from "@/components/SuccessCard";

export type FormData = {
  employeeId: string;
  fullName: string;
  firstName: string;
  phone: string;
  emergencyName: string;
  emergencyPhone: string;
  healthIssue: string;
  availabilityDate: string;
  hasCNPS: boolean | null;
  cnpsNumber: string;
  cnpsProof: File | null;
  confirmAccuracy: boolean;
  acceptTerms: boolean;
};

const INITIAL_DATA: FormData = {
  employeeId: "",
  fullName: "",
  firstName: "",
  phone: "+225 ",
  emergencyName: "",
  emergencyPhone: "",
  healthIssue: "",
  availabilityDate: "",
  hasCNPS: null,
  cnpsNumber: "",
  cnpsProof: null,
  confirmAccuracy: false,
  acceptTerms: false,
};

const STEPS = [
  { label: "Identité", icon: User },
  { label: "Disponibilité", icon: Calendar },
  { label: "CNPS", icon: CreditCard },
  { label: "Engagement", icon: CheckSquare },
];

export default function FormPage() {
  const [, navigate] = useLocation();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<FormData>(INITIAL_DATA);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = <K extends keyof FormData>(field: K, value: FormData[K]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const goNext = () => setCurrentStep((s) => Math.min(s + 1, 3));
  const goPrev = () => setCurrentStep((s) => Math.max(s - 1, 0));

  const handleSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1800);
  };

  if (submitted) {
    return <SuccessCard onHome={() => navigate("/")} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-blue-950 to-slate-900 text-white">
      <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-slate-900 to-blue-950 border-b border-white/10 shadow-lg">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center gap-3">
          <button
            onClick={() => navigate("/")}
            className="flex items-center justify-center w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-blue-300" />
          </button>
          <div className="flex items-center justify-center w-9 h-9 rounded-full bg-blue-600/20 border border-blue-400/30">
            <Anchor className="w-4 h-4 text-blue-300" />
          </div>
          <div className="flex-1">
            <h1 className="text-sm font-bold text-white uppercase tracking-widest leading-tight">
              Port Autonome d'Abidjan
            </h1>
            <p className="text-xs text-blue-300/70">Dossier de candidature — Recrutement 2026</p>
          </div>
        </div>
      </header>

      <main className="pt-20 pb-16">
        <div className="max-w-2xl mx-auto px-4">
          <div className="mb-8">
            <div className="relative flex items-center justify-between">
              <div className="absolute left-0 right-0 top-5 h-0.5 bg-white/10" />
              <div
                className="absolute left-0 top-5 h-0.5 bg-blue-500 transition-all duration-500"
                style={{ width: `${(currentStep / (STEPS.length - 1)) * 100}%` }}
              />
              {STEPS.map((step, idx) => {
                const Icon = step.icon;
                const isActive = idx === currentStep;
                const isDone = idx < currentStep;
                return (
                  <div key={step.label} className="relative flex flex-col items-center z-10">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                        isDone
                          ? "bg-blue-600 border-blue-600"
                          : isActive
                          ? "bg-blue-700 border-blue-400 ring-2 ring-blue-400/30 ring-offset-2 ring-offset-slate-900"
                          : "bg-slate-800 border-white/10"
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${isDone || isActive ? "text-white" : "text-white/30"}`} />
                    </div>
                    <span
                      className={`mt-2 text-xs font-medium transition-colors ${
                        isActive ? "text-white" : isDone ? "text-blue-400" : "text-white/30"
                      }`}
                    >
                      {step.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 sm:p-8 shadow-xl">
            {currentStep === 0 && (
              <StepIdentity data={formData} onChange={updateField} />
            )}
            {currentStep === 1 && (
              <StepAvailability data={formData} onChange={updateField} />
            )}
            {currentStep === 2 && (
              <StepCNPS data={formData} onChange={updateField} />
            )}
            {currentStep === 3 && (
              <StepEngagement data={formData} onChange={updateField} />
            )}

            <div className="flex justify-between mt-8 gap-4">
              <button
                onClick={goPrev}
                disabled={currentStep === 0}
                className="flex items-center gap-2 px-6 py-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-white font-medium transition-all disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
                Précédent
              </button>

              {currentStep < 3 ? (
                <button
                  onClick={goNext}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-all shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30"
                >
                  Suivant
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={isSubmitting || !formData.confirmAccuracy || !formData.acceptTerms}
                  className="flex items-center gap-2 px-8 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold transition-all shadow-lg shadow-emerald-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                      </svg>
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      Soumettre le dossier
                      <CheckSquare className="w-4 h-4" />
                    </>
                  )}
                </button>
              )}
            </div>
          </div>

          <div className="mt-6 text-center text-xs text-blue-300/40">
            Vos informations sont traitées de manière strictement confidentielle.
          </div>
        </div>
      </main>

      <footer className="border-t border-white/10 bg-slate-900/80">
        <div className="max-w-3xl mx-auto px-4 py-4 text-center text-blue-300/40 text-xs">
          Contact : supportrecrut@gmail.com &nbsp;·&nbsp; WhatsApp / Wave : 2250767554748
        </div>
      </footer>
    </div>
  );
}
