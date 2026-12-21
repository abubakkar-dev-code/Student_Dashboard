import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/main/Sidebar";
import Navbar from "../components/main/Navbar";

const MainLayout = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f5f7f8] text-[#18324b] lg:flex">
      <Sidebar open={menuOpen} onNavigate={() => setMenuOpen(false)} />
      {menuOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-30 bg-slate-950/40 lg:hidden"
        />
      )}
      <div className="min-w-0 flex-1">
        <Navbar onMenuClick={() => setMenuOpen((open) => !open)} />
        <main className="mx-auto w-full max-w-[1440px] px-4 pb-10 pt-6 sm:px-7 lg:px-10 lg:pt-9">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
