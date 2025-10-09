const openBtn = document.getElementById("open-btn");
const chatScreen = document.getElementById("chat-screen");
const sendBtn = document.getElementById("send");
const input = document.getElementById("q");
const messages = document.getElementById("messages");
const suggestions = document.getElementById("suggestions");

const exampleQuestions = [
  "ما هي مكونات الخلية؟",
  "ما الفرق بين الخلية النباتية والحيوانية؟",
  "اشرح عملية البناء الضوئي",
  "ما وظيفة القلب؟",
  "كيف تتنفس النباتات؟"
];

function loadSuggestions() {
  suggestions.innerHTML = "";
  exampleQuestions.forEach(q => {
    const btn = document.createElement("button");
    btn.textContent = q;
    btn.className = "suggest-btn";
    btn.onclick = () => {
      input.value = q;
      sendBtn.click();
    };
    suggestions.appendChild(btn);
  });
}

// فتح المساعد
openBtn.addEventListener("click", () => {
  chatScreen.classList.toggle("hidden");
  if (!chatScreen.classList.contains("hidden")) loadSuggestions();
});

// إرسال السؤال
sendBtn.addEventListener("click", () => {
  const question = input.value.trim();
  if (question === "") return;

  addMessage(question, "user");
  input.value = "";

  setTimeout(() => {
    const answer = generateAnswer(question);
    addMessage(answer, "bot");
  }, 900);
});

function addMessage(text, sender) {
  const msg = document.createElement("div");
  msg.className = sender === "user" ? "user-msg" : "bot-msg";
  msg.textContent = text;
  messages.appendChild(msg);
  messages.scrollTop = messages.scrollHeight;
}

function generateAnswer(q) {
  // محاكاة الإجابات
  if (q.includes("خلية")) return "الخلية هي الوحدة الأساسية لبناء الكائنات الحية.";
  if (q.includes("قلب")) return "القلب يضخ الدم في جميع أنحاء الجسم للحفاظ على الحياة.";
  if (q.includes("نبات")) return "النباتات تتنفس من خلال الثغور في أوراقها.";
  return "إجابة ذكية قيد التحليل 🧠...";
}
