import React, { useState } from 'react';
import JSZip from 'jszip';
import { Download, Loader2 } from 'lucide-react';

export default function DownloadButton() {
  const [downloading, setDownloading] = useState(false);

  async function handleDownload() {
    setDownloading(true);
    try {
      const zip = new JSZip();

      // In a real environment, these would be in the public folder
      // For this build, I'll ensure they exist or simulate the paths
      const filesToFetch = [
        { path: 'agent.js', name: 'agent.js' },
        { path: 'config.json', name: 'config.json' },
        { path: 'admin/index.html', name: 'admin/index.html' },
        { path: 'admin/admin.js', name: 'admin/admin.js' },
        { path: 'admin/admin.css', name: 'admin/admin.css' },
      ];

      for (const file of filesToFetch) {
        // We'll fetch from the public/agent-package directory
        const response = await fetch(`/agent-package/${file.path}`);
        if (!response.ok) throw new Error(`Falha ao carregar ${file.path}`);
        const content = await response.text();
        zip.file(file.name, content);
      }

      const blob = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'ai-agent-package.zip';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Download failed:', error);
      alert('Erro ao gerar o pacote. Verifique se os arquivos base estão disponíveis.');
    } finally {
      setDownloading(false);
    }
  }

  return (
    <button
      onClick={handleDownload}
      disabled={downloading}
      id="download"
      className="group relative flex items-center gap-3 bg-blue-600 hover:bg-blue-500 text-white px-8 py-5 rounded-2xl font-bold text-xl transition-all duration-300 shadow-xl shadow-blue-500/30 hover:shadow-blue-500/50 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
      
      {downloading ? (
        <Loader2 className="w-6 h-6 animate-spin" />
      ) : (
        <Download className="w-6 h-6 animate-bounce" />
      )}
      
      <span>{downloading ? 'Gerando Pacote...' : 'Baixar Agent Grátis'}</span>
      
      {!downloading && (
        <span className="absolute -top-1 -right-1 bg-red-500 text-[10px] px-2 py-0.5 rounded-full animate-pulse uppercase tracking-wider">
          Novo
        </span>
      )}
    </button>
  );
}
