"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-hot-toast";
import { 
  Mail, Phone, TrendingUp, Megaphone, Users, BarChart, 
  ArrowRight, Lock, LogOut, Loader2, Rocket
} from "lucide-react";

// Importación de la acción de envío de correo
import { sendEmail } from "./actions/sendEmail";

// Importación de componentes
import AuthModal from "./components/AuthModal";
import Hero from "./components/Hero";
import InteractiveCard from "./components/InteractiveCard";
import Stats from "./components/Stats";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import Process from "./components/Process";

const MARKETING_SERVICES = [
  { title: "SEO de Dominio", description: "Dominamos las palabras clave que traen dinero real.", icon: TrendingUp, color: "bg-blue-600" },
  { title: "Ads de Conversión", description: "Invertimos para optimizar tu ROAS, no solo clics.", icon: Megaphone, color: "bg-orange-500" },
  { title: "Social Growth", description: "Transformamos tus redes en máquinas de ventas.", icon: Users, color: "bg-purple-600" },
  { title: "Funnel Analytics", description: "Decisiones basadas en datos, no en suposiciones.", icon: BarChart, color: "bg-emerald-500" }
];

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const session = localStorage.getItem("bizcore_session");
    if (session) {
      setIsAuthenticated(true);
      setIsAuthOpen(false);
    }
  }, []);

  const handleLoginSuccess = () => {
    setIsSyncing(true);
    setTimeout(() => {
      localStorage.setItem("bizcore_session", "true");
      setIsAuthenticated(true);
      setIsAuthOpen(false);
      setIsSyncing(false);
      toast.success("Acceso concedido al panel de BizCore");
    }, 2000);
  };

  const handleLogout = () => {
    localStorage.removeItem("bizcore_session");
    setIsAuthenticated(false);
    setIsAuthOpen(true);
    toast("Sesión cerrada correctamente", { icon: '👋' });
  };

  const handleContact = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    
    try {
      const result = await sendEmail(formData);
      if (result.success) {
        toast.success('¡Auditoría solicitada con éxito!');
        (e.target as HTMLFormElement).reset();
      } else {
        toast.error('Error al enviar. Intenta de nuevo.');
      }
    } catch (error) {
      toast.error('Ocurrió un error inesperado.');
    } finally {
      setLoading(false);
    }
  };

  if (!mounted) return null;

  if (!isAuthenticated) {
    return (
      <div className="h-screen w-full bg-slate-950 flex flex-col items-center justify-center relative overflow-hidden text-center p-6">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-500/20 rounded-full blur-[120px]" />
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="z-10">
          {isSyncing ? (
            <div className="flex flex-col items-center gap-4">
              <Loader2 className="w-12 h-12 text-blue-500 animate-spin" />
              <p className="text-blue-400 font-mono tracking-widest uppercase animate-pulse">Sincronizando con BizCore Cloud...</p>
            </div>
          ) : (
            <>
              <div className="w-20 h-20 bg-blue-600 rounded-[2rem] flex items-center justify-center text-white font-black text-4xl shadow-2xl shadow-blue-500/40 mx-auto mb-8">B</div>
              <h1 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tighter">SISTEMA <span className="text-blue-600">PRIVADO</span></h1>
              <p className="text-gray-400 max-w-md mx-auto mb-10 text-lg leading-relaxed">
                Bienvenido a la plataforma de élite de BizCore. Identifícate para acceder a nuestras herramientas de escalado digital.
              </p>
              <button 
                onClick={() => setIsAuthOpen(true)}
                className="flex items-center gap-3 px-10 py-5 bg-blue-600 text-white rounded-full font-bold text-xl hover:bg-blue-700 transition shadow-2xl shadow-blue-500/20 mx-auto"
              >
                <Lock size={20} /> Entrar al Panel
              </button>
            </>
          )}
        </motion.div>

        <AuthModal 
          isOpen={isAuthOpen} 
          onClose={() => setIsAuthOpen(true)} 
          onLoginSuccess={handleLoginSuccess}
        />
      </div>
    );
  }

  return (
    <div className="scroll-smooth bg-white dark:bg-gray-950 transition-colors duration-300">
      
      {/* NAVBAR RESTAURADO */}
      <nav className="fixed w-full z-[100] bg-white/70 dark:bg-gray-950/70 backdrop-blur-xl border-b border-gray-100 dark:border-gray-900">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center text-white font-black">B</div>
            <span className="text-2xl font-bold dark:text-white tracking-tighter uppercase italic underline decoration-blue-500">BIZCORE</span>
          </div>
          
          <div className="hidden md:flex gap-8 font-bold dark:text-gray-300 items-center text-xs uppercase tracking-widest">
            <a href="#" className="hover:text-blue-600 transition">Inicio</a>
            <a href="#servicios" className="hover:text-blue-600 transition">Servicios</a>
            <a href="#proceso" className="hover:text-blue-600 transition">Método</a>
            <a href="#precios" className="hover:text-blue-600 transition">Planes</a>
            
            <button 
              onClick={handleLogout}
              className="flex items-center gap-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 px-4 py-2 rounded-lg transition"
            >
              <LogOut size={16} /> Salir
            </button>

            <a href="#contacto" className="bg-blue-600 text-white px-6 py-2.5 rounded-full hover:bg-blue-700 transition shadow-xl shadow-blue-500/20">
              Auditoría Gratis
            </a>
          </div>
        </div>
      </nav>

      <Hero />
      <Stats />

      {/* SECCIÓN SERVICIOS RESTAURADA */}
      <section id="servicios" className="max-w-7xl mx-auto px-6 py-32">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-blue-600 font-black uppercase tracking-[0.2em] text-xs mb-4 underline">Servicios de Élite</h2>
            <h3 className="text-4xl md:text-6xl font-black dark:text-white leading-tight">
              Impacto que se nota en tu <span className="text-blue-600">facturación.</span>
            </h3>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {MARKETING_SERVICES.map((s, i) => <InteractiveCard key={i} {...s} />)}
        </div>
      </section>

      {/* BANNER RESULTADOS RESTAURADO */}
      <section className="py-20 bg-blue-600 dark:bg-blue-700 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="text-white">
            <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">Crecimiento basado en datos.</h2>
            <p className="text-blue-100 text-xl opacity-90">No somos una agencia, somos tu motor de ventas.</p>
          </div>
          <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl flex items-center gap-6">
            <div className="bg-green-100 p-4 rounded-2xl text-green-600"><TrendingUp size={40} /></div>
            <div>
              <div className="text-4xl font-black text-gray-900">+415%</div>
              <div className="text-gray-500 font-bold text-xs uppercase">ROAS Promedio 2024</div>
            </div>
          </div>
        </div>
      </section>

      <div id="proceso"><Process /></div>
      <div id="precios"><Pricing /></div>
      <Testimonials />

      {/* CONTACTO RESTAURADO CON ENVÍO REAL */}
      <section id="contacto" className="py-32 bg-slate-50 dark:bg-gray-900/30">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-5xl font-black dark:text-white mb-8">¿Listo para despegar?</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-10 text-xl">Recibe una hoja de ruta personalizada en 24 horas.</p>
            <div className="space-y-6">
              <div className="flex gap-4 items-center font-bold dark:text-white underline decoration-blue-500"><Mail className="text-blue-600"/> castillojesus.1700@gmail.com</div>
              <div className="flex gap-4 items-center font-bold dark:text-white underline decoration-blue-500"><Phone className="text-blue-600"/> +52 241-164-56-62</div>
            </div>
          </div>

          <form onSubmit={handleContact} className="bg-white dark:bg-gray-800 p-10 rounded-[3rem] shadow-2xl border border-gray-100 dark:border-gray-700">
            <div className="space-y-6">
              <input name="name" type="text" placeholder="Nombre" required className="w-full p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-600" />
              <input name="email" type="email" placeholder="Email corporativo" required className="w-full p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-600" />
              <select name="service" className="w-full p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-600">
                <option>Quiero Escalar con Ads</option>
                <option>Necesito SEO Pro</option>
                <option>Auditoría Estratégica</option>
              </select>
              <button disabled={loading} className="w-full py-5 bg-blue-600 text-white rounded-2xl font-black text-xl hover:bg-blue-700 transition shadow-xl flex items-center justify-center gap-3">
                {loading ? <Loader2 className="animate-spin" /> : "OBTENER AUDITORÍA GRATIS"}
                {!loading && <ArrowRight size={20} />}
              </button>
            </div>
          </form>
        </div>
      </section>

      <footer className="py-12 bg-white dark:bg-gray-950 text-center border-t border-gray-100 dark:border-gray-900">
        <p className="text-gray-500 font-bold uppercase text-[10px] tracking-[0.3em] mb-4">© 2025 BIZCORE MARKETING SYSTEMS.</p>
        <p className="text-gray-400 text-[10px] max-w-2xl mx-auto px-6">
          Este sitio es un proyecto personal desarrollado por Jesús Moreno Castillo. La web cumple con su funcionalidad técnica de envío de datos y contacto.
        </p>
      </footer>
    </div>
  );
}