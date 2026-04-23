(async function () {
  // 1. LOAD CONFIG
  const scriptTag = document.currentScript;
  const configPath = scriptTag?.dataset?.config || './config.json';
  let config;
  
  try {
    const response = await fetch(configPath);
    config = await response.json();
  } catch (e) {
    console.error('AgentIA: Falha ao carregar config.json', e);
    return;
  }

  // 2. SYSTEM PROMPT
  const systemPrompt = `
    Você é o assistente virtual "${config.botName}".
    Responda sempre em ${config.language || 'pt-BR'}.
    Seja simpático, direto e use no máximo 3 frases por resposta.

    Informações sobre o negócio:
    ${config.businessContext}

    Se não souber responder, diga exatamente:
    "${config.fallback}"
  `;

  // 3. CONVERSATION HISTORY
  const history = [];

  // 4. RESPONSE ENGINE
  async function getResponse(userMessage) {
    history.push({ role: 'user', content: userMessage });

    let reply = '';
    try {
      if (config.mode === 'cloud') {
        reply = await cloudResponse(userMessage);
      } else if (config.mode === 'local') {
        reply = await localResponse(userMessage);
      }
    } catch (err) {
      console.error('Inference error:', err);
      reply = config.fallback;
    }

    history.push({ role: 'assistant', content: reply });
    return reply;
  }

  async function cloudResponse(message) {
    const endpoints = {
      groq: 'https://api.groq.com/openai/v1/chat/completions',
      openai: 'https://api.openai.com/v1/chat/completions',
      gemini: 'https://generativelanguage.googleapis.com/v1beta/' // Simplified
    };

    const endpoint = endpoints[config.cloud.provider] || endpoints.groq;

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${config.cloud.apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: config.cloud.model,
        messages: [
          { role: 'system', content: systemPrompt },
          ...history.slice(-10)
        ]
      })
    });
    
    const data = await res.json();
    return data.choices[0].message.content;
  }

  async function localResponse(message) {
    if (!navigator.gpu) {
      console.warn('WebGPU não suportado. Usando fallback.');
      return config.fallback;
    }

    if (!window._agentLLM) {
      const { CreateMLCEngine } = await import('https://esm.run/@mlc-ai/web-llm');
      window._agentLLM = await CreateMLCEngine(
        config.local.model,
        { initProgressCallback: (report) => {
          const loading = document.getElementById('_agent-loading');
          if (loading) loading.textContent = `Carregando IA: ${Math.round(report.progress * 100)}%`;
        }}
      );
    }

    const result = await window._agentLLM.chat.completions.create({
      messages: [
        { role: 'system', content: systemPrompt },
        ...history.slice(-10)
      ]
    });
    return result.choices[0].message.content;
  }

  // 5. UI INJECTION
  injectWidget();

  function injectWidget() {
    const color = config.primaryColor || '#2563EB';

    const style = document.createElement('style');
    style.textContent = `
      #_agent-btn {
        position: fixed; bottom: 24px; right: 24px;
        width: 60px; height: 60px; border-radius: 50%;
        background: ${color}; border: none; cursor: pointer;
        box-shadow: 0 4px 20px rgba(0,0,0,0.25);
        font-size: 28px; z-index: 999999;
        transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        display: flex; items-center; justify-center;
      }
      #_agent-btn:hover { transform: scale(1.1) rotate(5deg); }
      #_agent-box {
        position: fixed; bottom: 100px; right: 24px;
        width: 380px; height: 550px; max-height: 80vh;
        background: white; border-radius: 24px;
        box-shadow: 0 12px 40px rgba(0,0,0,0.15);
        display: none; flex-direction: column;
        font-family: 'Inter', system-ui, -apple-system, sans-serif;
        z-index: 999998; overflow: hidden;
        border: 1px solid rgba(0,0,0,0.05);
      }
      #_agent-box.open { display: flex; animation: _agent-slide-up 0.3s ease-out; }
      @keyframes _agent-slide-up {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
      }
      #_agent-header {
        background: ${color}; color: white;
        padding: 20px; font-weight: 700;
        display: flex; justify-content: space-between; align-items: center;
      }
      #_agent-messages {
        flex: 1; overflow-y: auto;
        padding: 20px; display: flex;
        flex-direction: column; gap: 12px;
        background: #fcfcfc;
      }
      ._msg-user {
        align-self: flex-end; background: ${color};
        color: white; padding: 10px 16px;
        border-radius: 18px 18px 4px 18px; max-width: 85%;
        font-size: 14px; line-height: 1.4;
      }
      ._msg-bot {
        align-self: flex-start; background: white;
        color: #1a1a1a; padding: 10px 16px;
        border-radius: 18px 18px 18px 4px; max-width: 85%;
        font-size: 14px; line-height: 1.4;
        box-shadow: 0 2px 5px rgba(0,0,0,0.05);
      }
      #_agent-input-row {
        display: flex; padding: 16px; gap: 10px;
        border-top: 1px solid #f0f0f0; background: white;
      }
      #_agent-input {
        flex: 1; padding: 10px 15px; border-radius: 12px;
        border: 1px solid #e0e0e0; font-size: 14px;
        outline: none; transition: border-color 0.2s;
      }
      #_agent-input:focus { border-color: ${color}; }
      #_agent-send {
        background: ${color}; color: white;
        border: none; border-radius: 12px;
        padding: 0 16px; cursor: pointer;
        font-weight: 600; transition: opacity 0.2s;
      }
      #_agent-send:hover { opacity: 0.9; }
      #_agent-loading {
        padding: 0 20px 10px; font-size: 12px;
        color: #999; display: none;
      }
    `;
    document.head.appendChild(style);

    document.body.insertAdjacentHTML('beforeend', `
      <button id="_agent-btn" title="Falar com ${config.botName}">💬</button>
      <div id="_agent-box">
        <div id="_agent-header">
          <span>${config.botName}</span>
          <button id="_agent-close" style="background:none;border:none;color:white;cursor:pointer;font-size:24px">&times;</button>
        </div>
        <div id="_agent-messages">
          <div class="_msg-bot">${config.greeting}</div>
        </div>
        <div id="_agent-loading">Digitando...</div>
        <div id="_agent-input-row">
          <input id="_agent-input" type="text" placeholder="Como posso ajudar?" />
          <button id="_agent-send">Enviar</button>
        </div>
      </div>
    `);

    const btn = document.getElementById('_agent-btn');
    const box = document.getElementById('_agent-box');
    const close = document.getElementById('_agent-close');
    const input = document.getElementById('_agent-input');
    const send = document.getElementById('_agent-send');

    btn.onclick = () => box.classList.toggle('open');
    close.onclick = () => box.classList.remove('open');
    send.onclick = sendMessage;
    input.onkeydown = (e) => { if (e.key === 'Enter') sendMessage(); };
  }

  async function sendMessage() {
    const input = document.getElementById('_agent-input');
    const msgs = document.getElementById('_agent-messages');
    const loading = document.getElementById('_agent-loading');
    const text = input.value.trim();
    if (!text) return;

    input.value = '';
    msgs.insertAdjacentHTML('beforeend', `<div class="_msg-user">${text}</div>`);
    loading.style.display = 'block';
    loading.textContent = 'Pensando...';
    msgs.scrollTop = msgs.scrollHeight;

    const reply = await getResponse(text);

    loading.style.display = 'none';
    msgs.insertAdjacentHTML('beforeend', `<div class="_msg-bot">${reply}</div>`);
    msgs.scrollTop = msgs.scrollHeight;
  }
})();
