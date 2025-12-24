"use client";
import { motion } from "framer-motion";

const steps = [
  { id: "01", title: "Auditoría", desc: "Analizamos tu presencia actual y detectamos fugas de dinero." },
  { id: "02", title: "Estrategia", desc: "Diseñamos un plan de ataque personalizado según tus objetivos." },
  { id: "03", title: "Ejecución", desc: "Lanzamos campañas y optimizamos cada dólar invertido." },
  { id: "04", title: "Escalado", desc: "Multiplicamos los resultados que funcionan para dominar el mercado." },
];

export default function Process() {
  return (
    <section className="py-24 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black dark:text-white">Nuestro Método de 4 Pasos</h2>
          <p className="text-gray-500 mt-4">Sin magia, solo estrategia y datos reales.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.2 }}
              className="relative p-8 rounded-3xl bg-slate-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800"
            >
              <span className="text-6xl font-black text-blue-600/10 absolute top-4 right-4">{step.id}</span>
              <h3 className="text-xl font-bold dark:text-white mb-2">{step.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}