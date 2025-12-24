"use client";
import { motion } from "framer-motion";

const stats = [
  { label: "Clientes Felices", value: "500+" },
  { label: "Proyectos Completados", value: "1.2k" },
  { label: "Soporte 24/7", value: "100%" },
  { label: "Países", value: "30+" },
];

export default function Stats() {
  return (
    <section className="bg-blue-600 py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {stats.map((stat, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
            <div className="text-blue-100 font-medium">{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}