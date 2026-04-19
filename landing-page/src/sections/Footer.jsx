import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
              A
            </div>
            <span className="text-xl font-bold tracking-tight">AgentIA</span>
          </div>

          <div className="flex gap-8 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-white transition-colors">Privacidade</a>
            <a href="#" className="hover:text-white transition-colors">GitHub</a>
          </div>

          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} AgentIA. Feito com ❤️ e 100% Local.
          </p>
        </div>
      </div>
    </footer>
  );
}
