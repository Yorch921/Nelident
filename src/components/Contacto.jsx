import React, { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { Phone, Mail, Clock, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react';
import fachada      from '../../Fotos/Fachada.jpg';
import dentistaRand from '../../Fotos/Dentista random.jpg';

// ─── EmailJS credentials ───────────────────────────────────────────
// Regístrate gratis en https://www.emailjs.com y rellena estos tres valores:
const EMAILJS_SERVICE_ID  = 'TU_SERVICE_ID';   // p.ej. 'service_abc123'
const EMAILJS_TEMPLATE_ID = 'TU_TEMPLATE_ID';  // p.ej. 'template_xyz789'
const EMAILJS_PUBLIC_KEY  = 'TU_PUBLIC_KEY';   // p.ej. 'aBcDeFgHiJkLmNoPq'
// ──────────────────────────────────────────────────────────────────

const Contacto = () => {
    const formRef = useRef(null);
    const [status, setStatus] = useState('idle'); // idle | sending | success | error
    const [errors, setErrors] = useState({});
    const [form, setForm] = useState({
        nombre: '',
        email: '',
        telefono: '',
        asunto: '',
        mensaje: '',
    });

    const validate = () => {
        const e = {};
        if (!form.nombre.trim())   e.nombre  = 'El nombre es obligatorio.';
        if (!form.email.trim())    e.email   = 'El email es obligatorio.';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
                                   e.email   = 'Introduce un email válido.';
        if (!form.mensaje.trim())  e.mensaje = 'El mensaje no puede estar vacío.';
        return e;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const errs = validate();
        if (Object.keys(errs).length) { setErrors(errs); return; }

        setStatus('sending');
        try {
            await emailjs.sendForm(
                EMAILJS_SERVICE_ID,
                EMAILJS_TEMPLATE_ID,
                formRef.current,
                EMAILJS_PUBLIC_KEY
            );
            setStatus('success');
            setForm({ nombre: '', email: '', telefono: '', asunto: '', mensaje: '' });
        } catch {
            setStatus('error');
        }
    };

    const inputBase =
        'w-full bg-neutral-card border rounded-xl px-4 py-3 text-white placeholder-slate-500 text-sm outline-none ' +
        'transition-colors duration-200 focus:border-primary/60 focus:ring-1 focus:ring-primary/30';

    return (
        <>
            {/* ── Hero ─────────────────────────────────────────────── */}
            <section className="relative pt-[116px] pb-20 overflow-hidden bg-background-dark">
                <div className="absolute inset-0 z-0">
                    <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: `url(${fachada})` }}></div>
                    <div className="absolute inset-0 bg-gradient-to-b from-background-dark/80 via-background-dark/70 to-background-dark"></div>
                </div>
                <div className="relative z-10 max-w-7xl mx-auto px-6 text-center pt-12 space-y-5">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest">
                        <Mail size={13} strokeWidth={1.5} />
                        Estamos aquí para ayudarte
                    </div>
                    <h1 className="text-5xl md:text-6xl font-black text-white tracking-tight leading-tight">
                        Hablemos de tu <span className="text-primary">sonrisa</span>
                    </h1>
                    <p className="text-lg text-slate-300 leading-relaxed max-w-xl mx-auto">
                        Escríbenos o llámanos. Te responderemos lo antes posible y resolveremos todas tus dudas.
                    </p>
                </div>
            </section>

            {/* ── Formulario + Mapa ─────────────────────────────────── */}
            <section className="py-20 relative overflow-hidden border-t border-white/5">
                <div className="absolute inset-0 z-0">
                    <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: `url(${dentistaRand})` }}></div>
                    <div className="absolute inset-0 bg-background-dark/92"></div>
                </div>
                <div className="relative z-10 max-w-7xl mx-auto px-6 space-y-12">

                    {/* Fila 1: formulario + mapa */}
                    <div className="grid lg:grid-cols-5 gap-10 items-stretch">

                        {/* ── Formulario ── */}
                        <div className="lg:col-span-3">
                            <div className="bg-neutral-card rounded-2xl border border-white/5 p-8 relative overflow-hidden">
                                {/* Shimmer superior */}
                                <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent pointer-events-none"></div>

                                <h2 className="text-xl font-black text-white mb-1 tracking-tight">Envíanos un mensaje</h2>
                                <p className="text-slate-500 text-sm mb-8">Te responderemos en menos de 24 horas.</p>

                                {/* Estado éxito */}
                                {status === 'success' && (
                                    <div className="flex items-start gap-3 bg-primary/10 border border-primary/25 rounded-xl px-4 py-4 mb-6">
                                        <CheckCircle size={20} strokeWidth={1.5} className="text-primary shrink-0 mt-0.5" />
                                        <div>
                                            <p className="text-white font-bold text-sm">¡Mensaje enviado!</p>
                                            <p className="text-slate-400 text-xs mt-0.5">Nos pondremos en contacto contigo lo antes posible.</p>
                                        </div>
                                    </div>
                                )}

                                {/* Estado error */}
                                {status === 'error' && (
                                    <div className="flex items-start gap-3 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-4 mb-6">
                                        <AlertCircle size={20} strokeWidth={1.5} className="text-red-400 shrink-0 mt-0.5" />
                                        <div>
                                            <p className="text-white font-bold text-sm">Error al enviar</p>
                                            <p className="text-slate-400 text-xs mt-0.5">Por favor inténtalo de nuevo o llámanos directamente.</p>
                                        </div>
                                    </div>
                                )}

                                <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-5">
                                    {/* Nombre + Email */}
                                    <div className="grid sm:grid-cols-2 gap-5">
                                        <div>
                                            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                                                Nombre <span className="text-primary">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                name="nombre"
                                                value={form.nombre}
                                                onChange={handleChange}
                                                placeholder="Tu nombre"
                                                className={`${inputBase} ${errors.nombre ? 'border-red-500/60' : 'border-white/8'}`}
                                            />
                                            {errors.nombre && <p className="text-red-400 text-xs mt-1">{errors.nombre}</p>}
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                                                Email <span className="text-primary">*</span>
                                            </label>
                                            <input
                                                type="email"
                                                name="email"
                                                value={form.email}
                                                onChange={handleChange}
                                                placeholder="tu@email.com"
                                                className={`${inputBase} ${errors.email ? 'border-red-500/60' : 'border-white/8'}`}
                                            />
                                            {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                                        </div>
                                    </div>

                                    {/* Teléfono + Asunto */}
                                    <div className="grid sm:grid-cols-2 gap-5">
                                        <div>
                                            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Teléfono</label>
                                            <input
                                                type="tel"
                                                name="telefono"
                                                value={form.telefono}
                                                onChange={handleChange}
                                                placeholder="+34 000 000 000"
                                                className={`${inputBase} border-white/8`}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Asunto</label>
                                            <input
                                                type="text"
                                                name="asunto"
                                                value={form.asunto}
                                                onChange={handleChange}
                                                placeholder="¿En qué podemos ayudarte?"
                                                className={`${inputBase} border-white/8`}
                                            />
                                        </div>
                                    </div>

                                    {/* Mensaje */}
                                    <div>
                                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                                            Mensaje <span className="text-primary">*</span>
                                        </label>
                                        <textarea
                                            name="mensaje"
                                            value={form.mensaje}
                                            onChange={handleChange}
                                            placeholder="Cuéntanos tu consulta con detalle..."
                                            rows={5}
                                            className={`${inputBase} resize-none ${errors.mensaje ? 'border-red-500/60' : 'border-white/8'}`}
                                        />
                                        {errors.mensaje && <p className="text-red-400 text-xs mt-1">{errors.mensaje}</p>}
                                    </div>

                                    {/* Submit */}
                                    <button
                                        type="submit"
                                        disabled={status === 'sending'}
                                        className="w-full header-cta flex items-center justify-center gap-2 py-3.5 text-sm disabled:opacity-60 disabled:cursor-not-allowed"
                                    >
                                        {status === 'sending' ? (
                                            <>
                                                <span className="size-4 border-2 border-background-dark/30 border-t-background-dark rounded-full animate-spin"></span>
                                                Enviando...
                                            </>
                                        ) : (
                                            <>
                                                <Send size={15} strokeWidth={2} />
                                                Enviar mensaje
                                            </>
                                        )}
                                    </button>

                                    <p className="text-slate-600 text-xs text-center">
                                        Al enviar aceptas nuestra{' '}
                                        <a href="#" className="text-slate-500 hover:text-primary underline transition-colors">política de privacidad</a>.
                                    </p>
                                </form>
                            </div>
                        </div>

                        {/* ── Mapa ── */}
                        <div className="lg:col-span-2 flex flex-col">
                            <div className="relative rounded-2xl overflow-hidden border border-white/8 shadow-lg flex-1 flex flex-col">
                                {/* Encabezado */}
                                <div className="relative bg-neutral-card px-5 py-4 flex items-center gap-3 border-b border-white/8 shrink-0">
                                    <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent pointer-events-none"></div>
                                    <div className="size-8 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                                        <MapPin size={16} strokeWidth={1.5} className="text-primary" />
                                    </div>
                                    <div>
                                        <p className="text-white font-black text-sm tracking-tight leading-none">Encuéntranos</p>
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
                                {/* Mapa */}
                                <div className="flex-1 min-h-[340px]">
                                    <iframe
                                        title="Ubicación Nelident"
                                        src="https://maps.google.com/maps?q=38.2679566,-0.7034719&hl=es&z=16&output=embed"
                                        width="100%"
                                        height="100%"
                                        style={{ border: 0, display: 'block', minHeight: '340px' }}
                                        allowFullScreen
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Fila 2: info de contacto */}
                    <div className="border-t border-white/5 pt-10">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            <div className="flex items-start gap-4">
                                <div className="size-10 bg-primary/10 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                                    <Phone size={18} strokeWidth={1.5} className="text-primary" />
                                </div>
                                <div>
                                    <p className="text-white font-bold text-sm mb-0.5">Teléfono</p>
                                    <a href="tel:+34000000000" className="text-slate-400 text-sm hover:text-primary transition-colors">
                                        +34 000 000 000
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="size-10 bg-primary/10 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                                    <Mail size={18} strokeWidth={1.5} className="text-primary" />
                                </div>
                                <div>
                                    <p className="text-white font-bold text-sm mb-0.5">Email</p>
                                    <a href="mailto:info@nelident.es" className="text-slate-400 text-sm hover:text-primary transition-colors">
                                        info@nelident.es
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="size-10 bg-primary/10 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                                    <MapPin size={18} strokeWidth={1.5} className="text-primary" />
                                </div>
                                <div>
                                    <p className="text-white font-bold text-sm mb-0.5">Dirección</p>
                                    <p className="text-slate-400 text-sm">C. Vicente Blasco Ibáñez, 46<br />Elche, Comunidad Valenciana</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="size-10 bg-primary/10 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                                    <Clock size={18} strokeWidth={1.5} className="text-primary" />
                                </div>
                                <div>
                                    <p className="text-white font-bold text-sm mb-0.5">Horario</p>
                                    <p className="text-slate-400 text-sm leading-relaxed">
                                        Lun – Vie: 9:00 – 20:00<br />
                                        Sáb: 9:00 – 14:00<br />
                                        Dom: Cerrado
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 pt-6 border-t border-white/5 flex items-center gap-3">
                            <p className="text-slate-500 text-xs uppercase tracking-widest">Síguenos</p>
                            <div className="flex gap-3 ml-2">
                                <a href="#" aria-label="Instagram" className="size-9 bg-neutral-card border border-white/5 hover:border-primary/40 rounded-lg flex items-center justify-center text-slate-400 hover:text-primary transition-colors">
                                    <svg className="size-4" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.981 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                                    </svg>
                                </a>
                                <a href="mailto:info@nelident.es" aria-label="Email" className="size-9 bg-neutral-card border border-white/5 hover:border-primary/40 rounded-lg flex items-center justify-center text-slate-400 hover:text-primary transition-colors">
                                    <Mail size={16} strokeWidth={1.5} />
                                </a>
                                <a href="tel:+34000000000" aria-label="Teléfono" className="size-9 bg-neutral-card border border-white/5 hover:border-primary/40 rounded-lg flex items-center justify-center text-slate-400 hover:text-primary transition-colors">
                                    <Phone size={16} strokeWidth={1.5} />
                                </a>
                            </div>
                        </div>
                    </div>

                </div>
            </section>
        </>
    );
};

export default Contacto;
