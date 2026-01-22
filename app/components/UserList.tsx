"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import FormModal from "./FormModal";
import { supabase } from "../lib/supabaseClient";

type User = {
  id: string;
  nom: string;
  dateDebut: string;
  dateFin: string;
  email: string;
};

export default function UserList() {
  const [users, setUsers] = useState<User[]>([]);

  const searchParams = useSearchParams();
  const q = searchParams.get("q") || "";

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [modalInitial, setModalInitial] = useState<any | undefined>(undefined);

  function handleAdd() {
    setEditingId(null);
    setModalInitial(undefined);
    setShowModal(true);
  }

  useEffect(() => {
    async function fetchUsers() {
      const { data, error } = await supabase
        .from('users')
        .select('*');

      if (error) {
        console.error("Erreur chargement users:", error);
      } else if (data) {
        const mappedUsers: User[] = data.map((u: any) => ({
          id: u.id,
          nom: u.name,
          email: u.email,
          dateDebut: u.created_at?.split('T')[0] || "", // Utilisation de created_at comme date de début
          dateFin: "" // Pas de date de fin explicite dans la table users standard
        }));
        setUsers(mappedUsers);
      }
    }
    fetchUsers();
  }, []);

  function handleEdit(u: User) {
    setEditingId(u.id);
    setModalInitial({ ...u, password: "", confirmPassword: "" });
    setShowModal(true);
  }

  async function handleDelete(id: string) {
    if (!confirm("Supprimer cet utilisateur ?")) return;
    
    // Note: La suppression d'un utilisateur lié à auth.users peut nécessiter l'API admin de Supabase
    const { error } = await supabase.from('users').delete().eq('id', id);
    if (error) {
      console.error(error);
      alert("Erreur lors de la suppression (vérifiez les permissions)");
    } else {
      setUsers(users.filter(u => u.id !== id));
    }
  }

  async function handleSave(data: any) {
    if (editingId) {
      const { error } = await supabase
        .from('users')
        .update({ name: data.nom, email: data.email })
        .eq('id', editingId);
        
      if (!error) {
        setUsers(users.map(u => u.id === editingId ? { ...u, nom: data.nom, email: data.email } : u));
      }
    } else {
      // 1. Création de l'utilisateur via Supabase Auth
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: data.email,
        password: data.password, // Le mot de passe vient du formulaire
        options: {
          data: { name: data.nom } // On stocke le nom dans les métadonnées
        }
      });

      if (authError) {
        console.error("Erreur Auth:", authError);
        alert("Erreur lors de l'inscription : " + authError.message);
        return;
      }

      if (authData.user) {
        // 2. Insertion dans la table publique 'users' avec l'ID généré par Auth
        const newId = authData.user.id;
        await supabase.from('users').insert([{ id: newId, name: data.nom, email: data.email }]);

        // 3. Mise à jour de l'affichage
        const newU: User = {
          id: newId,
          nom: data.nom,
          email: data.email,
          dateDebut: new Date().toISOString().split('T')[0],
          dateFin: ""
        };
        setUsers([newU, ...users]);
      }
    }
  }

  return (
    <div>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12}}>
        <h3>Users</h3>
        <div style={{display:'flex', gap:8}}>
          <button onClick={handleAdd} className="btn btn-primary">Ajouter</button>
        </div>
      </div>
      <div className="card-table">
        <table className="table">
          <thead>
            <tr>
              <th>Nom</th>
              <th>Email</th>
              <th>Début</th>
              <th>Fin</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.filter(u => 
              u.nom.toLowerCase().includes(q.toLowerCase()) || 
              u.email.toLowerCase().includes(q.toLowerCase())
            ).map(u => (
              <tr key={u.id}>
                <td>{u.nom}</td>
                <td>{u.email}</td>
                <td>{u.dateDebut}</td>
                <td>{u.dateFin}</td>
                <td className="actions">
                  <button className="btn btn-secondary" onClick={() => handleEdit(u)}>Modifier</button>
                  <button className="btn btn-danger" onClick={() => handleDelete(u.id)}>Supprimer</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <FormModal
          title={editingId ? "Modifier User" : "Ajouter User"}
          onClose={() => setShowModal(false)}
          onSave={(data)=>{ handleSave(data); setShowModal(false); }}
          initialData={modalInitial}
        />
      )}
    </div>
  );
}
