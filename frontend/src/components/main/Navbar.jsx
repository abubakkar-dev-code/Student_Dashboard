import { useLocation } from "react-router-dom";

const Navbar = ({ onMenuClick }) => {
  const { pathname } = useLocation();
  const pageTitle = pathname === "/students" ? "Students" : "Overview";

  return (
    <header className="sticky top-0 z-20 flex h-[72px] items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-7 lg:px-10">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Toggle navigation menu"
          className="grid h-10 w-10 place-items-center rounded-lg text-xl text-slate-600 hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#3f7d5b] lg:hidden"
        >
          ☰
        </button>
        <div>
          <p className="text-xs text-slate-500">School workspace</p>
          <h1 className="text-sm font-semibold text-[#18324b]">{pageTitle}</h1>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden text-right sm:block">
          <p className="text-sm font-semibold text-[#18324b]">Andrew's School</p>
          <p className="text-xs text-slate-500">Academic year 2025–26</p>
        </div>
        <div aria-hidden="true" className="grid h-10 w-10 place-items-center rounded-full bg-[#dce9e0] text-sm font-bold text-[#285a40]">AS</div>
      </div>
    </header>
  );
};

export default Navbar;
