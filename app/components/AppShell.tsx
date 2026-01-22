"use client";

import React from "react";
import Sidebar from "./Sidebar";
import TopBar from "./TopBar";

interface AppShellProps {
  children: React.ReactNode;
}

export default function AppShell({ children }: AppShellProps) {
  return (
    <div style={{display:'flex'}}>
      <aside style={{flex:'0 0 auto'}}>
        <Sidebar />
      </aside>

      <main style={{flex:1, minHeight:'100vh'}}>
        <TopBar />
        <div style={{padding:16}}>{children}</div>
      </main>
    </div>
  );
}
