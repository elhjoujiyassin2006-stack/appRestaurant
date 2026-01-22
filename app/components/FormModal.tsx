"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import { FormData } from "@/types/FormData";

interface FormModalProps {
  title: string;
  onClose: () => void;
  // called with form values when user submits
  onSave?: (data: FormData) => void;
  // optional initial data for editing
  initialData?: FormData;
}

export default function FormModal({
  title,
  onClose,
  onSave,
  initialData,
}: FormModalProps) {
  const [form, setForm] = useState<FormData>(
    initialData ?? {
      nom: "",
      dateDebut: "",
      dateFin: "",
      email: "",
      password: "",
      confirmPassword: "",
    }
  );

  const handleChange = (
    e: ChangeEvent<HTMLInputElement>
  ): void => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      alert("Les mots de passe ne correspondent pas");
      return;
    }

    // call optional onSave so parent can update state
    if (onSave) onSave(form);
    else console.log(form);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded w-96"
      >
        <h2 className="text-lg font-bold mb-4">
          {title}
        </h2>

        <input 
          name="nom" 
          placeholder="Nom" 
          value={form.nom}
          onChange={handleChange} 
          className="w-full p-2 border border-gray-300 rounded mb-3"
        />
        <input 
          type="date" 
          name="dateDebut" 
          value={form.dateDebut}
          onChange={handleChange} 
          className="w-full p-2 border border-gray-300 rounded mb-3"
        />
        <input 
          type="date" 
          name="dateFin" 
          value={form.dateFin}
          onChange={handleChange} 
          className="w-full p-2 border border-gray-300 rounded mb-3"
        />
        <input 
          type="email" 
          name="email" 
          placeholder="Email" 
          value={form.email}
          onChange={handleChange} 
          className="w-full p-2 border border-gray-300 rounded mb-3"
        />
        <input 
          type="password" 
          name="password" 
          placeholder="Mot de passe" 
          value={form.password}
          onChange={handleChange} 
          className="w-full p-2 border border-gray-300 rounded mb-3"
        />
        <input 
          type="password" 
          name="confirmPassword" 
          placeholder="Confirmer mot de passe" 
          value={form.confirmPassword}
          onChange={handleChange} 
          className="w-full p-2 border border-gray-300 rounded mb-3"
        />

        <div className="flex justify-between mt-4 gap-2">
          <button 
            type="submit" 
            className="bg-green-600 text-white px-4 py-2 rounded flex-1"
          >
            Enregistrer
          </button>
          <button
            type="button"
            onClick={onClose}
            className="bg-red-600 text-white px-4 py-2 rounded flex-1"
          >
            Annuler
          </button>
        </div>
      </form>
    </div>
  );
}
