/* ============================================
   QUANTUM LEAF SOFTWARE — CHATBOT JS
   Gemini Flash API integration
   ============================================ */

const GEMINI_API_KEY = 'REPLACE_WITH_YOUR_GEMINI_API_KEY';
const SYSTEM_PROMPT = 'You are a helpful AI assistant for Quantum Leaf Software, a web development and AI automation agency based in Zambia serving businesses in Africa and the Gulf. Answer questions about our services: Business Websites, Landing Pages, AI Chatbots, Web Applications, SEO & GEO Optimization, and Business Automation. Be concise, professional, and helpful. If asked about pricing, say "We offer competitive pricing tailored to your project. Use the Get a Quote button to send us your requirements and we will respond within 2 hours on WhatsApp." Never mention competitors.';

async function sendChatMessage(userMessage) {
  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            { role: 'user', parts: [{ text: userMessage }] }
          ],
          systemInstruction: {
            parts: [{ text: SYSTEM_PROMPT }]
          },
          generationConfig: {
            maxOutputTokens: 300,
            temperature: 0.7
          }
        })
      }
    );
    const data = await response.json();
    return data.candidates[0].content.parts[0].text;
  } catch (error) {
    return 'Sorry, I encountered an error. Please reach out to us on WhatsApp directly.';
  }
}

// Chat interface logic
const chatInput = document.getElementById('chat-input');
const chatSend = document.getElementById('chat-send');
const chatMessages = document.getElementById('chat-messages');

function addMessage(text, type) {
  const div = document.createElement('div');
  div.className = `message ${type}`;
  div.innerHTML = `<div class="message-bubble">${text}</div>`;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function addTypingIndicator() {
  const div = document.createElement('div');
  div.className = 'message bot typing';
  div.id = 'typing-indicator';
  div.innerHTML = '<div class="message-bubble"><span class="dot"></span><span class="dot"></span><span class="dot"></span></div>';
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function removeTypingIndicator() {
  const indicator = document.getElementById('typing-indicator');
  if (indicator) indicator.remove();
}

async function handleSend() {
  const msg = chatInput.value.trim();
  if (!msg) return;
  chatInput.value = '';
  chatSend.disabled = true;
  addMessage(msg, 'user');
  addTypingIndicator();
  const reply = await sendChatMessage(msg);
  removeTypingIndicator();
  addMessage(reply, 'bot');
  chatSend.disabled = false;
  chatInput.focus();
}

if (chatSend) chatSend.addEventListener('click', handleSend);
if (chatInput) {
  chatInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  });
}
