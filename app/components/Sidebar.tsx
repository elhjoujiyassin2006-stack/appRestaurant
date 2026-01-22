"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Sidebar() {
  const pathname = usePathname();
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!pathname) return;
    if (pathname.startsWith("/users")) setActive("users");
    else if (pathname.startsWith("/restaurants")) setActive("restaurants");
    else setActive("dashboard");
  }, [pathname]);

  const handleLogout = () => {
    console.log("Déconnexion");
    // À implémenter : appel API de déconnexion et redirection
    // router.push("/login"); ou window.location.href = "/login";
  };

  const nav = [
    // { key: "dashboard", href: "/", emoji: "🏠", label: "Tableau de bord" },
    { key: "statistics", href: "/", emoji: "📊", label: "Statistiques" },
    { key: "users", href: "/users", emoji: "👥", label: "Utilisateurs" },
    { key: "restaurants", href: "/restaurants", emoji: "🍽️", label: "Restaurants" },
  ];

  const baseStyle: any = { color: "#111", padding: "12px 14px", borderRadius: 12, textDecoration: "none", display: "flex", alignItems: "center", gap: 10 };
  const activeStyle: any = { color: "#559701", background: "rgba(85, 151, 1, 0.08)", fontWeight: 600 };

  return (
    <aside style={{ width: 260, background: '#fff', color: '#111', minHeight: '100vh', padding: 18, boxSizing: 'border-box', borderRight: '1px solid #f1f1f1' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
        <img src="/swipyeat-logo.png" alt="Swipyeat" style={{ width: 40, height: 40, borderRadius: 8, objectFit: 'cover' }} />
        <div>
          <div style={{ fontWeight: 800 }}>Swipyeat</div>
          <div style={{ fontSize: 12, opacity: 0.7 }}>Administrateur</div>
        </div>
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {nav.map((item) => (
          <Link
            key={item.key}
            href={item.href}
            onClick={() => setActive(item.key)}
            style={Object.assign({}, baseStyle, active === item.key ? activeStyle : item.key === 'dashboard' && active === null ? { background: '#f7f9fb' } : {})}
          >
            <span>{item.emoji}</span>
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>

      <div style={{ marginTop: 30, borderTop: '1px dashed #f1f1f1', paddingTop: 18 }}>
        <button 
          onClick={handleLogout}
          style={{ width: '100%', fontSize: 13, color: '#888', background: 'transparent', border: 'none', cursor: 'pointer', padding: '8px 14px', borderRadius: 8, textAlign: 'left', transition: 'color 0.2s' }}
          onMouseEnter={(e) => (e.currentTarget.style.color = '#111')}
          onMouseLeave={(e) => (e.currentTarget.style.color = '#888')}
        >
          Déconnexion
        </button>
      </div>
    </aside>
  );
}
