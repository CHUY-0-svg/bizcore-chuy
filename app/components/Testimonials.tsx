"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, UserCircle } from "lucide-react";
import { toast } from "react-hot-toast";

export default function Testimonials() {
  const [reviews, setReviews] = useState([
    { name: "Carlos R.", role: "CEO de TechFlow", text: "BizCore transformó nuestra plataforma en tiempo récord." },
    { name: "Elena M.", role: "Fundadora de Bloom", text: "La velocidad de carga es brutal, mis ventas subieron 40%." }
  ]);

  const [newName, setNewName] = useState("");
  const [newText, setNewText] = useState("");

  // Cargar reseñas guardadas al iniciar
  useEffect(() => {
    const saved = localStorage.getItem("bizcore_reviews");
    if (saved) setReviews(JSON.parse(saved));
  }, []);

  const addReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newText) return;

    const updatedReviews = [{ name: newName, role: "Cliente Verificado", text: newText }, ...reviews];
    setReviews(updatedReviews);
    localStorage.setItem("bizcore_reviews", JSON.stringify(updatedReviews));
    
    setNewName("");
    setNewText("");
    toast.success("¡Gracias por tu reseña!", { icon: '👏' });
  };

  return (
    <section className="py-24 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-black text-center mb-16 dark:text-white uppercase tracking-tighter">Voces de éxito</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          <AnimatePresence>
            {reviews.map((r, i) => (
              <motion.div key={i} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="p-8 bg-white dark:bg-gray-800 rounded-[2rem] shadow-xl border border-gray-100 dark:border-gray-700">
                <div className="flex gap-1 mb-4 text-orange-400">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="italic text-gray-600 dark:text-gray-400 mb-6 text-lg">"{r.text}"</p>
                <div className="flex items-center gap-3">
                  <UserCircle size={40} className="text-blue-600" />
                  <div>
                    <div className="font-bold dark:text-white">{r.name}</div>
                    <div className="text-xs text-blue-600 font-bold uppercase">{r.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* FORMULARIO PARA AGREGAR RESEÑA */}
        <div className="max-w-xl mx-auto bg-white dark:bg-gray-800 p-10 rounded-[3rem] shadow-2xl border-2 border-dashed border-blue-200 dark:border-blue-900">
          <h3 className="text-2xl font-bold mb-6 dark:text-white text-center">Comparte tu experiencia</h3>
          <form onSubmit={addReview} className="space-y-4">
            <input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Tu Nombre" className="w-full p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border-none dark:text-white outline-none focus:ring-2 focus:ring-blue-500" />
            <textarea value={newText} onChange={(e) => setNewText(e.target.value)} placeholder="¿Qué tal fue trabajar con nosotros?" className="w-full p-4 h-24 rounded-2xl bg-gray-50 dark:bg-gray-900 border-none dark:text-white outline-none focus:ring-2 focus:ring-blue-500" />
            <button className="w-full py-4 bg-black dark:bg-blue-600 text-white rounded-2xl font-bold hover:scale-105 transition">Publicar Reseña</button>
          </form>
        </div>
      </div>
    </section>
  );
}