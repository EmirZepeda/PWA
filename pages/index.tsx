import React, { useState, useEffect } from 'react';
// import Head from 'next/head'; // Puedes descomentar esto en tu proyecto local si lo necesitas
import { Share2, Percent, Calculator, Bell, Wifi, WifiOff, Smartphone, BookOpen, ChevronRight, RefreshCw, CheckCircle } from 'lucide-react';

// --- 1. SPLASH SCREEN (Pantalla de carga) ---
const Splash = ({ onFinish }: { onFinish: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(onFinish, 2500); // 2.5 segundos de splash
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-900 text-white animate-fadeIn">
      <div className="relative">
        <div className="w-24 h-24 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 animate-bounce shadow-lg shadow-indigo-500/50">
          <Percent size={48} className="text-white" />
        </div>
        <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-400 rounded-full flex items-center justify-center animate-ping"></div>
      </div>
      <h1 className="text-4xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">
        ProporciMate
      </h1>
      <p className="text-slate-400 mt-2 text-sm font-medium">Matemáticas para la vida real</p>
      
      <div className="mt-8 w-32 h-1 bg-slate-700 rounded-full overflow-hidden">
        <div className="h-full bg-indigo-500 animate-loading-bar"></div>
      </div>
    </div>
  );
};

// --- 2. COMPONENTE PRINCIPAL ---
export default function App() {
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState('home'); // 'home', 'calculator', 'theory'
  const [isOnline, setIsOnline] = useState(true);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);

  // Simulación de carga inicial y detección de red
  useEffect(() => {
    setIsOnline(navigator.onLine);
    
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Verificar permisos de notificación
    if ('Notification' in window && Notification.permission === 'granted') {
      setNotificationsEnabled(true);
    }

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Función para vibrar (Feedback háptico)
  const vibrateDevice = (ms = 50) => {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(ms);
    }
  };

  const handleNotificationRequest = () => {
    vibrateDevice(100);
    if (!('Notification' in window)) {
      alert("Tu navegador no soporta notificaciones.");
      return;
    }
    Notification.requestPermission().then((permission) => {
      if (permission === 'granted') {
        setNotificationsEnabled(true);
        new Notification("¡ProporciMate Activado!", {
          body: "Te recordaremos practicar porcentajes mañana.",
          icon: "/icons/icon-192.png" 
        });
      }
    });
  };

  if (loading) {
    return <Splash onFinish={() => setLoading(false)} />;
  }

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white pb-24">
      {/* NOTA: En tu proyecto local, si descomentas el import de 'next/head' arriba,
         puedes usar este bloque para mejorar el SEO y el color de la barra del navegador:
         
         <Head>
           <title>ProporciMate</title>
           <meta name="theme-color" content="#0f172a" />
         </Head>
      */}

      {/* HEADER */}
      <header className="sticky top-0 z-40 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 px-4 py-3 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={() => { vibrateDevice(); setView('home'); }}
        >
          <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
            <Percent size={18} className="text-white" />
          </div>
          <span className="font-bold text-lg tracking-tight">ProporciMate</span>
        </div>
        
        <div className="flex items-center gap-3">
          {isOnline ? (
            <span className="flex items-center gap-1 text-xs text-green-400 bg-green-400/10 px-2 py-1 rounded-full border border-green-400/20">
              <Wifi size={12} /> <span className="hidden sm:inline">Online</span>
            </span>
          ) : (
            <span className="flex items-center gap-1 text-xs text-rose-400 bg-rose-400/10 px-2 py-1 rounded-full border border-rose-400/20 animate-pulse">
              <WifiOff size={12} /> Offline
            </span>
          )}
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="p-4 max-w-md mx-auto">
        
        {/* VIEW: HOME */}
        {view === 'home' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 shadow-lg shadow-indigo-900/20">
              <h2 className="text-2xl font-bold mb-2">¡Hola, Emir! 👋</h2>
              <p className="text-indigo-100 text-sm mb-4">
                Hoy es un buen día para dominar las proporciones y razones.
              </p>
              {!notificationsEnabled && (
                <button 
                  onClick={handleNotificationRequest}
                  className="bg-white/10 hover:bg-white/20 text-white text-xs font-semibold py-2 px-4 rounded-full flex items-center gap-2 transition-all border border-white/10"
                >
                  <Bell size={14} /> Activar Recordatorios
                </button>
              )}
            </div>

            <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider">Módulos de Aprendizaje</h3>
            <div className="grid grid-cols-1 gap-4">
              <ModuleCard 
                title="Calculadora de Porcentajes"
                desc="Descuentos, propinas e IVA."
                icon={<Calculator size={24} className="text-emerald-400" />}
                color="hover:border-emerald-500/50"
                onClick={() => { vibrateDevice(); setView('calculator'); }}
              />
              <ModuleCard 
                title="Teoría: Proporcionalidad"
                desc="Aprende reglas de tres y variaciones."
                icon={<BookOpen size={24} className="text-blue-400" />}
                color="hover:border-blue-500/50"
                onClick={() => { vibrateDevice(); setView('theory'); }}
              />
            </div>
             
             <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700 flex items-center gap-3">
                <div className="bg-slate-700 p-2 rounded-full">
                  <Smartphone size={20} className="text-indigo-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-slate-200">Datos Locales & Offline</h4>
                  <p className="text-xs text-slate-400">Tu progreso se guarda en tu dispositivo.</p>
                </div>
             </div>
          </div>
        )}

        {/* VIEW: CALCULATOR */}
        {view === 'calculator' && (
          <CalculatorView onBack={() => setView('home')} vibrate={vibrateDevice} />
        )}

        {/* VIEW: THEORY */}
        {view === 'theory' && (
          <TheoryView onBack={() => setView('home')} vibrate={vibrateDevice} isOnline={isOnline} />
        )}

      </main>

      {/* BOTTOM NAV */}
      <nav className="fixed bottom-0 w-full bg-slate-900 border-t border-slate-800 p-2 pb-6 z-40 safe-area-bottom">
        <div className="max-w-md mx-auto flex justify-around items-center">
          <NavBtn icon={<BookOpen size={20} />} active={view === 'home'} label="Inicio" onClick={() => setView('home')} />
          <div className="w-12 h-12 -mt-8 bg-indigo-500 rounded-full flex items-center justify-center shadow-lg shadow-indigo-500/40 border-4 border-slate-900 cursor-pointer hover:scale-105 transition-transform"
               onClick={() => { vibrateDevice(); setView('calculator'); }}>
            <Calculator size={24} className="text-white" />
          </div>
          <NavBtn icon={<Bell size={20} />} active={notificationsEnabled} label="Avisos" onClick={handleNotificationRequest} />
        </div>
      </nav>
      
      {/* CSS Animaciones Globales */}
      <style jsx global>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fadeIn { animation: fadeIn 0.5s ease-out forwards; }
        @keyframes loading-bar { 0% { width: 0%; } 50% { width: 70%; } 100% { width: 100%; } }
        .animate-loading-bar { animation: loading-bar 2s ease-in-out infinite; }
      `}</style>
    </div>
  );
}

// --- SUB-COMPONENTES (Copia esto tal cual al final del archivo) ---

function ModuleCard({ title, desc, icon, color, onClick }: any) {
  return (
    <div onClick={onClick} className={`bg-slate-800 border border-slate-700 p-4 rounded-xl flex items-center justify-between cursor-pointer transition-all hover:bg-slate-800/80 active:scale-95 ${color}`}>
      <div className="flex items-center gap-4">
        <div className="bg-slate-900 p-3 rounded-lg border border-slate-700">{icon}</div>
        <div>
          <h4 className="font-semibold text-slate-100">{title}</h4>
          <p className="text-xs text-slate-400">{desc}</p>
        </div>
      </div>
      <ChevronRight size={18} className="text-slate-500" />
    </div>
  );
}

function NavBtn({ icon, active, label, onClick }: any) {
  return (
    <button onClick={onClick} className={`flex flex-col items-center gap-1 p-2 ${active ? 'text-indigo-400' : 'text-slate-500'}`}>
      {icon}
      <span className="text-[10px] font-medium">{label}</span>
    </button>
  );
}

function CalculatorView({ onBack, vibrate }: any) {
  const [amount, setAmount] = useState('');
  const [percentage, setPercentage] = useState(15);
  const [result, setResult] = useState<string | null>(null);

  const calculate = () => {
    vibrate(50);
    const val = parseFloat(amount);
    if (!isNaN(val)) {
      setResult((val * (percentage / 100)).toFixed(2));
    }
  };

  return (
    <div className="animate-fadeIn">
      <button onClick={onBack} className="text-slate-400 hover:text-white mb-4 text-sm flex items-center gap-1">&larr; Volver</button>
      <h2 className="text-2xl font-bold mb-6 text-emerald-400">Calculadora %</h2>
      <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 space-y-6">
        <div>
          <label className="block text-xs text-slate-400 mb-2 uppercase tracking-wider">Cantidad ($)</label>
          <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Ej. 500" className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3 text-white text-lg focus:ring-2 focus:ring-emerald-500 outline-none" />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-2 uppercase tracking-wider flex justify-between">
            <span>Porcentaje</span><span className="text-emerald-400 font-bold">{percentage}%</span>
          </label>
          <input type="range" min="0" max="100" value={percentage} onChange={(e) => setPercentage(Number(e.target.value))} className="w-full accent-emerald-500" />
        </div>
        <button onClick={calculate} className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 rounded-xl transition-all active:scale-95 shadow-lg shadow-emerald-500/20">Calcular Resultado</button>
        {result !== null && (
          <div className="mt-4 p-4 bg-slate-900 rounded-xl border border-emerald-500/30 flex justify-between items-center animate-fadeIn">
            <span className="text-slate-400 text-sm">El {percentage}% es:</span>
            <span className="text-2xl font-bold text-white">${result}</span>
          </div>
        )}
      </div>
    </div>
  );
}

function TheoryView({ onBack, isOnline, vibrate }: any) {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setData({
        title: "Proporcionalidad Directa",
        content: "Dos magnitudes son directamente proporcionales si al multiplicar o dividir una de ellas por un número, la otra queda multiplicada o dividida por ese mismo número.",
        example: "Si 1 kilo de manzanas cuesta $20, 2 kilos costarán $40.",
        formula: "y = k · x"
      });
      setLoading(false);
    }, 1500);
  }, []);

  return (
    <div className="animate-fadeIn">
      <button onClick={onBack} className="text-slate-400 hover:text-white mb-4 text-sm flex items-center gap-1">&larr; Volver</button>
      <h2 className="text-2xl font-bold mb-2 text-blue-400">Lección del Día</h2>
      {loading ? (
        <div className="flex flex-col items-center justify-center py-12 space-y-4">
          <RefreshCw className="animate-spin text-blue-500" size={32} />
          <p className="text-slate-400 text-sm">Obteniendo datos...</p>
        </div>
      ) : (
        <div className="space-y-4">
          {!isOnline && <div className="bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs p-2 rounded-lg flex items-center gap-2"><WifiOff size={14} /> Modo Offline (Caché)</div>}
          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
             <h3 className="text-xl font-semibold text-white mb-4">{data.title}</h3>
             <p className="text-slate-300 leading-relaxed mb-6">{data.content}</p>
             <div className="bg-blue-500/10 p-4 rounded-xl border-l-4 border-blue-500 mb-6">
               <h4 className="text-blue-300 text-sm font-bold uppercase mb-1">Ejemplo:</h4>
               <p className="text-slate-300 italic">"{data.example}"</p>
             </div>
             <div className="flex justify-between items-center border-t border-slate-700 pt-4">
                <span className="text-slate-400 text-sm font-mono">Fórmula: {data.formula}</span>
                <button onClick={() => vibrate(50)} className="bg-slate-700 hover:bg-slate-600 p-2 rounded-lg text-slate-300 transition-colors"><CheckCircle size={20} /></button>
             </div>
          </div>
        </div>
      )}
    </div>
  );
}