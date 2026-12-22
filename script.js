const yesButton = document.querySelector("#yes-button");
const noButton = document.querySelector("#no-button");
const responseMessage = document.querySelector("#response-message");

const noMessages = [
  "I understand. You don’t owe me forgiveness, and I’m sorry I hurt you. If you’d like, could we talk when you’re ready? ♡",
  "I hear you. I’ll respect your answer and give you space. Would you be open to talking another time? No pressure.",
  "That’s okay. I’ll focus on showing I’m sorry through my actions. You can take all the time you need. ♡",
];
let noMessageIndex = 0;

yesButton.addEventListener("click", () => {
  responseMessage.dataset.choice = "yes";
  responseMessage.textContent = "Thank you for forgiving me. I’ll work to earn your trust through my actions. ♡";
  yesButton.setAttribute("aria-pressed", "true");
  noButton.setAttribute("aria-pressed", "false");
});

noButton.addEventListener("click", () => {
  responseMessage.dataset.choice = "no";
  responseMessage.textContent = noMessages[noMessageIndex];
  noMessageIndex = (noMessageIndex + 1) % noMessages.length;
  yesButton.setAttribute("aria-pressed", "false");
  noButton.setAttribute("aria-pressed", "true");
});
