import React from 'react';
import { Cpu, Lock, MousePointer2, Smartphone, Globe, MessageSquare, Zap } from 'lucide-react';

const features = [
  {
    title: 'IA 100% Local',
    description: 'O modelo roda no navegador do visitante usando WebGPU. Sem latência de rede e privacidade total.',
    icon: <Cpu className="w-8 h-8 text-blue-600" />
  },
  {
    title: 'Zero Servidor',
    description: 'Não precisa de backend, banco de dados ou APIs complexas. Apenas arquivos estáticos.',
    icon: <Globe className="w-8 h-8 text-green-600" />
  },
  {
    title: 'Modo Híbrido',
    description: 'Suporte a Groq, OpenAI e Gemini para dispositivos que não suportam WebGPU.',
    icon: <Zap className="w-8 h-8 text-yellow-600" />
  },
  {
    title: 'Customização Total',
    description: 'Personalize cores, nomes e contexto do negócio através de um painel visual intuitivo.',
    icon: <MousePointer2 className="w-8 h-8 text-purple-600" />
  },
  {
    title: 'Responsivo',
    description: 'Widget otimizado para mobile e desktop, adaptando-se a qualquer tamanho de tela.',
    icon: <Smartphone className="w-8 h-8 text-red-600" />
  },
  {
    title: 'LGPD Friendly',
    description: 'Os dados das conversas nunca saem do dispositivo do usuário. Perfeito para conformidade.',
    icon: <Lock className="w-8 h-8 text-blue-800" />
  }
];

export default function Features() {
  return (
    <section id="funcionalidades" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Funcionalidades Premium</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Tudo o que você precisa para oferecer um atendimento inteligente e seguro diretamente no seu site.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <div key={i} className="p-8 rounded-2xl border border-gray-100 hover:border-blue-200 hover:shadow-xl transition-all group">
              <div className="mb-6 group-hover:scale-110 transition-transform">{feature.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
