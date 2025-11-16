// src/components/Layout.tsx

import { ReactNode } from "react";
import NavBar from "./NavBar";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 16px 32px" }}>
      <NavBar />
      {children}
    </div>
  );
}
