"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

export default function Stats() {
  const [counts, setCounts] = useState({ users: 0, restaurants: 0 });

  useEffect(() => {
    async function fetchStats() {
      // Récupération du nombre d'utilisateurs
      const { count: userCount } = await supabase
        .from('users')
        .select('*', { count: 'exact', head: true });

      // Récupération du nombre de restaurants
      const { count: restaurantCount } = await supabase
        .from('restaurants')
        .select('*', { count: 'exact', head: true });

      setCounts({
        users: userCount || 0,
        restaurants: restaurantCount || 0,
      });
    }

    fetchStats();
  }, []);

  return (
    <div style={{ display: 'flex', gap: 24, marginBottom: 24 }}>
      <div className="card" style={{ flex: 1, padding: 24 }}>
        <div style={{ fontSize: 14, color: '#666', marginBottom: 8 }}>Restaurants partenaires</div>
        <div style={{ fontSize: 32, fontWeight: 700 }}>{counts.restaurants}</div>
      </div>
      <div className="card" style={{ flex: 1, padding: 24 }}>
        <div style={{ fontSize: 14, color: '#666', marginBottom: 8 }}>Utilisateurs inscrits</div>
        <div style={{ fontSize: 32, fontWeight: 700 }}>{counts.users}</div>
      </div>
    </div>
  );
}