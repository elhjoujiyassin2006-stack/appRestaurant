"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import FormModal from "./FormModal";
import { supabase } from "../lib/supabaseClient";

type Restaurant = {
  id: string;
  nom: string;
  address: string;
  dateDebut: string;
  dateFin: string;
  email: string;
  slug?: string;
  logoUrl?: string;
  coverImageUrl?: string;
  phone?: string;
  city?: string;
  numberoftables?: string;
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
          address: r.address || "",
          dateDebut: r.subscriptions?.[0]?.started_at?.split('T')[0] || "",
          dateFin: r.subscriptions?.[0]?.ends_at?.split('T')[0] || "",
          slug: r.slug || "",
          logoUrl: r.logo_url || "",
          coverImageUrl: r.cover_image_url || "",
          phone: r.phone || "",
          city: r.city || "",
          numberoftables: r.number_of_tables ? String(r.number_of_tables) : "",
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
    const payload = {
      name: data.nom,
      email: data.email,
      address: data.address,
      slug: data.slug || (data.nom.toLowerCase().replace(/ /g, '-') + Date.now()),
      logo_url: data.logoUrl,
      cover_image_url: data.coverImageUrl,
      phone: data.phone,
      city: data.city,
      number_of_tables: data.numberoftables ? parseInt(data.numberoftables) : null
    };

    if (editingId) {
      // Mise à jour
      const { error } = await supabase
        .from('restaurants')
        .update(payload)
        .eq('id', editingId);

      if (!error) {
        // Rechargement simple ou mise à jour locale optimiste
        setRestaurants(restaurants.map(r => r.id === editingId ? { 
          ...r, 
          nom: data.nom,
          email: data.email,
          address: data.address,
          slug: payload.slug,
          logoUrl: data.logoUrl,
          coverImageUrl: data.coverImageUrl,
          phone: data.phone,
          city: data.city,
          numberoftables: data.numberoftables
        } : r));
      } else {
        console.error(error);
        if (error.code === '23505') {
          alert("Erreur : Le slug existe déjà. Veuillez en choisir un autre.");
        } else {
          alert("Erreur lors de la modification : " + error.message);
        }
      }
    } else {
      // Création
      const { data: newResto, error } = await supabase
        .from('restaurants')
        .insert([{
          id: generateUUID(),
          ...payload
        }])
        .select()
        .single();

      if (error) {
        console.error(error);
        if (error.code === '23505') {
          alert("Erreur : Le slug existe déjà. Veuillez en choisir un autre.");
        } else {
          alert("Erreur lors de l'ajout : " + error.message);
        }
      } else if (newResto) {
        const newR: Restaurant = { 
          id: newResto.id, 
          nom: newResto.name, 
          email: newResto.email, 
          address: newResto.address, 
          dateDebut: "", 
          dateFin: "", 
          slug: newResto.slug, 
          logoUrl: newResto.logo_url, 
          coverImageUrl: newResto.cover_image_url, 
          phone: newResto.phone, 
          city: newResto.city, 
          numberoftables: newResto.number_of_tables ? String(newResto.number_of_tables) : ""
        };
        setRestaurants([newR, ...restaurants]);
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

      <div className="card-table" style={{ width: '100%', maxHeight: '75vh', overflow: 'auto' }}>
        <table className="table" style={{ width: '100%', minWidth: '1400px' }}>
          <thead>
            <tr>
              <th>Nom</th>
              <th>Slug</th>
              <th>Logo</th>
              <th>Cover</th>
              <th>Email</th>
              <th>Téléphone</th>
              <th>Tables</th>
              <th>Adresse</th>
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
                <td>{r.slug}</td>
                <td>
                  {r.logoUrl ? (
                    <img src={r.logoUrl} alt="Logo" style={{width: 32, height: 32, objectFit: 'cover', borderRadius: 4}} />
                  ) : (
                    <span style={{color: '#999'}}>-</span>
                  )}
                </td>
                <td>
                  {r.coverImageUrl ? (
                    <img src={r.coverImageUrl} alt="Cover" style={{width: 48, height: 32, objectFit: 'cover', borderRadius: 4}} />
                  ) : (
                    <span style={{color: '#999'}}>-</span>
                  )}
                </td>
                <td>{r.email}</td>
                <td>{r.phone}</td>
                <td>{r.numberoftables}</td>
                <td>{r.address}</td>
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
          entityType="restaurant"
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
