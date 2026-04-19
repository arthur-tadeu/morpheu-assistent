import React from 'react';
import { Coffee, GraduationCap, Building2, Utensils } from 'lucide-react';

const cases = [
  {
    title: 'Loja de Açaí',
    description: 'Responda sobre sabores, promoções do dia e horários de entrega automaticamente.',
    icon: <Coffee className="w-6 h-6" />,
    color: 'bg-purple-100 text-purple-600'
  },
  {
    title: 'Clínica Médica',
    description: 'Informe especialidades, convênios atendidos e documentos necessários para agendamento.',
    icon: <GraduationCap className="w-6 h-6" />,
    color: 'bg-blue-100 text-blue-600'
  },
  {
    title: 'Imobiliária',
    description: 'Faça a triagem inicial de interessados e liste bairros atendidos e faixas de preço.',
    icon: <Building2 className="w-6 h-6" />,
    color: 'bg-green-100 text-green-600'
  },
  {
    title: 'Restaurante',
    description: 'Mostre o cardápio, informe sobre reservas e políticas de alergênicos.',
    icon: <Utensils className="w-6 h-6" />,
    color: 'bg-orange-100 text-orange-600'
  }
];

export default function UseCases() {
  return (
    <section id="casos" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Casos de Uso</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Versatilidade total para qualquer tipo de negócio local ou digital.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cases.map((item, i) => (
            <div key={i} className="p-8 rounded-3xl border border-gray-100 hover:shadow-lg transition-all text-center flex flex-col items-center group">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${item.color}`}>
                {item.icon}
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h4>
              <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
