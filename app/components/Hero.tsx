"use client";

import { motion } from "framer-motion";
import { ArrowRight, BarChart3, Target } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-white dark:bg-gray-950">
      {/* Decoración de fondo (Efecto de luces) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-0 opacity-30 dark:opacity-20 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-400 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-500 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center">
          {/* Badge Superior */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 text-blue-600 dark:text-blue-400 text-sm font-bold mb-8"
          >
            <Target size={16} />
            <span>Agencia de Crecimiento Acelerado</span>
          </motion.div>

          {/* Título Principal */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-black tracking-tight dark:text-white mb-8 leading-[1.1]"
          >
            No buscamos clics,<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500 italic">
              Creamos Ventas.
            </span>
          </motion.h1>

          {/* Subtítulo / Descripción */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed"
          >
            Somos expertos en Marketing Digital enfocados en el ROI. Transformamos 
            marcas en líderes de mercado mediante estrategias de tráfico masivo y 
            optimización de conversión avanzada, liderada por "Jesus Moreno Castillo". 
          </motion.p>

          {/* Botones de Acción */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-5 justify-center items-center"
          >
            <a
              href="#contacto"
              className="group flex items-center gap-2 px-10 py-5 bg-blue-600 text-white rounded-full font-bold text-lg hover:bg-blue-700 transition-all shadow-2xl shadow-blue-500/40 transform hover:scale-105"
            >
              Escalar mi Negocio
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="#servicios"
              className="flex items-center gap-2 px-10 py-5 bg-white dark:bg-gray-900 dark:text-white rounded-full font-bold text-lg border border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all"
            >
              <BarChart3 size={20} />
              Ver Estrategias
            </a>
          </motion.div>

          {/* Prueba Social Rápida */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-16 pt-8 border-t border-gray-100 dark:border-gray-900 flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500"
          >
            <span className="text-xl font-bold dark:text-white">GOOGLE ADS</span>
            <span className="text-xl font-bold dark:text-white">META PARTNER</span>
            <span className="text-xl font-bold dark:text-white">TIKTOK ADS</span>
            <span className="text-xl font-bold dark:text-white">SHOPIFY</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}