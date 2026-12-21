import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/", label: "Overview", icon: "▦", end: true },
  { to: "/students", label: "Students", icon: "♧" },
];

const Sidebar = ({ open = false, onNavigate = () => {} }) => (
  <aside
    className={`fixed inset-y-0 left-0 z-40 flex w-[248px] flex-col border-r border-slate-200 bg-white px-5 py-6 transition-transform duration-200 motion-reduce:transition-none lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}
    aria-label="Main navigation"
  >
    <div className="flex items-center gap-3 px-2">
      <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#18324b] text-lg font-bold text-white">S</div>
      <div>
        <p className="text-sm font-bold tracking-tight text-[#18324b]">Student desk</p>
        <p className="mt-0.5 text-xs text-slate-500">Learning, in view</p>
      </div>
    </div>

    <div className="mt-12 px-3 text-xs font-semibold text-slate-400">Workspace</div>
    <nav className="mt-3 space-y-1">
      {navItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.end}
          onClick={onNavigate}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3f7d5b] ${isActive ? "bg-[#eaf1ed] text-[#285a40]" : "text-slate-600 hover:bg-slate-50 hover:text-[#18324b]"}`
          }
        >
          <span aria-hidden="true" className="grid h-6 w-6 place-items-center text-base">{item.icon}</span>
          {item.label}
        </NavLink>
      ))}
    </nav>

    <div className="mt-auto rounded-2xl bg-[#f5f7f8] p-4">
      <p className="text-sm font-semibold">A good day to learn</p>
      <p className="mt-1 text-xs leading-5 text-slate-500">Small steps add up. Keep an eye on every learner.</p>
    </div>
  </aside>
);

export default Sidebar;
