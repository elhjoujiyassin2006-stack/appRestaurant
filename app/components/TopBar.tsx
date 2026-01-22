"use client";

export default function TopBar() {
  return (
    <div className="topbar" style={{ paddingLeft: 24, paddingRight: 24 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{ fontSize: 20, fontWeight: 700 }}>Statistiques & Activité</div>
        <div style={{ flex: 1 }} />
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
