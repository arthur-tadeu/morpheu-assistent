// DOM ELEMENTS
const fields = ['botName', 'primaryColor', 'greeting', 'businessContext', 'fallback', 'apiKey'];
const el = id => document.getElementById(id);

// PREVIEW ELEMENTS
const pBtn = el('p-btn');
const pHeader = el('p-header');
const pGreeting = el('p-greeting');
const pName = el('p-header');
const pPrimaryColorHex = el('primaryColorHex');

// INITIAL STATE
let currentMode = 'cloud';
let currentConfig = {};

// SYNC COLOR PICKER AND HEX INPUT
el('primaryColor').addEventListener('input', (e) => {
  pPrimaryColorHex.value = e.target.value.toUpperCase();
  updatePreview();
});

pPrimaryColorHex.addEventListener('input', (e) => {
  if (/^#[0-9A-F]{6}$/i.test(e.target.value)) {
    el('primaryColor').value = e.target.value;
    updatePreview();
  }
});

// AUTO UPDATE PREVIEW
fields.forEach(id => {
  const fieldEl = el(id);
  if (fieldEl) fieldEl.addEventListener('input', updatePreview);
});

function updatePreview() {
  const name = el('botName').value || 'Assistente';
  const color = el('primaryColor').value || '#2563EB';
  const greeting = el('greeting').value || 'Olá! Como posso ajudar?';

  pName.textContent = name;
  pGreeting.textContent = greeting;
  pBtn.style.background = color;
  pHeader.style.background = color;
  
  // Set root variable for dynamic styles if needed
  document.documentElement.style.setProperty('--primary', color);
}

// MODE TOGGLE
document.querySelectorAll('.mode-btn').forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentMode = btn.dataset.mode;
    
    el('cloud-settings').style.display = currentMode === 'cloud' ? 'block' : 'none';
    el('local-settings').style.display = currentMode === 'local' ? 'block' : 'none';
  };
});

// SAVE CONFIG
el('saveBtn').onclick = () => {
  const provider = el('cloudProvider').value;
  const modelMap = {
    groq: 'llama-3.1-8b-instant',
    openai: 'gpt-4o-mini',
    gemini: 'gemini-1.5-flash'
  };

  const config = {
    botName: el('botName').value || 'Assistente',
    primaryColor: el('primaryColor').value,
    language: 'pt-BR',
    greeting: el('greeting').value || 'Olá!',
    mode: currentMode,
    cloud: {
      provider: provider,
      apiKey: el('apiKey').value,
      model: modelMap[provider]
    },
    local: {
      model: el('localModel').value,
      enabled: currentMode === 'local'
    },
    businessContext: el('businessContext').value,
    fallback: el('fallback').value || 'Não sei responder no momento.'
  };

  downloadJSON(config, 'config.json');
};

function downloadJSON(obj, filename) {
  const blob = new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

// INITIAL PREVIEW
updatePreview();
