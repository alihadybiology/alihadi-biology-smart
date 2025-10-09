// زر الفتح
const openBtn = document.getElementById('open-btn');
const chatScreen = document.getElementById('chat-screen');
const sendBtn = document.getElementById('send');
const input = document.getElementById('q');
const messages = document.getElementById('messages');

// إظهار نافذة المساعد
openBtn.addEventListener('click', () => {
  chatScreen.classList.toggle('hidden');
});

// عند الضغط على إرسال
sendBtn.addEventListener('click', () => {
  const question = input.value.trim();
  if (question === '') return;

  addMessage(question, 'user');
  input.value = '';

  // محاكاة إجابة المساعد الذكي
  setTimeout(() => {
    const answer = `🔬 إجابة ذكية عن: "${question}"`;
    addMessage(answer, 'bot');
  }, 800);
});

// إضافة رسالة إلى الشاشة
function addMessage(text, sender) {
  const msg = document.createElement('div');
  msg.className = sender === 'user' ? 'user-msg' : 'bot-msg';
  msg.textContent = text;
  messages.appendChild(msg);
  messages.scrollTop = messages.scrollHeight;
}
