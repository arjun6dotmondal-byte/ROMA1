
const chat = document.getElementById('chat');

const API_URL = 'https://roma-ai-backend.arjundmondal.workers.dev/chat';

function addBubble(text, kind) {
  const el = document.createElement('div');
  el.className = 'bubble ' + kind;
  el.textContent = text;
  chat.appendChild(el);
  chat.scrollTop = chat.scrollHeight;
  return el;
}

// Send message to ROMA AI
document.getElementById('chatForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const input = document.getElementById('message');
  const value = input.value.trim();

  if (!value) return;

  addBubble(value, 'user');
  input.value = '';

  const loading = addBubble('ROMA is thinking...', 'bot');

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        message: value
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.details || data.error || 'AI connection failed'
      );
    }

    loading.textContent = data.reply || 'No answer received.';

  } catch (error) {
    loading.textContent =
      'Sorry! ROMA connection error: ' + error.message;
  }
});

// Suggested prompts
document.querySelectorAll('[data-prompt]').forEach(button => {
  button.addEventListener('click', () => {
    document.getElementById('message').value =
      button.dataset.prompt;

    document.getElementById('message').focus();
  });
});

// Personal notes
const note = document.getElementById('note');

note.value = localStorage.getItem('roma_note') || '';

document.getElementById('saveNote').addEventListener('click', () => {
  localStorage.setItem('roma_note', note.value);

  document.getElementById('saved').textContent =
    'Note saved on this device.';
});

// Service worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('./sw.js')
      .catch(() => {});
  });
}

const chat = document.getElementById('chat');

const API_URL = 'https://roma-ai-backend.arjundotmondal.workers.dev/chat';

function addBubble(text, kind) {
  const el = document.createElement('div');
  el.className = 'bubble ' + kind;
  el.textContent = text;
  chat.appendChild(el);
  chat.scrollTop = chat.scrollHeight;
  return el;
}

document.getElementById('chatForm').addEventListener('submit', async e => {
  e.preventDefault();

  const input = document.getElementById('message');
  const value = input.value.trim();

  if (!value) return;

  addBubble(value, 'user');
  input.value = '';

  const loading = addBubble('ROMA is thinking...', 'bot');

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        message: value
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.details || data.error || 'AI connection failed');
    }

    loading.textContent = data.reply || 'No answer received.';

  } catch (error) {
    loading.textContent = 'ROMA connection error: ' + error.message;
  }
});

document.querySelectorAll('[data-prompt]').forEach(b => {
  b.addEventListener('click', () => {
    document.getElementById('message').value = b.dataset.prompt;
    document.getElementById('message').focus();
  });
});

const note = document.getElementById('note');
note.value = localStorage.getItem('roma_note') || '';

document.getElementById('saveNote').addEventListener('click', () => {
  localStorage.setItem('roma_note', note.value);
  document.getElementById('saved').textContent = 'Note saved on this device.';
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}
