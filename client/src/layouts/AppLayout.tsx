import { Link, NavLink, Outlet } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';

const links = [
  'home','about-school','vision-mission','director-message','facilities','gallery','teachers','admissions','courses','events','blog','news','contact','faq','careers','privacy-policy','student-portal','teacher-portal','admin-portal'
];

export function AppLayout() {
  const { dark, toggleTheme } = useTheme();
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-emerald-950/20 to-black text-white">
      <header className="sticky top-0 z-50 glass m-3 px-4 py-3 flex justify-between items-center">
        <Link to="/" className="font-bold text-accent">Ann Noor Public School</Link>
        <nav className="hidden lg:flex gap-3 text-xs">
          {links.slice(0, 8).map((link) => (
            <NavLink key={link} to={link === 'home' ? '/' : `/${link}`} className="hover:text-accent capitalize">{link.replace('-', ' ')}</NavLink>
          ))}
        </nav>
        <button onClick={toggleTheme} className="glass px-3 py-1 text-xs">{dark ? 'Light' : 'Dark'}</button>
      </header>
      <main className="px-4 pb-10">
        <Outlet />
      </main>
    </div>
  );
}
