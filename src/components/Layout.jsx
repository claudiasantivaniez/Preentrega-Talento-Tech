import { useState } from 'react';
import '../styles/Layout.css';

function Layout({ children }) { 
  return (
    <div>
      <header>
            <h1>Kusi - Kusi</h1>
      </header>
      <main className="main-layout">{children}</main>
      <footer> 
        © 2025 Tienda Online - Todos los derechos reservados
      </footer>
    </div>
  );
} export default Layout