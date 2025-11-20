
const truthQuestions = [
  "What is one thing you have never told anyone?",
  "What is your biggest fear that you try to hide?",
  "Who was your first crush, and why did you like them?",
  "What is the most embarrassing moment you remember?",
  "What is a lie you recently told?",
  "What is something you regret doing?",
  "What is the most childish thing you still do?",
  "Who is the person you trust the most, and why?",
  "What is the hardest truth you have ever accepted?",
  "What was the last thing that made you cry?"
];

const dareQuestions = [
  "Sing a song of your choice for 10 seconds.",
  "Speak without using your lips for 15 seconds.",
  "Act like your favorite movie character.",
  "Do 10 jumping jacks right now.",
  "Talk in a funny accent for the next 30 seconds.",
  "Dance for 10 seconds without music.",
  "Try to make everyone laugh within 20 seconds.",
  "Say the alphabet backward as fast as you can.",
  "Imitate any animal of your choice for 5 seconds.",
  "Tell a joke, even if it's not funny."
];

function output(text) {
  const box = document.getElementById("result");
  box.style.opacity = 0;
  setTimeout(() => {
    box.textContent = text;
    box.style.opacity = 1;
  }, 150);
}

function generateTruth() {
  const q = truthQuestions[Math.floor(Math.random() * truthQuestions.length)];
  output(q);
}

function generateDare() {
  const q = dareQuestions[Math.floor(Math.random() * dareQuestions.length)];
  output(q);
}
