const welcomeButton = document.getElementById("welcomeButton");
const welcomeMessage = document.getElementById("welcomeMessage");
const colorButton = document.getElementById("colorButton");

welcomeButton.addEventListener("click", function () {
  welcomeMessage.textContent = "أهلاً بك في صفحة الذكاء الاصطناعي!";
});

colorButton.addEventListener("click", function () {
  document.body.classList.toggle("new-background");
});
