"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "./lib/supabaseClient";
// Header is now provided by layout/sidebar
import StatsCard from "@/app/components/StatsCard";
import ChartPlaceholder from "@/app/components/ChartPlaceholder";

export default function Dashboard() {
  const [counts, setCounts] = useState({ users: 0, restaurants: 0, free: 0, pro: 0 });

  useEffect(() => {
    async function fetchStats() {
      const { count: userCount } = await supabase
        .from('users')
        .select('*', { count: 'exact', head: true });

      const { count: restaurantCount } = await supabase
        .from('restaurants')
        .select('*', { count: 'exact', head: true });

      const { count: subscriptionCount } = await supabase
        .from('subscriptions')
        .select('*', { count: 'exact', head: true });

      const totalResto = restaurantCount || 0;
      const proResto = subscriptionCount || 0;

      setCounts({
        users: userCount || 0,
        restaurants: totalResto,
        free: Math.max(0, totalResto - proResto),
        pro: proResto,
      });
    }
    fetchStats();
  }, []);

  return (
    <div className="app-container">
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <div style={{fontSize:22, fontWeight:800}}>Statistiques & Activité</div>
      </div>

      <div className="stats-grid" style={{marginTop:16}}>
        <StatsCard title="Restaurants" value={counts.restaurants.toString()} gradient="linear-gradient(135deg, #559701, #7bb828)" />
        <StatsCard title="Utilisateurs" value={counts.users.toString()} gradient="linear-gradient(135deg, #f17900, #ff9f43)" />
        <StatsCard title="Restaurants Free" value={counts.free.toString()} gradient="linear-gradient(135deg, #feb700, #fcd34d)" />
        <StatsCard title="Restaurants Pro" value={counts.pro.toString()} gradient="linear-gradient(135deg, #559701, #3f6e01)" />
      </div>

      <div className="dashboard-grid" style={{marginTop:16}}>
        <div>
          <ChartPlaceholder 
            title="Répartition Abonnements" 
            data={[
              { label: "Free", value: counts.free, color: "#feb700" },
              { label: "Pro", value: counts.pro, color: "#559701" }
            ]}
          />
        </div>
        <div>
          <ChartPlaceholder 
            title="Utilisateurs vs Restaurants" 
            data={[
              { label: "Utilisateurs", value: counts.users, color: "#f17900" },
              { label: "Restaurants", value: counts.restaurants, color: "#559701" }
            ]}
          />
        </div>
      </div>
    </div>
  );
}
