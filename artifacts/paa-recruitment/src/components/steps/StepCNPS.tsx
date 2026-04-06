import { useState, useRef } from "react";
import { CreditCard, Upload, X, FileText, CheckCircle, XCircle } from "lucide-react";
import { FormData } from "@/pages/FormPage";

interface Props {
  data: FormData;
  onChange: <K extends keyof FormData>(field: K, value: FormData[K]) => void;
}

export default function StepCNPS({ data, onChange }: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const handleFile = (file: File | null) => {
    onChange("cnpsProof", file);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-purple-600/20 flex items-center justify-center">
          <CreditCard className="w-5 h-5 text-purple-400" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-white">CNPS</h2>
          <p className="text-sm text-blue-300/60">Étape 3 sur 4 — Caisse Nationale de Prévoyance Sociale</p>
        </div>
      </div>

      <div className="mb-6">
        <p className="text-sm font-medium text-blue-200/80 mb-3">Avez-vous une carte CNPS ?</p>
        <div className="flex gap-3">
          <button
            onClick={() => onChange("hasCNPS", true)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl border text-sm font-semibold transition-all ${
              data.hasCNPS === true
                ? "bg-emerald-600/25 border-emerald-400/50 text-emerald-300"
                : "bg-white/5 border-white/10 text-white/60 hover:bg-white/10"
            }`}
          >
            <CheckCircle className="w-4 h-4" />
            OUI
          </button>
          <button
            onClick={() => onChange("hasCNPS", false)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl border text-sm font-semibold transition-all ${
              data.hasCNPS === false
                ? "bg-red-600/20 border-red-400/40 text-red-300"
                : "bg-white/5 border-white/10 text-white/60 hover:bg-white/10"
            }`}
          >
            <XCircle className="w-4 h-4" />
            NON
          </button>
        </div>
      </div>

      {data.hasCNPS === true && (
        <div>
          <label className="block text-sm font-medium text-blue-200/80 mb-1.5">
            Numéro CNPS <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            placeholder="Ex: CI-2024-00000"
            value={data.cnpsNumber}
            onChange={(e) => onChange("cnpsNumber", e.target.value)}
            className="w-full bg-white/5 border border-white/12 rounded-xl px-3.5 py-2.5 text-white text-sm placeholder:text-blue-300/30 focus:outline-none focus:border-blue-400/60 focus:bg-white/8 transition-all"
            style={{ borderColor: "rgba(255,255,255,0.12)" }}
          />
        </div>
      )}

      {data.hasCNPS === false && (
        <div className="space-y-5">
          <div className="rounded-xl bg-amber-500/10 border border-amber-400/20 p-4">
            <p className="text-sm font-semibold text-amber-300 mb-2">Frais de dossier CNPS : 14 500 FCFA</p>
            <p className="text-xs text-amber-200/70 leading-relaxed mb-3">
              Ces frais correspondent à l'ouverture et au traitement de votre dossier auprès de la
              Caisse Nationale de Prévoyance Sociale (CNPS) en Côte d'Ivoire.
            </p>
            <div className="flex items-center gap-2 text-xs text-amber-200/90 font-medium">
              <span>Paiement via WhatsApp / Wave :</span>
              <span className="font-bold text-white">2250767554748</span>
            </div>
          </div>

          <div>
            <p className="text-sm font-medium text-blue-200/80 mb-2">Preuve de paiement</p>
            <div
              onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={onDrop}
              onClick={() => !data.cnpsProof && fileInputRef.current?.click()}
              className={`relative rounded-xl border-2 border-dashed p-6 text-center transition-all cursor-pointer ${
                dragging
                  ? "border-blue-400/60 bg-blue-500/10"
                  : data.cnpsProof
                  ? "border-emerald-400/40 bg-emerald-500/10 cursor-default"
                  : "border-white/15 bg-white/3 hover:border-white/25 hover:bg-white/6"
              }`}
            >
              {data.cnpsProof ? (
                <div className="flex items-center justify-center gap-3">
                  <FileText className="w-6 h-6 text-emerald-400" />
                  <div className="text-left">
                    <p className="text-sm font-medium text-emerald-300">{data.cnpsProof.name}</p>
                    <p className="text-xs text-emerald-400/60">
                      {(data.cnpsProof.size / 1024).toFixed(1)} KB
                    </p>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleFile(null); }}
                    className="ml-auto w-7 h-7 rounded-full bg-red-500/20 flex items-center justify-center hover:bg-red-500/30 transition-colors"
                  >
                    <X className="w-3.5 h-3.5 text-red-400" />
                  </button>
                </div>
              ) : (
                <>
                  <Upload className="w-8 h-8 text-blue-400/50 mx-auto mb-2" />
                  <p className="text-sm text-blue-200/60">
                    Glissez un fichier ici ou{" "}
                    <span className="text-blue-400 underline">cliquez pour parcourir</span>
                  </p>
                  <p className="text-xs text-blue-300/40 mt-1">Formats : image (JPG, PNG) ou PDF</p>
                </>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,.pdf"
                className="hidden"
                onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
              />
            </div>
          </div>
        </div>
      )}

      {data.hasCNPS === null && (
        <div className="rounded-xl bg-white/3 border border-white/8 p-6 text-center text-blue-300/40 text-sm">
          Veuillez sélectionner une option ci-dessus pour continuer.
        </div>
      )}
    </div>
  );
}
