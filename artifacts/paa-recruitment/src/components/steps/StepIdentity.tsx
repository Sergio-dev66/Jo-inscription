import { User } from "lucide-react";
import { FormData } from "@/pages/FormPage";

interface Props {
  data: FormData;
  onChange: <K extends keyof FormData>(field: K, value: FormData[K]) => void;
}

export default function StepIdentity({ data, onChange }: Props) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-blue-600/20 flex items-center justify-center">
          <User className="w-5 h-5 text-blue-400" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-white">Identité</h2>
          <p className="text-sm text-blue-300/60">Étape 1 sur 4 — Informations personnelles</p>
        </div>
      </div>

      <div className="space-y-5">
        <Field label="ID Employé" required>
          <input
            type="text"
            placeholder="PAA-03-123"
            value={data.employeeId}
            onChange={(e) => onChange("employeeId", e.target.value)}
            className="input-field"
          />
        </Field>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Nom de famille" required>
            <input
              type="text"
              placeholder="KOUASSI"
              value={data.fullName}
              onChange={(e) => onChange("fullName", e.target.value)}
              className="input-field"
            />
          </Field>
          <Field label="Prénom" required>
            <input
              type="text"
              placeholder="Jean"
              value={data.firstName}
              onChange={(e) => onChange("firstName", e.target.value)}
              className="input-field"
            />
          </Field>
        </div>

        <Field label="Téléphone mobile" required>
          <input
            type="tel"
            placeholder="+225 0700000000"
            value={data.phone}
            onChange={(e) => onChange("phone", e.target.value)}
            className="input-field"
          />
        </Field>

        <div className="mt-6 pt-5 border-t border-white/10">
          <p className="text-sm font-semibold text-white/70 mb-4">Personne à prévenir en cas d'urgence</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Nom complet">
              <input
                type="text"
                placeholder="TRAORÉ Marie"
                value={data.emergencyName}
                onChange={(e) => onChange("emergencyName", e.target.value)}
                className="input-field"
              />
            </Field>
            <Field label="Téléphone">
              <input
                type="tel"
                placeholder="+225 0700000000"
                value={data.emergencyPhone}
                onChange={(e) => onChange("emergencyPhone", e.target.value)}
                className="input-field"
              />
            </Field>
          </div>
        </div>
      </div>

      <style>{`
        .input-field {
          width: 100%;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 0.75rem;
          padding: 0.625rem 0.875rem;
          color: white;
          font-size: 0.9rem;
          outline: none;
          transition: border-color 0.2s, background 0.2s;
        }
        .input-field::placeholder {
          color: rgba(147,197,253,0.35);
        }
        .input-field:focus {
          border-color: rgba(96,165,250,0.6);
          background: rgba(255,255,255,0.08);
        }
      `}</style>
    </div>
  );
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-medium text-blue-200/80 mb-1.5">
        {label}
        {required && <span className="text-red-400 ml-1">*</span>}
      </label>
      {children}
    </div>
  );
}
