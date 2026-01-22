"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import FormModal from "./FormModal";
import { supabase } from "../lib/supabaseClient";

type Restaurant = {
  id: string;
  nom: string;
  dateDebut: string;
  dateFin: string;
  email: string;
};

// Fonction pour générer un ID unique compatible partout
function generateUUID() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    var r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

export default function RestaurantList() {
  // mock initial restaurants; will be replaced by localStorage if present
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);

  const searchParams = useSearchParams();
  const q = searchParams.get("q") || "";

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [modalInitial, setModalInitial] = useState<any | undefined>(undefined);
  const [qrData, setQrData] = useState<string | null>(null);

  function handleAdd() {
    setEditingId(null);
    setModalInitial(undefined);
    setShowModal(true);
  }

  // Charger les données depuis Supabase
  useEffect(() => {
    async function fetchRestaurants() {
      // On récupère les restaurants et leurs abonnements pour avoir les dates
      const { data, error } = await supabase
        .from('restaurants')
        .select('*, subscriptions(started_at, ends_at)');

      if (error) {
        console.error("Erreur lors du chargement:", error);
      } else if (data) {
        const mappedData: Restaurant[] = data.map((r: any) => ({
          id: r.id,
          nom: r.name, // Mapping 'name' de la DB vers 'nom' du composant
          email: r.email || "",
          dateDebut: r.subscriptions?.[0]?.started_at?.split('T')[0] || "",
          dateFin: r.subscriptions?.[0]?.ends_at?.split('T')[0] || "",
        }));
        setRestaurants(mappedData);
      }
    }
    fetchRestaurants();
  }, []);

  function handleEdit(r: Restaurant) {
    setEditingId(r.id);
    setModalInitial({ ...r, password: "", confirmPassword: "" });
    setShowModal(true);
  }

  async function handleDelete(id: string) {
    if (!confirm("Supprimer ce restaurant ?")) return;
    
    const { error } = await supabase.from('restaurants').delete().eq('id', id);
    if (error) {
      alert("Erreur lors de la suppression");
      console.error(error);
    } else {
      setRestaurants(restaurants.filter(r => r.id !== id));
    }
  }

  async function handleSave(data: any) {
    if (editingId) {
      // Mise à jour
      const { error } = await supabase
        .from('restaurants')
        .update({ name: data.nom, email: data.email, address: "Adresse par défaut" }) // Ajoutez les champs manquants si nécessaire
        .eq('id', editingId);

      if (!error) {
        // Rechargement simple ou mise à jour locale optimiste
        setRestaurants(restaurants.map(r => r.id === editingId ? { ...r, nom: data.nom, email: data.email } : r));
      }
    } else {
      // Création
      const { data: newResto, error } = await supabase
        .from('restaurants')
        .insert([{ 
          id: generateUUID(), // Ajout de l'ID obligatoire
          name: data.nom, 
          email: data.email, 
          address: "Adresse par défaut", 
          slug: data.nom.toLowerCase().replace(/ /g, '-') + Date.now() 
        }])
        .select()
        .single();

      if (!error && newResto) {
        const newR: Restaurant = { id: newResto.id, nom: newResto.name, email: newResto.email, dateDebut: "", dateFin: "" };
        setRestaurants([newR, ...restaurants]);
      } else {
        console.error(error);
      }
    }
  }

  function handleGenerateQR(r: Restaurant) {
    // use external QR API to create an image (avoids extra dependency)
    const payload = encodeURIComponent(`Restaurant:${r.nom};email:${r.email}`);
    const url = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${payload}`;
    setQrData(url);
  }

  return (
    <div>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12}}>
        <h3>Restaurants</h3>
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
            {restaurants.filter(r => 
              r.nom.toLowerCase().includes(q.toLowerCase()) || 
              r.email.toLowerCase().includes(q.toLowerCase())
            ).map(r => (
              <tr key={r.id}>
                <td>{r.nom}</td>
                <td>{r.email}</td>
                <td>{r.dateDebut}</td>
                <td>{r.dateFin}</td>
                <td className="actions">
                  <button className="btn btn-secondary" onClick={() => handleEdit(r)}>Modifier</button>
                  <button className="btn btn-danger" onClick={() => handleDelete(r.id)}>Supprimer</button>
                  <button className="btn btn-warning" onClick={() => handleGenerateQR(r)}>QR</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <FormModal
          title={editingId ? "Modifier Restaurant" : "Ajouter Restaurant"}
          onClose={() => setShowModal(false)}
          onSave={(data)=>{ handleSave(data); setShowModal(false); }}
          initialData={modalInitial}
        />
      )}

      {qrData && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="card" style={{width:360, textAlign:'center'}}>
            <h4>QR Code</h4>
            <div style={{width:300,height:300, margin:'12px auto', display:'flex',alignItems:'center',justifyContent:'center'}}>
              <img src={qrData} alt="QR code" style={{width:260,height:260}} />
            </div>
            <div style={{display:'flex', gap:8, justifyContent:'center'}}>
              <button className="btn btn-primary" onClick={() => setQrData(null)}>Fermer</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
