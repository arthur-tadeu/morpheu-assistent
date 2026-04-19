import React from 'react';
import { HelpCircle, MessageCircle, Mail, Code2 } from 'lucide-react';

const faqs = [
  { q: 'Preciso pagar para usar?', a: 'Não! O modelo básico é gratuito e você pode usar sua própria chave da API se preferir o modo nuvem.' },
  { q: 'Como configuro o contexto do meu negócio?', a: 'O pacote inclui uma pasta /admin com um painel visual. Basta abrir o index.html e digitar as informações.' },
  { q: 'Funciona em qualquer site?', a: 'Sim! Basta colar a tag de script no seu HTML. Funciona com WordPress, Wix, HTML puro, React, etc.' },
  { q: 'E se o navegador não tiver WebGPU?', a: 'O agent.js detecta automaticamente e pode usar um fallback para Cloud APIs (Groq/OpenAI) ou respostas estáticas.' }
];

export default function Support() {
  return (
    <section id="suporte" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/3">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">FAQ & Suporte</h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Tem dúvidas? Estamos aqui para ajudar. Se não encontrar o que procura, entre em contato via e-mail ou GitHub.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm border border-gray-100">
                <Mail className="text-blue-600" />
                <span className="font-medium">suporte@agent-ia.com</span>
              </div>
              <div className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm border border-gray-100">
                <Code2 className="text-gray-900" />
                <span className="font-medium">github.com/agent-ia</span>
              </div>
            </div>
          </div>

          <div className="flex-1 space-y-4">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <summary className="flex items-center justify-between p-6 cursor-pointer font-bold text-gray-900 list-none">
                  {faq.q}
                  <HelpCircle className="w-5 h-5 text-blue-600 group-open:rotate-180 transition-transform" />
                </summary>
                <div className="px-6 pb-6 text-gray-600 leading-relaxed">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
