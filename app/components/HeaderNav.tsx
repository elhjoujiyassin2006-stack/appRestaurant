"use client";

import Link from "next/link";

export default function HeaderNav() {
  return (
    <header style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12}}>
      <div style={{display:'flex', alignItems:'center', gap:12}}>
        <div style={{width:36, height:36, borderRadius:8, background:'var(--swipe-green)'}} />
        {/* <h2 style={{margin:0}}>SwipYEat Admin</h2> */}
      </div>

      {/*<nav style={{display:'flex', gap:8}}>
        <Link href="/" className="link">Dashboard</Link>
        <Link href="/restaurants" className="link">Restaurants</Link>
        <Link href="/users" className="link">Users</Link>
      </nav>*/}
    </header>
  );
}
