"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Lock, User, ArrowRight, ShieldCheck, Globe, AlertCircle } from "lucide-react";
import { toast } from "react-hot-toast";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (userData: any) => void;
}

export default function AuthModal({ isOpen, onClose, onLoginSuccess }: AuthModalProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  
  // Estados del formulario
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulación de delay de red
    setTimeout(() => {
      const storedUsers = JSON.parse(localStorage.getItem("bizcore_registered_users") || "[]");

      if (isLogin) {
        // --- LÓGICA DE INICIO DE SESIÓN ESTRICTA ---
        const user = storedUsers.find((u: any) => u.email === email && u.password === password);
        
        if (user) {
          toast.success(`Bienvenido de nuevo, ${user.name}`);
          onLoginSuccess(user);
        } else {
          toast.error("Credenciales inválidas. Verifica tu correo y contraseña.");
        }
      } else {
        // --- LÓGICA DE REGISTRO ESTRICTA ---
        if (password.length < 6) {
          toast.error("La contraseña debe tener al menos 6 caracteres.");
          setLoading(false);
          return;
        }

        const userExists = storedUsers.some((u: any) => u.email === email);
        if (userExists) {
          toast.error("Este correo ya está registrado. Intenta iniciar sesión.");
        } else {
          const newUser = { name, email, password };
          storedUsers.push(newUser);
          localStorage.setItem("bizcore_registered_users", JSON.stringify(storedUsers));
          toast.success("Cuenta creada con éxito. Ahora puedes entrar.");
          setIsLogin(true); // Redirigir a login tras registro
        }
      }
      setLoading(false);
    }, 1000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="absolute inset-0 bg-slate-950/95 backdrop-blur-2xl" 
          />
          
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            className="relative bg-white dark:bg-slate-900 w-full max-w-md p-8 rounded-[2.5rem] shadow-2xl border border-slate-200 dark:border-slate-800"
          >
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white mx-auto mb-4 shadow-lg">
                <ShieldCheck size={32} />
              </div>
              <h2 className="text-2xl font-black dark:text-white uppercase tracking-tighter">
                {isLogin ? "Acceso Restringido" : "Registro de Consultor"}
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {!isLogin && (
                <div className="relative">
                  <User className="absolute left-4 top-4 text-slate-400" size={18} />
                  <input 
                    type="text" placeholder="Nombre completo" required 
                    value={name} onChange={(e) => setName(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-600 transition-all" 
                  />
                </div>
              )}
              
              <div className="relative">
                <Mail className="absolute left-4 top-4 text-slate-400" size={18} />
                <input 
                  type="email" placeholder="Email corporativo" required 
                  value={email} onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-600 transition-all" 
                />
              </div>

              <div className="relative">
                <Lock className="absolute left-4 top-4 text-slate-400" size={18} />
                <input 
                  type="password" placeholder="Contraseña" required 
                  value={password} onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-600 transition-all" 
                />
              </div>

              <button 
                disabled={loading}
                className="w-full py-5 bg-blue-600 text-white rounded-2xl font-black hover:bg-blue-700 transition-all flex items-center justify-center gap-2"
              >
                {loading ? "Validando..." : (isLogin ? "VERIFICAR IDENTIDAD" : "CREAR CUENTA")}
                {!loading && <ArrowRight size={20} />}
              </button>
            </form>

            <button 
              onClick={() => { setIsLogin(!isLogin); setEmail(""); setPassword(""); }}
              className="w-full mt-6 text-xs font-bold text-slate-500 hover:text-blue-500 transition uppercase tracking-widest"
            >
              {isLogin ? "¿Solicitar acceso al sistema?" : "¿Ya tienes cuenta? Entrar"}
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}