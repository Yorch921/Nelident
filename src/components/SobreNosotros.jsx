import React from 'react';
import { Phone, Star, Award, Users } from 'lucide-react';
import neli        from '../../Fotos/integrantes/Neli.Cirugía y prótesis, CEO.jpg';
import paloma      from '../../Fotos/integrantes/Paloma.Higienista.png';
import paqui       from '../../Fotos/integrantes/Paqui.Higienista.png';
import raquel      from '../../Fotos/integrantes/Raquel.Ortodoncista y estetética dental.jpg';
import vanessa     from '../../Fotos/integrantes/Vanessa.Higienista.png';
import maceta      from '../../Fotos/Maceta.jpg';
import salaEspera3 from '../../Fotos/Sala de espera3.jpg';

const teamRest = [
    { name: 'Raquel',  role: 'Ortodoncista y Estética Dental', img: raquel  },
    { name: 'Paloma',  role: 'Higienista Dental',              img: paloma  },
    { name: 'Paqui',   role: 'Higienista Dental',              img: paqui   },
    { name: 'Vanessa', role: 'Higienista Dental',              img: vanessa },
];

const SobreNosotros = () => {
    return (
        <>
            {/* ── Hero ─────────────────────────────────────────────── */}
            <section className="relative pt-[116px] pb-24 overflow-hidden bg-background-dark">
                <div className="absolute inset-0 z-0">
                    <div
                        className="w-full h-full bg-cover bg-center"
                        style={{ backgroundImage: `url(${salaEspera3})` }}
                    ></div>
                    <div className="absolute inset-0 bg-gradient-to-b from-background-dark/85 via-background-dark/70 to-background-dark"></div>
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-6 text-center pt-16 space-y-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest">
                        <Users size={13} strokeWidth={1.5} />
                        Nuestro equipo
                    </div>
                    <h1 className="text-5xl md:text-6xl font-black text-white tracking-tight leading-tight">
                        Experiencia y calidad<br />
                        en cada <span className="text-primary">sonrisa</span>
                    </h1>
                    <p className="text-lg md:text-xl text-slate-300 leading-relaxed max-w-2xl mx-auto">
                        En Nelident nos enorgullece brindar un servicio dental de alta calidad con un enfoque personalizado. Nuestra larga trayectoria en el cuidado dental nos respalda, y nuestro compromiso con la excelencia se refleja en cada sonrisa que transformamos.
                    </p>
                </div>
            </section>

            {/* ── Equipo ────────────────────────────────────────────── */}
            <section className="relative py-24 overflow-hidden">
                {/* Micro-gradiente vertical de profundidad */}
                <div className="absolute inset-0 bg-gradient-to-b from-background-dark via-neutral-dark/25 to-background-dark pointer-events-none"></div>
                {/* Halo radial dorado detrás del CEO */}
                <div
                    className="absolute top-[38%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] h-[480px] pointer-events-none"
                    style={{ background: 'radial-gradient(ellipse, rgba(212,180,148,0.09) 0%, transparent 68%)' }}
                ></div>

                <div className="relative z-10 max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h3 className="text-primary font-bold uppercase tracking-widest text-sm mb-4">Conoce al equipo</h3>
                        <h2 className="text-4xl font-black text-white tracking-tight">
                            Los profesionales detrás de tu <span className="text-primary">sonrisa</span>
                        </h2>
                    </div>

                    {/* CEO — centrada, destacada */}
                    <div className="flex justify-center mb-14">
                        <div className="w-80 group">
                            <div className="relative overflow-hidden rounded-2xl bg-neutral-card border border-primary/25 transition-all duration-500
                                            hover:-translate-y-[6px] hover:border-primary/55
                                            hover:shadow-[0_28px_60px_rgba(0,0,0,0.60),0_6px_24px_rgba(212,180,148,0.16)]">
                                {/* Badge CEO */}
                                <div className="absolute top-4 left-4 z-10 bg-primary text-background-dark text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                                    CEO
                                </div>
                                {/* Shimmer sutil en borde superior */}
                                <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent pointer-events-none"></div>

                                <div className="aspect-[3/4] overflow-hidden">
                                    <img
                                        src={neli}
                                        alt="Neli — Cirugía y Prótesis, CEO"
                                        className="w-full h-full object-cover object-top grayscale-[0.1]
                                                   group-hover:grayscale-0 group-hover:scale-[1.04]
                                                   transition-all duration-700 ease-out"
                                    />
                                </div>
                                <div className="px-6 py-5 text-center">
                                    <h4 className="text-white font-black text-xl mb-1 tracking-tight">Neli</h4>
                                    {/* Línea dorada separadora */}
                                    <div className="h-px w-10 bg-primary/50 mx-auto mb-2 rounded-full"></div>
                                    <p className="text-primary text-sm font-semibold">Cirugía y Prótesis · CEO</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Equipo — grid escalonado (odd = desplazadas abajo) */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-start">
                        {teamRest.map((member, i) => (
                            <div
                                key={member.name}
                                className={`group${i % 2 !== 0 ? ' mt-8' : ''}`}
                            >
                                <div className="relative overflow-hidden rounded-2xl bg-neutral-card border border-white/5
                                                transition-all duration-500
                                                hover:-translate-y-[5px] hover:border-primary/35
                                                hover:shadow-[0_24px_52px_rgba(0,0,0,0.55),0_4px_18px_rgba(212,180,148,0.10)]">
                                    {/* Shimmer en hover */}
                                    <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

                                    <div className="aspect-[3/4] overflow-hidden">
                                        <img
                                            src={member.img}
                                            alt={`${member.name} — ${member.role}`}
                                            className="w-full h-full object-cover object-top grayscale-[0.30]
                                                       group-hover:grayscale-0 group-hover:scale-[1.04]
                                                       transition-all duration-700 ease-out"
                                        />
                                    </div>
                                    <div className="px-5 py-4 text-center border-t border-white/5">
                                        <h4 className="text-white font-bold text-lg mb-1 tracking-tight">{member.name}</h4>
                                        <p className="text-primary text-xs font-semibold leading-snug">{member.role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Valores ───────────────────────────────────────────── */}
            <section className="relative py-16 border-y border-white/5 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div
                        className="w-full h-full bg-cover bg-center"
                        style={{ backgroundImage: `url(${maceta})` }}
                    ></div>
                    <div className="absolute inset-0 bg-background-dark/88"></div>
                </div>
                <div className="relative z-10 max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        <div className="space-y-3">
                            <div className="size-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto">
                                <Award size={24} strokeWidth={1.5} className="text-primary" />
                            </div>
                            <p className="text-white font-bold text-lg">+20 años de experiencia</p>
                            <p className="text-slate-400 text-sm">Décadas cuidando la salud dental de familias enteras.</p>
                        </div>
                        <div className="space-y-3">
                            <div className="size-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto">
                                <Star size={24} strokeWidth={1.5} className="text-primary" />
                            </div>
                            <p className="text-white font-bold text-lg">Excelencia clínica</p>
                            <p className="text-slate-400 text-sm">Formación continua y uso de tecnología de vanguardia.</p>
                        </div>
                        <div className="space-y-3">
                            <div className="size-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto">
                                <Users size={24} strokeWidth={1.5} className="text-primary" />
                            </div>
                            <p className="text-white font-bold text-lg">Trato cercano</p>
                            <p className="text-slate-400 text-sm">Cada paciente recibe una atención personalizada y humana.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── CTA ───────────────────────────────────────────────── */}
            <section className="py-24 bg-neutral-dark/60 border-y border-white/5 relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/5 pointer-events-none"></div>
                <div className="relative z-10 max-w-3xl mx-auto px-6 text-center space-y-6">
                    <h3 className="text-primary font-bold uppercase tracking-widest text-sm">Agenda tu Cita</h3>
                    <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">
                        Cuida tu sonrisa con los <span className="text-primary">mejores profesionales</span>
                    </h2>
                    <p className="text-slate-400 text-lg leading-relaxed">
                        Déjanos cuidar tu salud dental. Agenda hoy tu cita y descubre el cuidado experto y cercano que ofrecemos en Nelident.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
                        <button className="header-cta text-base px-10 py-3">
                            ¡Contáctanos!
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

export default SobreNosotros;
