import { CheckSquare } from "lucide-react";
import { FormData } from "@/pages/FormPage";

interface Props {
  data: FormData;
  onChange: <K extends keyof FormData>(field: K, value: FormData[K]) => void;
}

export default function StepEngagement({ data, onChange }: Props) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-amber-600/20 flex items-center justify-center">
          <CheckSquare className="w-5 h-5 text-amber-400" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-white">Engagement</h2>
          <p className="text-sm text-blue-300/60">Étape 4 sur 4 — Confirmation finale</p>
        </div>
      </div>

      <div className="rounded-xl bg-white/4 border border-white/10 p-5 mb-6">
        <h3 className="text-sm font-semibold text-white mb-3">Récapitulatif de votre dossier</h3>
        <div className="space-y-2 text-sm">
          <Row label="Nom complet" value={`${data.firstName} ${data.fullName}`.trim() || "—"} />
          <Row label="ID Employé" value={data.employeeId || "—"} />
          <Row label="Téléphone" value={data.phone || "—"} />
          <Row label="Disponibilité" value={data.availabilityDate || "—"} />
          <Row label="Carte CNPS" value={data.hasCNPS === true ? "Oui" : data.hasCNPS === false ? "Non" : "—"} />
          {data.hasCNPS === true && (
            <Row label="N° CNPS" value={data.cnpsNumber || "—"} />
          )}
          {data.hasCNPS === false && (
            <Row label="Preuve de paiement" value={data.cnpsProof ? data.cnpsProof.name : "Non fournie"} />
          )}
        </div>
      </div>

      <div className="space-y-4">
        <label className="flex items-start gap-3 cursor-pointer group">
          <div
            onClick={() => onChange("confirmAccuracy", !data.confirmAccuracy)}
            className={`mt-0.5 w-5 h-5 rounded flex items-center justify-center border-2 flex-shrink-0 transition-all ${
              data.confirmAccuracy
                ? "bg-blue-600 border-blue-500"
                : "bg-white/5 border-white/20 group-hover:border-white/40"
            }`}
          >
            {data.confirmAccuracy && (
              <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            )}
          </div>
          <span className="text-sm text-blue-200/80 leading-relaxed">
            Je confirme l'exactitude des informations fournies dans ce dossier et m'engage à fournir les
            justificatifs correspondants si demandé.
          </span>
        </label>

        <label className="flex items-start gap-3 cursor-pointer group">
          <div
            onClick={() => onChange("acceptTerms", !data.acceptTerms)}
            className={`mt-0.5 w-5 h-5 rounded flex items-center justify-center border-2 flex-shrink-0 transition-all ${
              data.acceptTerms
                ? "bg-blue-600 border-blue-500"
                : "bg-white/5 border-white/20 group-hover:border-white/40"
            }`}
          >
            {data.acceptTerms && (
              <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            )}
          </div>
          <span className="text-sm text-blue-200/80 leading-relaxed">
            J'accepte les conditions générales d'utilisation et la politique de confidentialité du
            Port Autonome d'Abidjan concernant le traitement de mes données personnelles.
          </span>
        </label>
      </div>

      {(!data.confirmAccuracy || !data.acceptTerms) && (
        <p className="mt-4 text-xs text-amber-400/70 text-center">
          Veuillez cocher les deux cases pour pouvoir soumettre votre dossier.
        </p>
      )}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <span className="text-white/40">{label}</span>
      <span className="text-white/90 text-right">{value}</span>
    </div>
  );
}
