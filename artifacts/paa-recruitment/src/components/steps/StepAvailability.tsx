import { Calendar } from "lucide-react";
import { FormData } from "@/pages/FormPage";

interface Props {
  data: FormData;
  onChange: <K extends keyof FormData>(field: K, value: FormData[K]) => void;
}

export default function StepAvailability({ data, onChange }: Props) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-emerald-600/20 flex items-center justify-center">
          <Calendar className="w-5 h-5 text-emerald-400" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-white">Disponibilité</h2>
          <p className="text-sm text-blue-300/60">Étape 2 sur 4 — Date de prise de poste</p>
        </div>
      </div>

      <div className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-blue-200/80 mb-1.5">
            Problème de santé <span className="text-blue-300/40 font-normal">(optionnel)</span>
          </label>
          <textarea
            rows={3}
            placeholder="Décrivez brièvement tout problème de santé pertinent..."
            value={data.healthIssue}
            onChange={(e) => onChange("healthIssue", e.target.value)}
            className="w-full bg-white/5 border border-white/12 rounded-xl px-3.5 py-2.5 text-white text-sm placeholder:text-blue-300/30 focus:outline-none focus:border-blue-400/60 focus:bg-white/8 resize-none transition-all"
            style={{ borderColor: "rgba(255,255,255,0.12)" }}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-blue-200/80 mb-1.5">
            Date de disponibilité <span className="text-red-400">*</span>
          </label>
          <input
            type="date"
            value={data.availabilityDate}
            onChange={(e) => onChange("availabilityDate", e.target.value)}
            className="w-full bg-white/5 border border-white/12 rounded-xl px-3.5 py-2.5 text-white text-sm focus:outline-none focus:border-blue-400/60 focus:bg-white/8 transition-all"
            style={{
              borderColor: "rgba(255,255,255,0.12)",
              colorScheme: "dark",
            }}
          />
        </div>

        <div className="rounded-xl bg-sky-600/10 border border-sky-400/20 p-4 mt-6">
          <p className="text-xs font-semibold text-sky-300 uppercase tracking-wider mb-3">Informations sur la rémunération</p>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-sky-200/80">Indemnité de stage</span>
              <span className="text-sm font-semibold text-white">40 000 – 80 000 FCFA</span>
            </div>
            <div className="w-full h-px bg-sky-400/10" />
            <div className="flex items-center justify-between">
              <span className="text-sm text-sky-200/80">Salaire CDI</span>
              <span className="text-sm font-semibold text-white">100 000 – 250 000 FCFA</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
