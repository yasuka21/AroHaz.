const buyBtn = document.getElementById("buyBtn");
const message = document.getElementById("message");

buyBtn.addEventListener("click", () => {
  message.textContent = "✓ カートに追加しました";
});
