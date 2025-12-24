"use client";
import { useState } from "react";
import { Check, X, Zap, Star, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-hot-toast";

const plans = [
  { 
    name: "Starter", 
    price: { monthly: 29, annual: 290 },
    icon: <Zap className="text-blue-500" />,
    features: ["SEO Básico", "3 Redes Sociales", "Soporte vía Email"],
    details: "Ideal para pequeños negocios que están empezando su camino digital. Incluye auditoría mensual y reportes básicos de tráfico."
  },
  { 
    name: "Pro", 
    price: { monthly: 89, annual: 890 },
    popular: true,
    icon: <Star className="text-orange-500" />,
    features: ["SEO Avanzado", "Ads Ilimitados", "Gestor de cuenta VIP", "Contenido Semanal"],
    details: "Nuestro plan más vendido. Diseñado para empresas que quieren escalar agresivamente. Incluye acceso a nuestro dashboard privado de métricas."
  },
  { 
    name: "Elite", 
    price: { monthly: 199, annual: 1990 },
    icon: <ShieldCheck className="text-emerald-500" />,
    features: ["Estrategia Omnicanal", "Producción de Video", "API de Ventas", "SLA 99.9%"],
    details: "Solución completa para corporaciones. Branding total, campañas globales y soporte técnico 24/7 con respuesta en menos de 1 hora."
  }
];

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<any>(null);

  const handleStart = (planName: string) => {
    toast.success(`Iniciando suscripción al plan ${planName}...`, {
      icon: '🚀',
      style: { borderRadius: '15px', background: '#333', color: '#fff' }
    });
  };

  return (
    <section id="precios" className="py-24 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black dark:text-white mb-6">Inversión Inteligente</h2>
          <div className="inline-flex items-center gap-2 bg-gray-100 dark:bg-gray-900 p-1 rounded-2xl">
            <button onClick={() => setIsAnnual(false)} className={`px-6 py-2 rounded-xl transition ${!isAnnual ? 'bg-blue-600 text-white shadow-lg' : 'dark:text-white'}`}>Mensual</button>
            <button onClick={() => setIsAnnual(true)} className={`px-6 py-2 rounded-xl transition ${isAnnual ? 'bg-blue-600 text-white shadow-lg' : 'dark:text-white'}`}>Anual (-20%)</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className={`p-8 rounded-[2.5rem] border ${plan.popular ? 'border-blue-500 ring-4 ring-blue-500/10' : 'border-gray-100 dark:border-gray-800'} dark:bg-gray-900/50`}
            >
              <div className="mb-4">{plan.icon}</div>
              <h3 className="text-2xl font-bold dark:text-white mb-4">{plan.name}</h3>
              <div className="text-5xl font-black dark:text-white mb-6">
                ${isAnnual ? plan.price.annual : plan.price.monthly}<span className="text-lg font-normal text-gray-500">/{isAnnual ? 'año' : 'mes'}</span>
              </div>
              <ul className="space-y-4 mb-8">
                {plan.features.map((f, idx) => (
                  <li key={idx} className="flex items-center gap-2 dark:text-gray-300"><Check size={18} className="text-blue-500"/> {f}</li>
                ))}
              </ul>
              <div className="space-y-3">
                <button onClick={() => handleStart(plan.name)} className={`w-full py-4 rounded-2xl font-bold ${plan.popular ? 'bg-blue-600 text-white shadow-xl' : 'bg-gray-100 dark:bg-gray-800 dark:text-white'}`}>Comenzar Ahora</button>
                <button onClick={() => setSelectedPlan(plan)} className="w-full text-sm font-bold text-blue-600 hover:underline">Ver más detalles</button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* MODAL DETALLES */}
      <AnimatePresence>
        {selectedPlan && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedPlan(null)} className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="relative bg-white dark:bg-gray-900 w-full max-w-lg p-10 rounded-[3rem] shadow-2xl">
              <button onClick={() => setSelectedPlan(null)} className="absolute top-6 right-6 p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full"><X /></button>
              <div className="mb-6">{selectedPlan.icon}</div>
              <h3 className="text-3xl font-black dark:text-white mb-4">Plan {selectedPlan.name}</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed text-lg">{selectedPlan.details}</p>
              <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-2xl mb-8">
                <h4 className="font-bold dark:text-white mb-4 italic">¿Qué incluye exactamente?</h4>
                {selectedPlan.features.map((f: string, i: number) => (
                  <div key={i} className="flex gap-2 mb-2 dark:text-gray-300"><Check size={16} className="text-blue-500"/> {f}</div>
                ))}
              </div>
              <button onClick={() => { handleStart(selectedPlan.name); setSelectedPlan(null); }} className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold text-lg">Confirmar Selección</button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}