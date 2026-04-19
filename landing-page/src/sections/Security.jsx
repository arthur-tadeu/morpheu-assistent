import React from 'react';
import { ShieldCheck, EyeOff, ServerOff, CheckCircle2 } from 'lucide-react';

export default function Security() {
  return (
    <section id="seguranca" className="py-24 bg-brand-dark text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-600/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1">
            <h2 className="text-4xl font-bold mb-6">Segurança e LGPD Levadas a Sério</h2>
            <p className="text-blue-100 text-lg mb-10 leading-relaxed">
              Diferente de soluções SaaS tradicionais, nosso agente foi construído com a filosofia "Privacy First". 
              Seus dados e as conversas dos seus clientes nunca saem do dispositivo.
            </p>

            <div className="space-y-6">
              {[
                { title: 'Inferência Local via WebGPU', desc: 'O modelo de IA é carregado e executado inteiramente no hardware do visitante.', icon: <CheckCircle2 className="w-6 h-6 text-blue-400" /> },
                { title: 'Zero Coleta de Dados', desc: 'Não possuímos servidores centrais. Não há onde armazenar seus logs de conversa.', icon: <CheckCircle2 className="w-6 h-6 text-blue-400" /> },
                { title: 'Conformidade LGPD Nativa', desc: 'Como os dados não circulam pela rede, você está automaticamente protegido.', icon: <CheckCircle2 className="w-6 h-6 text-blue-400" /> },
                { title: 'Totalmente Auditável', desc: 'Código aberto e transparente. Você sabe exatamente o que está rodando.', icon: <CheckCircle2 className="w-6 h-6 text-blue-400" /> },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 p-6 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors">
                  <div className="shrink-0">{item.icon}</div>
                  <div>
                    <h4 className="font-bold text-xl mb-1">{item.title}</h4>
                    <p className="text-blue-100/70">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex-1 w-full max-w-lg lg:max-w-none">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-400 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />
              <div className="relative bg-gray-900 rounded-3xl p-10 border border-white/10">
                <div className="flex justify-center mb-8">
                  <ShieldCheck className="w-24 h-24 text-blue-500 animate-pulse" />
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-bold mb-4 italic">"Porque a confiança é o seu melhor produto."</h3>
                  <div className="flex items-center justify-center gap-8 mt-10">
                    <div className="flex flex-col items-center">
                      <EyeOff className="w-8 h-8 text-red-400 mb-2" />
                      <span className="text-xs uppercase tracking-tighter opacity-50">Sem Vigilância</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <ServerOff className="w-8 h-8 text-yellow-400 mb-2" />
                      <span className="text-xs uppercase tracking-tighter opacity-50">Sem Nuvem</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
