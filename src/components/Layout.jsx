import React, { useState, useEffect } from 'react';
import { Link, useLocation, Outlet } from 'react-router-dom';
import { Phone, Mail, Clock } from 'lucide-react';
import logo from '../../Fotos/logo sin fondo.png';

const Layout = () => {
    const [scrolled, setScrolled] = useState(false);
    const { pathname } = useLocation();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    // Reset scroll position on page change
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return (
        <div className="bg-background-dark text-slate-100 antialiased overflow-x-hidden">
            {/* Topbar */}
            <div className="topbar fixed top-0 left-0 right-0 z-60">
                <div className="max-w-7xl mx-auto px-6 h-9 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-slate-400">
                        <Clock size={13} strokeWidth={1.5} className="text-primary shrink-0" />
                        <span>Lun – Vie: 9:00 – 20:00 &nbsp;|&nbsp; Sáb: 9:00 – 14:00 &nbsp;|&nbsp; Dom: Cerrado</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <a href="#" aria-label="Instagram" className="text-slate-400 hover:text-primary transition-colors">
                            <svg className="size-3.5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.981 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                            </svg>
                        </a>
                        <a href="mailto:" aria-label="Email" className="text-slate-400 hover:text-primary transition-colors">
                            <Mail size={14} strokeWidth={1.5} />
                        </a>
                        <a href="tel:+34000000000" aria-label="Teléfono" className="text-slate-400 hover:text-primary transition-colors">
                            <Phone size={14} strokeWidth={1.5} />
                        </a>
                    </div>
                </div>
            </div>

            {/* Header */}
            <header className={`header-main fixed top-9 left-0 right-0 z-50${scrolled ? ' header-scrolled' : ''}`}>
                <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                    <Link to="/">
                        <img alt="Clínica Dental Nelident" className="h-20 w-auto" src={logo} />
                    </Link>
                    <nav className="hidden md:flex items-center gap-10">
                        <Link className={`nav-link${pathname === '/' ? ' active' : ''}`} to="/">Inicio</Link>
                        <Link className={`nav-link${pathname === '/sobre-nosotros' ? ' active' : ''}`} to="/sobre-nosotros">Quiénes Somos</Link>
                        <a className="nav-link" href="#">Servicios</a>
                        <Link className={`nav-link${pathname === '/contacto' ? ' active' : ''}`} to="/contacto">Contacto</Link>
                    </nav>
                    <div className="flex items-center gap-4">
                        <button className="header-cta">
                            Agenda tu cita
                        </button>
                    </div>
                </div>
            </header>

            {/* Page content */}
            <main>
                <Outlet />
            </main>

            {/* Footer */}
            <footer className="bg-background-dark py-12 border-t border-white/5">
                <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
                    <img alt="Nelident Logo" className="h-16 w-auto opacity-85" src={logo} />
                    <div className="flex flex-col items-center gap-2">
                        <p className="text-slate-500 text-sm">© 2024 Nelident. Todos los derechos reservados.</p>
                        <a href="#" className="text-slate-500 hover:text-primary transition-colors text-xs underline underline-offset-4 decoration-slate-600 hover:decoration-primary">
                            Política de privacidad
                        </a>
                    </div>
                    <div className="flex gap-5 items-center">
                        <a className="text-slate-400 hover:text-primary transition-colors" href="#" aria-label="Instagram">
                            <svg className="size-5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.981 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                            </svg>
                        </a>
                        <a className="text-slate-400 hover:text-primary transition-colors" href="mailto:" aria-label="Email">
                            <Mail size={20} strokeWidth={1.5} />
                        </a>
                        <a className="text-slate-400 hover:text-primary transition-colors" href="tel:+34000000000" aria-label="Teléfono">
                            <Phone size={20} strokeWidth={1.5} />
                        </a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
