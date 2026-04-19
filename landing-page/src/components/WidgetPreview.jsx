import React from 'react';
import { motion } from 'framer-motion';

export default function WidgetPreview() {
  return (
    <div className="relative w-full max-w-[400px] aspect-[4/5] bg-gray-100 rounded-3xl shadow-2xl overflow-hidden border-8 border-gray-900 mx-auto">
      {/* Mock Browser UI */}
      <div className="bg-gray-200 p-3 flex gap-2 items-center">
        <div className="flex gap-1">
          <div className="w-2 h-2 rounded-full bg-red-400" />
          <div className="w-2 h-2 rounded-full bg-yellow-400" />
          <div className="w-2 h-2 rounded-full bg-green-400" />
        </div>
        <div className="bg-white rounded-full flex-1 h-4 px-3 flex items-center">
          <div className="w-20 h-1.5 bg-gray-200 rounded-full" />
        </div>
      </div>

      <div className="p-6 space-y-4">
        <div className="h-4 bg-gray-300 rounded-full w-3/4" />
        <div className="h-4 bg-gray-300 rounded-full w-full" />
        <div className="h-4 bg-gray-300 rounded-full w-1/2" />
        
        <div className="grid grid-cols-2 gap-4 mt-8">
          <div className="h-24 bg-gray-200 rounded-xl" />
          <div className="h-24 bg-gray-200 rounded-xl" />
        </div>
      </div>

      {/* Floating Widget Preview */}
      <motion.div
        animate={{
          y: [0, -10, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute bottom-6 right-6 w-full max-w-[280px] bg-white rounded-2xl shadow-xl border border-gray-100 flex flex-col overflow-hidden"
      >
        <div className="bg-blue-600 p-3 flex justify-between items-center text-white">
          <span className="text-xs font-semibold">Assistente AI</span>
          <span className="text-sm">×</span>
        </div>
        <div className="p-4 space-y-3">
          <div className="flex justify-start">
            <div className="bg-gray-100 p-2 rounded-lg rounded-tl-none text-[10px] max-w-[80%]">
              Olá! Como posso ajudar sua empresa hoje?
            </div>
          </div>
          <div className="flex justify-end">
            <div className="bg-blue-600 text-white p-2 rounded-lg rounded-tr-none text-[10px] max-w-[80%]">
              Quais são seus horários?
            </div>
          </div>
          <div className="flex justify-start">
            <div className="bg-gray-100 p-2 rounded-lg rounded-tl-none text-[10px] max-w-[80%]">
              Funcionamos de segunda a sábado, das 09h às 18h.
            </div>
          </div>
        </div>
        <div className="p-2 border-top border-gray-100 flex gap-2">
          <div className="h-6 bg-gray-50 flex-1 rounded border border-gray-200" />
          <div className="w-10 h-6 bg-blue-600 rounded" />
        </div>
      </motion.div>
      
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute bottom-6 right-6 w-12 h-12 bg-blue-600 rounded-full shadow-lg flex items-center justify-center text-white"
        style={{ zIndex: 10 }}
      >
        💬
      </motion.div>
    </div>
  );
}
