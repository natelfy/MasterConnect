import { GraduationCap } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-8">
      <div className="bg-white p-12 rounded-2xl shadow-xl flex flex-col items-center gap-6 max-w-md w-full border border-gray-100">
        <div className="bg-blue-600 p-4 rounded-full text-white shadow-lg">
          <GraduationCap size={48} />
        </div>
        
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
            MasterConnect
          </h1>
          <p className="text-gray-500 mt-2">
            La plateforme d'attribution de projets L3C2
          </p>
        </div>

        <div className="flex flex-col gap-3 w-full mt-4">
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition-all shadow-md active:scale-95">
            Se connecter
          </button>
          <p className="text-xs text-center text-gray-400">
            Version 1.0.0 - Projet Universitaire
          </p>
        </div>
      </div>
    </main>
  );
}