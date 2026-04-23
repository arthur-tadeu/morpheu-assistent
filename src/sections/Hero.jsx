import React from 'react';
import DownloadButton from '../components/DownloadButton';
import WidgetPreview from '../components/WidgetPreview';
import { ShieldCheck, Zap, Globe } from 'lucide-react';

export default function Hero() {
  return (
    <section className="pt-32 pb-20 overflow-hidden bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-bold mb-6 animate-fade-in">
              <ShieldCheck className="w-4 h-4" />
              100% Local — Privacidade por Design
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-extrabold text-gray-900 leading-tight mb-6">
              Seu assistente de IA, <span className="text-blue-600">dentro do seu site</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto lg:mx-0">
              Baixe um único arquivo, cole uma linha de código. 
              Seu cliente faz a pergunta, sua IA local responde instantaneamente. 
              Sem servidores caros, sem vazamento de dados.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start mb-12">
              <DownloadButton />
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                    <img src={`https://i.pravatar.cc/150?u=${i}`} alt="User" />
                  </div>
                ))}
                <div className="pl-6 text-sm text-gray-500 font-medium">
                  +500 empresas usando hoje
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-8 pt-10 border-t border-gray-100">
              <div className="flex flex-col items-center lg:items-start gap-2">
                <Zap className="w-6 h-6 text-yellow-500" />
                <span className="text-sm font-bold text-gray-900">Resposta Instantânea</span>
              </div>
              <div className="flex flex-col items-center lg:items-start gap-2">
                <Globe className="w-6 h-6 text-green-500" />
                <span className="text-sm font-bold text-gray-900">Funciona Offline*</span>
              </div>
              <div className="flex flex-col items-center lg:items-start gap-2">
                <ShieldCheck className="w-6 h-6 text-blue-500" />
                <span className="text-sm font-bold text-gray-900">LGPD Pro</span>
              </div>
            </div>
          </div>

          <div className="flex-1 w-full max-w-[600px]">
            <WidgetPreview />
          </div>
        </div>
      </div>
    </section>
  );
}
