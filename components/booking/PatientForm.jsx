import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function PatientForm({ data, onChange }) {
  const update = (field, value) => onChange({ ...data, [field]: value });

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="patient_name" className="text-base font-medium">
          Nome e Cognome *
        </Label>
        <Input
          id="patient_name"
          placeholder="Es. Mario Rossi"
          value={data.patient_name || ""}
          onChange={(e) => update("patient_name", e.target.value)}
          className="mt-1.5 text-base py-5"
        />
      </div>
      <div>
        <Label htmlFor="patient_phone" className="text-base font-medium">
          Numero di Telefono *
        </Label>
        <Input
          id="patient_phone"
          type="tel"
          placeholder="Es. 333 1234567"
          value={data.patient_phone || ""}
          onChange={(e) => update("patient_phone", e.target.value)}
          className="mt-1.5 text-base py-5"
        />
      </div>
    </div>
  );
}