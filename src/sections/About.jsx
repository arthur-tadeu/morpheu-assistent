import React from 'react';
import { Target, Users, Zap } from 'lucide-react';

export default function About() {
  return (
    <section id="sobre" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800" 
                alt="Equipe trabalhando" 
                className="rounded-3xl shadow-2xl"
              />
              <div className="absolute -bottom-10 -right-10 bg-blue-600 text-white p-8 rounded-3xl shadow-2xl hidden md:block">
                <p className="text-4xl font-extrabold mb-1">100%</p>
                <p className="text-sm font-bold uppercase tracking-wider opacity-80">Local Inference</p>
              </div>
            </div>
          </div>

          <div className="flex-1">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Democratizando a IA para Pequenos Negócios</h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Nascemos da necessidade de simplificar a tecnologia. Chatbots tradicionais são caros, complexos e muitas vezes invadem a privacidade do cliente.
            </p>
            
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center shrink-0">
                  <Target className="text-blue-600" />
                </div>
                <div>
                  <h4 className="font-bold text-xl text-gray-900">Missão</h4>
                  <p className="text-gray-600">Eliminar barreiras técnicas e financeiras para o uso de IA em sites locais.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center shrink-0">
                  <Users className="text-green-600" />
                </div>
                <div>
                  <h4 className="font-bold text-xl text-gray-900">Visão</h4>
                  <p className="text-gray-600">Ser a solução padrão de atendimento local, privada e segura para a web.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
