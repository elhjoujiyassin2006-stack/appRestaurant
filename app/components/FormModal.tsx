"use client";

import { useState, useEffect, ChangeEvent, FormEvent } from "react";
import { supabase } from "../lib/supabaseClient";

interface FormModalProps {
  title: string;
  onClose: () => void;
  onSave: (data: any) => void;
  initialData?: any;
  entityType: "user" | "restaurant";
}

export default function FormModal({
  title,
  onClose,
  onSave,
  initialData,
  entityType
}: FormModalProps) {
  const [users, setUsers] = useState<any[]>([]);
  const [form, setForm] = useState(
    initialData ?? {
      nom: "",
      email: "",
      address: "",
      password: "",
      confirmPassword: "",
      dateDebut: "",
      dateFin: "",
      slug: "",
      logoUrl: "",
      coverImageUrl: "",
      phone: "",
      city: "",
      numberoftables: "",
      avatarUrl: "",
      role: "",
      manager: "",
    }
  );

  useEffect(() => {
    if (initialData) {
      setForm({
        nom: "",
        email: "",
        address: "",
        password: "",
        confirmPassword: "",
        dateDebut: "",
        dateFin: "",
        slug: "",
        logoUrl: "",
        coverImageUrl: "",
        phone: "",
        city: "",
        numberoftables: "",
        avatarUrl: "",
        role: "",
        manager: "",
        ...initialData,
      });
    }
  }, [initialData]);

  useEffect(() => {
    if (entityType === 'restaurant') {
      const fetchUsers = async () => {
        const { data } = await supabase.from('users').select('id, name, email');
        if (data) setUsers(data);
      };
      fetchUsers();
    }
  }, [entityType]);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (entityType === 'user' && !initialData?.id && form.password !== form.confirmPassword) {
      alert("Les mots de passe ne correspondent pas");
      return;
    }

    onSave(form);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl w-full max-w-2xl shadow-2xl max-h-[90vh] overflow-y-auto"
      >
        <h2 className="text-2xl font-bold mb-6 text-gray-800 border-b pb-2">{title}</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="mb-3">
          <label className="block text-sm font-semibold text-gray-700 mb-1">Nom</label>
          <input
            name="nom"
            placeholder="Nom"
            value={form.nom || ""}
            onChange={handleChange}
            className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
            required
          />
        </div>

        <div className="mb-3">
          <label className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email || ""}
            onChange={handleChange}
            className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
            required
          />
        </div>

        {entityType === 'restaurant' && (
          <>
            <div className="mb-3">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Slug</label>
              <input
                name="slug"
                placeholder="Slug"
                value={form.slug || ""}
                onChange={handleChange}
                className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
              />
            </div>
            <div className="mb-3">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Logo URL</label>
              <input
                name="logoUrl"
                placeholder="Logo URL"
                value={form.logoUrl || ""}
                onChange={handleChange}
                className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
              />
            </div>
            <div className="mb-3">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Image de couverture URL</label>
              <input
                name="coverImageUrl"
                placeholder="Image de couverture URL"
                value={form.coverImageUrl || ""}
                onChange={handleChange}
                className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
              />
            </div>
            <div className="mb-3">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Téléphone</label>
              <input
                name="phone"
                placeholder="Téléphone"
                value={form.phone || ""}
                onChange={handleChange}
                className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
              />
            </div>
            <div className="mb-3">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Adresse</label>
              <input
                name="address"
                placeholder="Adresse"
                value={form.address || ""}
                onChange={handleChange}
                className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
              />
            </div>
            <div className="mb-3">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Ville</label>
              <input
                name="city"
                placeholder="Ville"
                value={form.city || ""}
                onChange={handleChange}
                className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
              />
            </div>
            <div className="mb-3">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Nombre de tables</label>
              <input
                type="number"
                name="numberoftables"
                placeholder="Nombre de tables"
                value={form.numberoftables || ""}
                onChange={handleChange}
                className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
              />
            </div>
            <div className="mb-3">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Manager</label>
              <select
                name="manager"
                value={form.manager || ""}
                onChange={handleChange}
                className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
              >
                <option value="">Sélectionner un manager</option>
                {users.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name} ({u.email})
                  </option>
                ))}
              </select>
            </div>
          </>
        )}

        {entityType === 'user' && (
          <>
            <div className="mb-3">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Téléphone</label>
              <input
                name="phone"
                placeholder="Téléphone"
                value={form.phone || ""}
                onChange={handleChange}
                className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
              />
            </div>
            <div className="mb-3">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Avatar URL</label>
              <input
                name="avatarUrl"
                placeholder="Avatar URL"
                value={form.avatarUrl || ""}
                onChange={handleChange}
                className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
              />
            </div>
            <div className="mb-3">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Rôle</label>
              <select
                name="role"
                value={form.role || ""}
                onChange={handleChange}
                className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
              >
                <option value="">Sélectionner un rôle</option>
                <option value="waiter">Waiter</option>
                <option value="restaurant_admin">Restaurant Admin</option>
                <option value="kitchen_staff">Kitchen Staff</option>
                <option value="manager">Manager</option>
              </select>
            </div>
          </>
        )}

        {entityType === 'user' && !initialData?.id && (
          <>
            <div className="mb-3">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Mot de passe</label>
              <input
                type="password"
                name="password"
                placeholder="Mot de passe"
                value={form.password || ""}
                onChange={handleChange}
                className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                required
              />
            </div>
            <div className="mb-3">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Confirmer mot de passe</label>
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirmer mot de passe"
                value={form.confirmPassword || ""}
                onChange={handleChange}
                className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                required
              />
            </div>
          </>
        )}

        <div className="mb-3">
          <label className="block text-sm font-semibold text-gray-700 mb-1">Date Début (Info)</label>
          <input
            type="date"
            name="dateDebut"
            value={form.dateDebut || ""}
            onChange={handleChange}
            className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
          />
        </div>
        <div className="mb-3">
          <label className="block text-sm font-semibold text-gray-700 mb-1">Date Fin (Info)</label>
          <input
            type="date"
            name="dateFin"
            value={form.dateFin || ""}
            onChange={handleChange}
            className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
          />
        </div>
        </div>

        <div className="flex justify-end mt-8 gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 font-medium transition-colors"
          >
            Annuler
          </button>
          <button 
            type="submit" 
            className="bg-green-600 text-white px-6 py-2.5 rounded-lg hover:bg-green-700 font-medium shadow-sm transition-colors"
          >
            Enregistrer
          </button>
        </div>
      </form>
    </div>
  );
}
