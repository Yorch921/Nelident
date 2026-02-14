import React, { useState, useEffect, useRef } from 'react';
import { ShieldCheck, Microscope, Award, Cpu, Heart, Banknote, Phone, MapPin, Star } from 'lucide-react';
import heroBg from '../../Fotos/Sala de espera.jpg';
import dentistWorking from '../../Fotos/Neli trabajando.jpg';
import facilities from '../../Fotos/Sala de espera2.jpg';

const statTargets = [
    { end: 10,  suffix: 'k+', decimal: false, label: 'Pacientes Satisfechos' },
    { end: 10,  suffix: 'k+', decimal: false, label: 'Procedimientos' },
    { end: 2.5, suffix: 'k+', decimal: true,  label: 'Sonrisas Transformadas' },
];

const Home = () => {
    const [counts, setCounts] = useState(statTargets.map(() => 0));
    const [statsTriggered, setStatsTriggered] = useState(false);
    const statsRef = useRef(null);

    // Dispara el count-up cuando la sección entra en el viewport
    useEffect(() => {
        const el = statsRef.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) setStatsTriggered(true); },
            { threshold: 0.35 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    // Animación count-up (easeOutQuad, 1.1s)
    useEffect(() => {
        if (!statsTriggered) return;
        const duration = 1100;
        const start = performance.now();
        const animate = (now) => {
            const t = Math.min((now - start) / duration, 1);
            const ease = t * (2 - t);
            setCounts(statTargets.map(s => parseFloat((s.end * ease).toFixed(1))));
            if (t < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
    }, [statsTriggered]);

    return (
        <>
            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center pt-[116px]">
                <div className="absolute inset-0 z-0 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-background-dark via-background-dark/80 to-transparent z-10"></div>
                    <div
                        className="w-full h-full bg-cover bg-center"
                        style={{ backgroundImage: `url(${heroBg})` }}
                    ></div>
                </div>
                <div className="relative z-20 max-w-7xl mx-auto px-6 w-full">
                    <div className="max-w-2xl space-y-8">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                            </span>
                            Excelencia Dental
                        </div>
                        <h2 className="text-5xl md:text-7xl font-black leading-tight tracking-tight text-white">
                            Cuidamos tu sonrisa con <span className="text-primary">pasión</span> y dedicación
                        </h2>
                        <p className="text-lg md:text-xl text-slate-300 font-medium max-w-xl leading-relaxed">
                            En Nelident, nos comprometemos a proporcionarte la mejor atención dental con más de 20 años de experiencia y la tecnología más avanzada del sector.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <button className="bg-primary hover:bg-primary/90 text-background-dark font-extrabold py-4 px-8 rounded-xl transition-all text-lg shadow-lg shadow-primary/20 shadow-xl">
                                ¡Agenda tu cita ahora!
                            </button>
                            <button className="border border-white/20 hover:bg-white/10 text-white font-bold py-4 px-8 rounded-xl transition-all text-lg backdrop-blur-sm">
                                Nuestros Servicios
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section className="py-24 bg-background-dark relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div className="order-2 lg:order-1">
                            <div className="relative group">
                                <div className="absolute -inset-4 bg-primary/20 rounded-2xl blur-2xl transition-all group-hover:bg-primary/30"></div>
                                <div className="relative bg-neutral-card rounded-2xl overflow-hidden border border-white/5 aspect-video md:aspect-[4/3]">
                                    <img
                                        alt="Dentista trabajando con equipamiento moderno"
                                        className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700"
                                        src={dentistWorking}
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="order-1 lg:order-2 space-y-6">
                            <h3 className="text-primary font-bold uppercase tracking-widest text-sm">Sobre Nosotros</h3>
                            <h2 className="text-4xl font-bold text-white tracking-tight">Tu dentista de confianza</h2>
                            <p className="text-xl text-slate-300 leading-relaxed font-light">
                                Contamos con más de <span className="text-primary font-semibold">20 años de experiencia</span> transformando vidas a través de la salud bucal.
                            </p>
                            <p className="text-slate-400 leading-relaxed">
                                Nuestras nuevas instalaciones están equipadas con la última tecnología diagnóstica y terapéutica, pero mantenemos la esencia que nos define: el trato humano, la profesionalidad y los precios honestos de siempre.
                            </p>
                            <div className="mt-4 rounded-xl overflow-hidden border border-white/5">
                                <img alt="Nuevas instalaciones Nelident" className="w-full h-48 object-cover" src={facilities} />
                            </div>
                            <div className="pt-6 grid grid-cols-2 gap-6 border-t border-white/5">
                                <div className="flex items-start gap-3">
                                    <ShieldCheck size={22} strokeWidth={1.5} className="shrink-0 text-primary" />
                                    <div>
                                        <p className="text-white font-bold">Certificados</p>
                                        <p className="text-sm text-slate-500">Garantía de calidad clínica</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Microscope size={22} strokeWidth={1.5} className="shrink-0 text-primary" />
                                    <div>
                                        <p className="text-white font-bold">Tecnología 3D</p>
                                        <p className="text-sm text-slate-500">Diagnósticos ultra precisos</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Highlights Section */}
            <section className="py-24 bg-neutral-dark/30 border-y border-white/5">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <h3 className="text-primary font-bold uppercase tracking-widest text-sm mb-4">Por qué elegirnos</h3>
                    <h2 className="text-4xl font-black text-white mb-16 tracking-tight">Descubre por qué somos tu mejor opción para el cuidado dental</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="p-8 bg-neutral-card rounded-xl border border-white/5 hover:border-primary/40 group card-feature">
                            <div className="size-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6 mx-auto group-hover:bg-primary transition-colors card-icon">
                                <Award size={28} strokeWidth={1.5} className="text-primary group-hover:text-background-dark" />
                            </div>
                            <h4 className="text-xl font-bold text-white mb-3">Experiencia</h4>
                            <p className="text-slate-400 text-sm leading-relaxed">Más de 20 años cuidando sonrisas con dedicación y excelencia médica comprobada.</p>
                        </div>
                        <div className="p-8 bg-neutral-card rounded-xl border border-white/5 hover:border-primary/40 group card-feature">
                            <div className="size-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6 mx-auto group-hover:bg-primary transition-colors card-icon">
                                <Cpu size={28} strokeWidth={1.5} className="text-primary group-hover:text-background-dark" />
                            </div>
                            <h4 className="text-xl font-bold text-white mb-3">Tecnología</h4>
                            <p className="text-slate-400 text-sm leading-relaxed">Contamos con las últimas innovaciones para garantizar tratamientos efectivos e indoloros.</p>
                        </div>
                        <div className="p-8 bg-neutral-card rounded-xl border border-white/5 hover:border-primary/40 group card-feature">
                            <div className="size-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6 mx-auto group-hover:bg-primary transition-colors card-icon">
                                <Heart size={28} strokeWidth={1.5} className="text-primary group-hover:text-background-dark" />
                            </div>
                            <h4 className="text-xl font-bold text-white mb-3">Personalizado</h4>
                            <p className="text-slate-400 text-sm leading-relaxed">Trato personalizado y servicios adaptados a las necesidades únicas de cada paciente.</p>
                        </div>
                        <div className="p-8 bg-neutral-card rounded-xl border border-white/5 hover:border-primary/40 group card-feature">
                            <div className="size-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6 mx-auto group-hover:bg-primary transition-colors card-icon">
                                <Banknote size={28} strokeWidth={1.5} className="text-primary group-hover:text-background-dark" />
                            </div>
                            <h4 className="text-xl font-bold text-white mb-3">Precios Accesibles</h4>
                            <p className="text-slate-400 text-sm leading-relaxed">Ofrecemos tarifas competitivas para que la salud dental sea accesible para todos los hogares.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section ref={statsRef} className="py-20 relative overflow-hidden bg-background-dark">
                <div className="absolute inset-0 bg-primary/5 opacity-30"></div>
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                        {statTargets.map((stat, i) => (
                            <div key={i} className="space-y-2 stat-item">
                                <div className="text-6xl font-black text-primary tracking-tighter stat-number">
                                    {stat.decimal ? counts[i].toFixed(1) : Math.floor(counts[i])}{stat.suffix}
                                </div>
                                <div className="text-white font-bold text-lg uppercase tracking-wider">{stat.label}</div>
                                <div className="h-1 w-12 bg-primary mx-auto rounded-full mt-4"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Map + Reviews Section */}
            <section className="py-24 bg-background-dark border-t border-white/5">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-10 items-stretch">

                        {/* ── Mapa ── */}
                        <div className="flex flex-col">
                            <div className="text-center mb-8">
                                <h3 className="text-primary font-bold uppercase tracking-widest text-sm mb-3">Dónde estamos</h3>
                                <h2 className="text-3xl font-black text-white tracking-tight">Visítanos en <span className="text-primary">Elche</span></h2>
                            </div>
                            <div className="relative rounded-2xl overflow-hidden border border-white/8 shadow-lg flex-1 flex flex-col">
                                <div className="relative bg-neutral-card px-5 py-4 flex items-center gap-3 border-b border-white/8 shrink-0">
                                    <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent pointer-events-none"></div>
                                    <div className="size-8 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                                        <MapPin size={16} strokeWidth={1.5} className="text-primary" />
                                    </div>
                                    <div>
                                        <p className="text-white font-black text-sm tracking-tight leading-none">Nelident · Clínica Dental</p>
                                        <p className="text-slate-500 text-xs mt-0.5">C. Vicente Blasco Ibáñez, 46 · Elche</p>
                                    </div>
                                    <a
                                        href="https://www.google.com/maps/place/Nelident/@38.2679566,-0.7034719,16z"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="ml-auto inline-flex items-center gap-1 text-xs text-slate-500 hover:text-primary transition-colors shrink-0"
                                    >
                                        <MapPin size={11} strokeWidth={1.5} />
                                        Ver en Maps
                                    </a>
                                </div>
                                <div className="flex-1 min-h-[300px]">
                                    <iframe
                                        title="Ubicación Nelident"
                                        src="https://maps.google.com/maps?q=38.2679566,-0.7034719&hl=es&z=16&output=embed"
                                        width="100%"
                                        height="100%"
                                        style={{ border: 0, display: 'block', minHeight: '300px' }}
                                        allowFullScreen
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* ── Reseñas ── */}
                        <div className="flex flex-col">
                            <div className="text-center mb-8">
                                <h3 className="text-primary font-bold uppercase tracking-widest text-sm mb-3">Opiniones</h3>
                                <h2 className="text-3xl font-black text-white tracking-tight">Lo que dicen nuestros <span className="text-primary">pacientes</span></h2>
                            </div>
                            <div className="space-y-4 flex-1">
                                {/* Cabecera Google Rating */}
                                <div className="bg-neutral-card rounded-2xl border border-white/5 px-5 py-4 flex items-center gap-4 relative overflow-hidden">
                                    <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent pointer-events-none"></div>
                                    <div className="text-center shrink-0">
                                        <p className="text-4xl font-black text-primary leading-none">5.0</p>
                                        <div className="flex gap-0.5 justify-center mt-1">
                                            {[...Array(5)].map((_, i) => <Star key={i} size={12} className="fill-primary text-primary" />)}
                                        </div>
                                        <p className="text-slate-500 text-xs mt-1">Google</p>
                                    </div>
                                    <div className="w-px h-10 bg-white/8 shrink-0"></div>
                                    <p className="text-slate-400 text-sm leading-relaxed">Basado en las opiniones de nuestros pacientes. ¡Gracias por confiar en nosotros!</p>
                                </div>

                                {/* Reseñas */}
                                {[
                                    { name: 'María G.', time: 'hace 2 semanas', text: 'Llevaba años con miedo al dentista y en Nelident me hicieron sentir completamente tranquila desde el primer momento. Neli es increíble, muy profesional y cercana.' },
                                    { name: 'Carlos R.', time: 'hace 1 mes', text: 'Me hicieron una ortodoncia invisible y el resultado es espectacular. El equipo es muy atento y las instalaciones están impecables. 100% recomendable.' },
                                    { name: 'Lucía M.', time: 'hace 3 semanas', text: 'Fui por una limpieza y me explicaron todo con detalle. Muy buen trato y precios honestos. Ya he recomendado la clínica a toda mi familia.' },
                                    { name: 'Antonio P.', time: 'hace 2 meses', text: 'Excelente atención desde la recepción hasta la consulta. Rapidez en citas y un equipo de profesionales top. Sin duda la mejor clínica dental de Elche.' },
                                ].map((r) => (
                                    <div key={r.name} className="bg-neutral-card rounded-xl border border-white/5 px-5 py-4 group hover:border-primary/25 transition-colors duration-300">
                                        <div className="flex items-center justify-between mb-2">
                                            <div className="flex items-center gap-2.5">
                                                <div className="size-8 rounded-full bg-primary/15 flex items-center justify-center shrink-0">
                                                    <span className="text-primary font-black text-xs">{r.name[0]}</span>
                                                </div>
                                                <div>
                                                    <p className="text-white font-bold text-sm leading-none">{r.name}</p>
                                                    <p className="text-slate-600 text-xs mt-0.5">{r.time}</p>
                                                </div>
                                            </div>
                                            <div className="flex gap-0.5">
                                                {[...Array(5)].map((_, i) => <Star key={i} size={11} className="fill-primary text-primary" />)}
                                            </div>
                                        </div>
                                        <p className="text-slate-400 text-sm leading-relaxed">{r.text}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 bg-neutral-dark/60 border-y border-white/5 relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/5 pointer-events-none"></div>
                <div className="relative z-10 max-w-3xl mx-auto px-6 text-center space-y-6">
                    <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">
                        ¿Listo para transformar tu <span className="text-primary">sonrisa</span>?
                    </h2>
                    <p className="text-slate-400 text-lg leading-relaxed">
                        Pide cita ahora y recibe una primera consulta sin compromiso. Estamos aquí para ayudarte.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
                        <button className="header-cta text-base px-10 py-3">
                            Contáctanos
                        </button>
                        <a href="tel:+34000000000"
                           className="inline-flex items-center justify-center gap-2 border border-white/20 hover:bg-white/10 text-white font-bold py-3 px-8 rounded-xl transition-all text-base">
                            <Phone size={18} strokeWidth={1.5} />
                            Llámanos
                        </a>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Home;
