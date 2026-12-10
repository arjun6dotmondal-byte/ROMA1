
/* =========================================
   ROMA AI - MAIN APPLICATION
   Frontend: GitHub Pages
   Backend: Cloudflare Workers
========================================= */

const API_URL = "https://roma-ai-backend.arjundotmondal.workers.dev/chat";

// HTML elements
const chat = document.getElementById("chat");
const chatForm = document.getElementById("chatForm");
const messageInput = document.getElementById("message");

const noteInput = document.getElementById("note");
const saveNoteButton = document.getElementById("saveNote");
const savedNote = document.getElementById("saved");

let firstMessage = true;

// Add a message to chat
function addMessage(sender, text) {
    const messageDiv = document.createElement("div");

    messageDiv.className =
        sender === "user" ? "user-message" : "roma-message";

    const name = document.createElement("strong");
    name.textContent = sender === "user" ? "You" : "ROMA AI";

    const content = document.createElement("p");
    content.textContent = text;

    messageDiv.appendChild(name);
    messageDiv.appendChild(content);

    chat.appendChild(messageDiv);

    chat.scrollTop = chat.scrollHeight;
}

// Send message to ROMA backend
async function sendMessage(message) {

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

        if (!response.ok) {
            if (response.status === 403) {
                throw new Error(
                    "403 Forbidden: Cloudflare backend rejected this request. Check Worker CORS settings."
                );
            }

            throw new Error(
                "Server error: HTTP " + response.status
            );
        }

        const data = await response.json();

        if (!data.reply) {
            throw new Error(
                "ROMA backend did not return a reply."
            );
        }

        addMessage("roma", data.reply);

    } catch (error) {

        console.error("ROMA connection error:", error);

        addMessage(
            "roma",
            "Sorry! ROMA connection error: " + error.message
        );
    }
}

// Handle chat form
if (chatForm && messageInput && chat) {

    chatForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const userMessage = messageInput.value.trim();

        if (!userMessage) {
            return;
        }

        if (userMessage.length > 2000) {
            addMessage(
                "roma",
                "Please keep your message under 2000 characters."
            );
            return;
        }

        // Remove the old starter message on first chat
        if (firstMessage) {
            const starterText =
                "Your message is shown in this starter app, but the AI service is not connected yet. We will connect it in the next setup step.";

            if (chat.textContent.includes(starterText)) {
                chat.innerHTML = "";
            }

            firstMessage = false;
        }

        addMessage("user", userMessage);

        messageInput.value = "";

        const submitButton = chatForm.querySelector(
            'button[type="submit"], button:not([type])'
        );

        if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent = "ROMA is thinking...";
        }

        await sendMessage(userMessage);

        if (submitButton) {
            submitButton.disabled = false;
            submitButton.textContent = "Send";
        }

        messageInput.focus();
    });
}

// Suggested prompt buttons
document.querySelectorAll("[data-prompt]").forEach(function(button) {

    button.addEventListener("click", function() {

        const prompt = button.getAttribute("data-prompt");

        if (prompt && messageInput && chatForm) {
            messageInput.value = prompt;
            chatForm.requestSubmit();
        }
    });
});

// Load saved note
if (noteInput && savedNote) {

    const oldNote = localStorage.getItem("roma_note");

    if (oldNote) {
        noteInput.value = oldNote;
        savedNote.textContent = "Your note is saved.";
    }
}

// Save personal note
if (saveNoteButton && noteInput && savedNote) {

    saveNoteButton.addEventListener("click", function() {

        const note = noteInput.value.trim();

        localStorage.setItem("roma_note", note);

        savedNote.textContent = "Note saved successfully.";
    });
}

console.log("ROMA AI application loaded successfully.");
