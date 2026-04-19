import React from 'react';
import { Download, Settings, Code } from 'lucide-react';

const steps = [
  {
    title: 'Baixar',
    description: 'Clique no botão de download e obtenha o pacote ZIP completo com agent.js, config.json e o painel Admin.',
    icon: <Download className="w-6 h-6" />
  },
  {
    title: 'Configurar',
    description: 'Abra o arquivo admin/index.html no seu navegador e personalize o comportamento do seu assistente sem código.',
    icon: <Settings className="w-6 h-6" />
  },
  {
    title: 'Embarcar',
    description: 'Suba os arquivos para seu site e cole uma única linha de código no HTML para ver a mágica acontecer.',
    icon: <Code className="w-6 h-6" />
  }
];

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Como Funciona</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Em menos de 5 minutos você terá uma IA personalizada atendendo seus clientes.
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-start gap-12 max-w-5xl mx-auto">
          {steps.map((step, i) => (
            <div key={i} className="flex-1 flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-blue-600/20 relative">
                {step.icon}
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 left-full w-24 h-0.5 bg-blue-200 -translate-y-1/2 z-0" />
                )}
                <div className="absolute -top-3 -left-3 w-8 h-8 bg-gray-900 text-white rounded-full flex items-center justify-center text-sm font-bold border-4 border-gray-50">
                  {i + 1}
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{step.title}</h3>
              <p className="text-gray-600 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 p-8 bg-white rounded-3xl border border-gray-100 shadow-sm max-w-3xl mx-auto flex items-center gap-6">
          <div className="flex-1 bg-gray-100 rounded-lg p-4 font-mono text-sm text-blue-600 overflow-x-auto whitespace-nowrap">
            &lt;script src="./agent.js" data-config="./config.json"&gt;&lt;/script&gt;
          </div>
          <p className="text-sm font-bold text-gray-900 shrink-0 uppercase tracking-widest bg-blue-50 px-4 py-2 rounded">Apenas Uma Linha</p>
        </div>
      </div>
    </section>
  );
}
