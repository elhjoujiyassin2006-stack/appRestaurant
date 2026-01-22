"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function TopBar() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      const q = query.trim();
      if (!q) return;
      router.push(`/?q=${encodeURIComponent(q)}`);
    }
  };

  return (
    <div className="topbar" style={{ paddingLeft: 24, paddingRight: 24 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{ fontSize: 20, fontWeight: 700 }}>Statistiques & Activité</div>
        <div style={{ flex: 1 }} />
        <div style={{ position: 'relative', width: 420 }}>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Rechercher..."
            style={{ width: '100%', padding: '10px 12px', borderRadius: 12, border: '1px solid #eee' }}
            aria-label="Recherche"
          />
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 12 }}>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontWeight: 700 }}>Administrateur Swipyeat</div>
          <div style={{ fontSize: 12, opacity: 0.7 }}>Super Admin</div>
        </div>
        <img src="/swipyeat-logo.png" alt="Swipyeat" style={{ width: 36, height: 36, objectFit: 'cover', borderRadius: 6 }} />
      </div>
    </div>
  );
}
