
const API_URL =
  "https://roma-ai-backend.arjundotmondal.workers.dev/chat";

const chat = document.getElementById("chat");
const form = document.getElementById("chatForm");
const input = document.getElementById("message");

let firstMessage = true;

function addBubble(text, kind) {
  const el = document.createElement("div");
  el.className = "bubble " + kind;
  el.textContent = text;
  chat.appendChild(el);
  chat.scrollTop = chat.scrollHeight;
  return el;
}

async function sendToRoma(message) {
  const loading = addBubble("ROMA is thinking...", "bot");

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message: message
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.details || data.error || "HTTP " + response.status
      );
    }

    loading.textContent = data.reply || "ROMA returned no reply.";

  } catch (error) {
    console.error("ROMA Error:", error);
    loading.textContent =
      "ROMA connection error: " + error.message;
  }
}

if (form && input && chat) {
  form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const message = input.value.trim();
    if (!message) return;

    if (firstMessage) {
      chat.innerHTML = "";
      firstMessage = false;
    }

    addBubble(message, "user");
    input.value = "";

    const button = form.querySelector('button[type="submit"]');
    if (button) button.disabled = true;

    await sendToRoma(message);

    if (button) button.disabled = false;
    input.focus();
  });
}

// Suggested prompts
document.querySelectorAll("[data-prompt]").forEach(button => {
  button.addEventListener("click", () => {
    input.value = button.dataset.prompt;
    input.focus();
  });
});

// Personal notes
const note = document.getElementById("note");
const saveNote = document.getElementById("saveNote");
const saved = document.getElementById("saved");

if (note) {
  note.value = localStorage.getItem("roma_note") || "";
}

if (saveNote && note) {
  saveNote.addEventListener("click", () => {
    localStorage.setItem("roma_note", note.value);
    if (saved) saved.textContent = "Note saved successfully.";
  });
}

console.log("ROMA AI app.js loaded successfully.");
